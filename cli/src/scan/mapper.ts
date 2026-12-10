/**
 * Four-step mapping: workspace prefix -> sourcePaths prefix -> import scan ->
 * lockfile closure, plus deterministic cold-start skeleton graphs.
 *
 * Skeleton graphs are cached outside the target repository:
 *   $ARCHRAY_CACHE_DIR/<sha256(projectPath)>/skeleton.graph.json
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { validateGraph } from '../../../core/src/validate';
import { indexGraph, layerOf } from '../../../core/src/graph';
import { graphLayerCategory, LAYERS } from '../../../core/src/layers';
import type { ArchGraph, ArchNode, LocalizedText } from '../../../core/src/schema';
import type { MiddlewareFinding, ScannedComponent } from '../../../core/src/advisory';
import techData from '../../../knowledge/tech.json';
import type { LoadedGraph, ModuleMapping, ScanResult } from './types';

const isFile = (p: string) => { try { return statSync(p).isFile(); } catch { return false; } };
const isDir = (p: string) => { try { return statSync(p).isDirectory(); } catch { return false; } };
const rel = (root: string, p: string) => relative(root, p).split(sep).join('/') || '.';
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'module';
const norm = (p: string) => p.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/$/, '');

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.turbo', 'coverage', '__pycache__', '.venv', 'venv']);
const TEST_RE = /(^|\/)(__tests__|tests?|e2e|cypress|playwright|__mocks__)(\/|$)|[-_.](test|spec|stories|mock)\.[^.]+$|integration-test\./i;

function packageNameFromImport(spec: string): string | null {
  if (!spec || spec.startsWith('.') || spec.startsWith('/') || spec.startsWith('~') || spec.startsWith('#')) return null;
  if (/^(node:|https?:|data:|virtual:)/.test(spec)) return null;
  if (spec.startsWith('@')) {
    const parts = spec.split('/');
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : spec;
  }
  return spec.split('/')[0]!;
}

function pythonNameFromImport(spec: string): string | null {
  if (!spec || spec.startsWith('.')) return null;
  return spec.split('.')[0]!.toLowerCase().replace(/_/g, '-');
}

function scanFileImports(text: string): string[] {
  const out = new Set<string>();
  const js = [
    /\bfrom\s+['"]([^'"]+)['"]/g,
    /\brequire\(\s*['"]([^'"]+)['"]\s*\)/g,
    /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g,
    /\bimport\s+['"]([^'"]+)['"]/g,
  ];
  for (const re of js) for (const m of text.matchAll(re)) {
    const name = packageNameFromImport(m[1]!);
    if (name) out.add(name);
  }
  for (const m of text.matchAll(/^\s*(?:from|import)\s+([A-Za-z0-9_.]+)/gm)) {
    const name = pythonNameFromImport(m[1]!);
    if (name) out.add(name);
  }
  return [...out];
}

function ownerOf(graph: ArchGraph, file: string): string | null {
  const f = norm(file);
  let best: string | null = null;
  let bestLen = -1;
  for (const n of graph.nodes) {
    for (const raw of n.sourcePaths ?? []) {
      const p = norm(raw);
      if (!p) continue;
      const hit = f === p || f.startsWith(`${p}/`) || p === '.';
      if (hit && p.length > bestLen) { best = n.id; bestLen = p.length; }
    }
  }
  return best;
}

export interface ImportScan {
  byNode: Map<string, Set<string>>;
  fileByPackage: Map<string, string>;
  scannedFiles: number;
  warnings: string[];
}

/** Lightweight recursive import scan over each node's sourcePaths. */
export function scanImports(projectPath: string, graph: ArchGraph, maxFiles = 20_000): ImportScan {
  const root = resolve(projectPath);
  const byNode = new Map<string, Set<string>>();
  const fileByPackage = new Map<string, string>();
  const warnings: string[] = [];
  let scannedFiles = 0;
  const budget = Math.max(100, maxFiles);
  const seen = new Set<string>();
  const visit = (nodeId: string, path: string, perRoot: { count: number }) => {
    if (scannedFiles >= budget || perRoot.count >= 6000) return;
    const abs = resolve(root, path);
    if (!abs.startsWith(root)) return;
    if (!existsSync(abs)) return;
    if (isFile(abs)) {
      if (seen.has(abs) || TEST_RE.test(rel(root, abs))) return;
      seen.add(abs);
      let st; try { st = statSync(abs); } catch { return; }
      if (st.size > 300_000) return;
      let text: string; try { text = readFileSync(abs, 'utf8'); } catch { return; }
      scannedFiles++;
      perRoot.count++;
      const owner = ownerOf(graph, rel(root, abs)) ?? nodeId;
      const set = byNode.get(owner) ?? new Set<string>();
      for (const pkg of scanFileImports(text)) {
        set.add(pkg);
        if (!fileByPackage.has(pkg)) fileByPackage.set(pkg, rel(root, abs));
      }
      byNode.set(owner, set);
      return;
    }
    if (!isDir(abs)) return;
    let entries: string[];
    try { entries = readdirSync(abs); } catch { return; }
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry) || TEST_RE.test(entry)) continue;
      visit(nodeId, rel(root, join(abs, entry)), perRoot);
    }
  };
  for (const n of graph.nodes) {
    const perRoot = { count: 0 };
    for (const p of n.sourcePaths ?? []) visit(n.id, p, perRoot);
  }
  if (scannedFiles >= budget) warnings.push(`Import scan stopped at ${budget} files.`);
  return { byNode, fileByPackage, scannedFiles, warnings };
}

function workspaceNode(graph: ArchGraph, workspace: string | undefined): string | null {
  if (!workspace || workspace === '.') return null;
  const w = norm(workspace);
  let best: string | null = null;
  let bestLen = -1;
  for (const n of graph.nodes) {
    for (const raw of n.sourcePaths ?? []) {
      const p = norm(raw);
      if (!p) continue;
      if ((p === w || p.startsWith(`${w}/`) || w.startsWith(`${p}/`)) && p.length > bestLen) {
        best = n.id; bestLen = p.length;
      }
    }
  }
  return best;
}

/** Map dependency + middleware records to graph modules. */
export function mapScan(graph: ArchGraph, scan: ScanResult, projectPath: string): ScanResult {
  const idx = indexGraph(graph);
  const imports = scanImports(projectPath, graph);
  const warnings = [...scan.warnings, ...imports.warnings];
  const modules = new Map<string, ModuleMapping>();
  const location = (id: string): string | undefined => {
    const n = idx.byId.get(id);
    return n?.sourcePaths?.[0];
  };
  const addModule = (id: string, pkg: string, direct: boolean, file?: string) => {
    const m = modules.get(id) ?? { moduleId: id, packageNames: [], directPackageNames: [], sourceFiles: [] };
    if (!m.packageNames.includes(pkg)) m.packageNames.push(pkg);
    if (direct && !m.directPackageNames.includes(pkg)) m.directPackageNames.push(pkg);
    if (file && !m.sourceFiles.includes(file)) m.sourceFiles.push(file);
    modules.set(id, m);
  };
  const byPkg = new Map<string, string[]>();
  for (const [id, pkgs] of imports.byNode) for (const p of pkgs) {
    const list = byPkg.get(p) ?? [];
    if (!list.includes(id)) list.push(id);
    byPkg.set(p, list);
  }

  for (const c of scan.components) {
    const directHits = byPkg.get(c.name) ?? [];
    const viaHits = (c.via ?? []).flatMap((v) => byPkg.get(v) ?? []);
    const hits = [...new Set([...directHits, ...viaHits])];
    const wsNode = workspaceNode(graph, c.workspace);
    if (!c.moduleIds.length) {
      if (hits.length) c.moduleIds = hits;
      else if (wsNode) c.moduleIds = [wsNode];
    }
    if (!c.attribution || c.attribution === 'transitive' || c.attribution === 'direct') {
      if (hits.length) c.attribution = directHits.length ? 'direct' : 'transitive';
      else if (wsNode) c.attribution = 'direct';
      else c.attribution = 'unattributed';
    }
    c.moduleIds = [...new Set(c.moduleIds.filter((id) => idx.byId.has(id)))];
    const cats = new Set(c.layerCategories);
    for (const id of c.moduleIds) {
      const cat = graphLayerCategory(graph, layerOf(idx, id));
      if (cat) cats.add(cat);
      addModule(id, c.name, c.direct, imports.fileByPackage.get(c.name) ?? location(id));
    }
    c.layerCategories = [...cats];
  }

  const mappedMiddleware = scan.middleware.map((m) => {
    const tech = (techData as { entries: { id: string; name: string; aliases: string[] }[] }).entries
      .find((t) => t.id === m.tech_id || t.name.toLowerCase() === m.name.toLowerCase()
        || t.aliases.some((a) => a.toLowerCase() === m.name.toLowerCase()));
    const tokens = new Set([m.tech_id, m.name, m.image.split('/').pop()?.split(':')[0], tech?.id, tech?.name]
      .filter((x): x is string => Boolean(x)).map((x) => x.toLowerCase()));
    const node = graph.nodes.find((n) => {
      const stack = (n.techStack ?? []).map((s) => s.toLowerCase());
      return stack.some((s) => tokens.has(s))
        || tokens.has(n.id.toLowerCase())
        || (['database', 'cache', 'queue', 'gateway', 'search'].includes(n.kind) && stack.some((s) => tokens.has(s)));
    });
    if (!node) return m;
    return { ...m, tech_id: tech?.id ?? m.tech_id, layer: graphLayerCategory(graph, layerOf(idx, node.id)) ?? m.layer };
  });

  return { ...scan, middleware: mappedMiddleware, modules: [...modules.values()], warnings };
}

/* --------------------------------------------------------- skeleton graph */

function projectName(root: string): string {
  try {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    if (pkg.name) return String(pkg.name);
  } catch { /* no package.json */ }
  return basename(root);
}

function sourceDirs(root: string): string[] {
  const out: string[] = [];
  for (const dir of ['src', 'app', 'lib', 'server', 'api', 'routes']) {
    if (isDir(join(root, dir))) out.push(dir);
  }
  for (const parent of ['apps', 'packages', 'services', 'libs']) {
    if (!isDir(join(root, parent))) continue;
    for (const entry of readdirSync(join(root, parent))) {
      if (isDir(join(root, parent, entry))) out.push(`${parent}/${entry}`);
    }
  }
  return out.slice(0, 24);
}

function inferLayer(path: string, name: string): string {
  const s = `${path} ${name}`.toLowerCase();
  if (/web|front|ui|client|dashboard|marketing/.test(s)) return 'client';
  if (/db|database|data|prisma|drizzle|schema/.test(s)) return 'data';
  if (/worker|job|queue|task|async/.test(s)) return 'async';
  if (/gateway|api|server|service|backend/.test(s)) return 'service';
  return 'service';
}

function layerDefs(ids: string[]): ArchGraph['layers'] {
  const wanted = new Set(ids);
  return LAYERS.filter((l) => wanted.has(l.id)).map((l) => ({
    id: l.id,
    name: l.label,
    order: l.order,
  }));
}

function uniqueId(base: string, used: Set<string>): string {
  let id = base || 'module';
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

export interface SkeletonOptions {
  writeCache?: boolean;
  cacheDir?: string;
}

/** Cache path used by `archray scan` (never inside the scanned repository). */
export function skeletonCachePath(projectPath: string, cacheDir?: string): string {
  let real = resolve(projectPath);
  try { real = realpathSync(real); } catch { /* non-existent path is still hashable */ }
  const hash = createHash('sha256').update(real).digest('hex').slice(0, 16);
  const base = cacheDir ?? process.env.ARCHRAY_CACHE_DIR ?? join(homedir(), '.cache', 'archray');
  return join(base, hash, 'skeleton.graph.json');
}

/** Build a valid v2 skeleton graph from deterministic scan facts. */
export function buildSkeletonGraph(projectPath: string, scan: ScanResult, opts: SkeletonOptions = {}): ArchGraph {
  const root = resolve(projectPath);
  const name = projectName(root);
  const nodes: ArchNode[] = [];
  const edges: ArchGraph['edges'] = [];
  const used = new Set<string>();
  const rootId = uniqueId('app', used);
  const workspaces = scan.workspaces.filter((w) => w.path !== '.');
  const dirs = workspaces.length ? [] : sourceDirs(root);
  const childNodes: ArchNode[] = [];

  const addNode = (node: ArchNode) => { nodes.push(node); return node; };
  if (workspaces.length || dirs.length) {
    addNode({
      id: rootId,
      name: name,
      kind: 'group',
      layer: 'platform',
      summary: 'Deterministic scan root',
      extensions: { origin: 'measured' },
    });
    for (const w of workspaces) {
      const id = uniqueId(slug(w.path), used);
      const layer = inferLayer(w.path, w.name);
      childNodes.push(addNode({
        id,
        name: w.name,
        kind: w.name.includes('ui') ? 'library' : 'service',
        parent: rootId,
        layer,
        sourcePaths: [norm(w.path)],
        techStack: Object.keys(w.dependencies).slice(0, 20),
        extensions: { origin: 'measured' },
      }));
    }
    for (const dir of dirs) {
      const id = uniqueId(slug(dir), used);
      childNodes.push(addNode({
        id,
        name: dir,
        kind: 'service',
        parent: rootId,
        layer: inferLayer(dir, dir),
        sourcePaths: [dir],
        extensions: { origin: 'measured' },
      }));
    }
  } else {
    addNode({
      id: rootId,
      name: name,
      kind: 'service',
      layer: 'service',
      sourcePaths: ['.'],
      summary: 'Deterministic scan root',
      extensions: { origin: 'measured' },
    });
    childNodes.push(nodes[0]!);
  }

  // Middleware nodes, one per image/tech, linked from every service node.
  const middlewareNodes = new Map<string, ArchNode>();
  const mwSeen = new Set<string>();
  for (const m of scan.middleware) {
    const key = `${m.tech_id ?? m.name}@${m.version ?? ''}`;
    if (mwSeen.has(key)) continue;
    mwSeen.add(key);
    const base = `mw-${slug(m.tech_id ?? m.name)}`;
    const id = uniqueId(base, used);
    const layer = ['client', 'edge', 'gateway', 'service', 'async', 'data', 'ai', 'external', 'platform', 'observability'].includes(m.layer ?? '')
      ? m.layer! : 'platform';
    const kind = ['database', 'cache', 'queue', 'gateway', 'search', 'storage', 'external-api', 'runtime'].includes(m.kind ?? '')
      ? m.kind! : 'service';
    const node: ArchNode = {
      id,
      name: m.tech_id ?? m.name,
      kind,
      layer,
      sourcePaths: [m.sourceFile],
      techStack: [m.tech_id ?? m.name],
      extensions: { origin: 'measured', image: m.image, ...(m.version ? { version: m.version } : {}) },
    };
    middlewareNodes.set(key, addNode(node));
  }
  let edgeNo = 0;
  for (const svc of childNodes) {
    for (const mw of middlewareNodes.values()) {
      const protocol = mw.kind === 'database' ? 'sql' : mw.kind === 'cache' ? 'redis' : mw.kind === 'queue' ? 'amqp' : 'http';
      edges.push({ id: `scan-edge-${++edgeNo}`, source: svc.id, target: mw.id, protocol, label: 'uses' });
    }
  }

  const usedLayers = [...new Set(nodes.map((n) => n.layer).filter((x): x is string => Boolean(x)))];
  const graph: ArchGraph = {
    schemaVersion: '2.0',
    meta: {
      name,
      description: 'Cold-start skeleton produced by archray scan (deterministic, no LLM).',
      locales: ['en'],
      defaultLocale: 'en',
      generatedAt: new Date().toISOString(),
      generator: 'archray scan/phase1',
      stats: {
        packages: { value: scan.components.length, unit: 'packages', origin: 'measured' },
        middleware: { value: scan.middleware.length, unit: 'images', origin: 'measured' },
      },
    },
    layers: layerDefs(usedLayers),
    nodes,
    edges,
    extensions: { origin: 'measured' },
  };
  const check = validateGraph(graph);
  if (!check.ok) throw new Error(`Skeleton graph failed validation: ${check.errors.map((e) => `${e.path}: ${e.message}`).join('; ')}`);
  if (opts.writeCache !== false) {
    const path = skeletonCachePath(root, opts.cacheDir);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify(graph, null, 2) + '\n');
  }
  return graph;
}

/** Load .archray/graph.json, or build/cache a skeleton when absent. */
export function loadProjectGraph(projectPath: string, scan: ScanResult, opts: { graphPath?: string; cacheDir?: string } = {}): LoadedGraph {
  const root = resolve(projectPath);
  const path = opts.graphPath ? resolve(opts.graphPath) : join(root, '.archray', 'graph.json');
  if (isFile(path)) {
    try {
      const graph = JSON.parse(readFileSync(path, 'utf8')) as ArchGraph;
      const check = validateGraph(graph);
      if (check.ok) return { graph, source: 'existing', path };
      throw new Error(check.errors.map((e) => `${e.path}: ${e.message}`).join('; '));
    } catch (e: any) {
      throw new Error(`Invalid graph ${path}: ${e.message}`);
    }
  }
  return { graph: buildSkeletonGraph(root, scan, { cacheDir: opts.cacheDir }), source: 'skeleton' };
}
