/**
 * Deterministic lockfile / manifest parsing. No third-party YAML or TOML parser:
 * these narrow parsers cover the lockfile shapes ArchRay actually consumes.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import type { ScannedComponent } from '../../../core/src/advisory';
import type { ScanOptions, ScanResult, WorkspaceInfo } from './types';

const read = (path: string) => readFileSync(path, 'utf8');
const rel = (root: string, path: string) => relative(root, path).split(sep).join('/') || '.';
const isFile = (path: string) => {
  try { return statSync(path).isFile(); } catch { return false; }
};
const unquote = (s: string) => s.trim().replace(/^["']|["']$/g, '');
const canonPy = (name: string) => name.toLowerCase().replace(/[_.]+/g, '-');

function component(
  ecosystem: ScannedComponent['ecosystem'],
  name: string,
  version: string,
  scope: ScannedComponent['scope'],
  direct: boolean,
  sourceFile: string,
  workspace?: string,
  via: string[] = [],
): ScannedComponent {
  return {
    ecosystem,
    name,
    version: version || 'unknown',
    scope,
    direct,
    ...(via.length ? { via } : {}),
    sourceFile,
    moduleIds: [],
    layerCategories: [],
    attribution: direct ? 'direct' : 'transitive',
    ...(workspace ? { workspace } : {}),
  };
}

function mergeComponents(list: ScannedComponent[]): ScannedComponent[] {
  const out = new Map<string, ScannedComponent>();
  const rank: Record<ScannedComponent['scope'], number> = { production: 3, development: 2, build: 1, unknown: 0 };
  for (const c of list) {
    const key = `${c.ecosystem}:${c.name}@${c.version}`;
    const prev = out.get(key);
    if (!prev) { out.set(key, { ...c, via: [...(c.via ?? [])] }); continue; }
    prev.direct = prev.direct || c.direct;
    const nextScope = c.scope as ScannedComponent['scope'];
    if ((rank[nextScope] ?? 0) > (rank[prev.scope] ?? 0)) prev.scope = nextScope;
    prev.via = [...new Set([...(prev.via ?? []), ...(c.via ?? [])])];
    if (!prev.workspace && c.workspace) prev.workspace = c.workspace;
    if (prev.attribution === 'transitive' && c.attribution === 'direct') prev.attribution = 'direct';
  }
  return [...out.values()];
}

export interface PackageManifest {
  path: string;
  workspace: WorkspaceInfo;
}

function matchesWorkspace(relPath: string, patterns: string[]): boolean {
  return patterns.some((p) => {
    const clean = p.replace(/^\.\//, '').replace(/\/$/, '');
    if (clean === '*' || clean === '') return true;
    if (clean.endsWith('/*')) return relPath.startsWith(`${clean.slice(0, -2)}/`) && !relPath.slice(clean.length).includes('/');
    return relPath === clean || relPath.startsWith(`${clean}/`);
  });
}

/** Read package.json manifests for the root and workspace children. */
export function readPackageManifests(projectPath: string): PackageManifest[] {
  const rootAbs = resolve(projectPath);
  const rootPkgPath = join(rootAbs, 'package.json');
  if (!isFile(rootPkgPath)) return [];
  const manifests: PackageManifest[] = [];
  let root: any = {};
  try { root = JSON.parse(read(rootPkgPath)); } catch { return []; }
  const patterns = Array.isArray(root.workspaces) ? root.workspaces
    : Array.isArray(root.workspaces?.packages) ? root.workspaces.packages : [];
  const add = (dir: string) => {
    const absDir = resolve(rootAbs, dir);
    const p = join(absDir, 'package.json');
    if (!isFile(p)) return;
    try {
      const pkg = JSON.parse(read(p));
      manifests.push({
        path: rel(rootAbs, p),
        workspace: {
          path: dir === '' ? '.' : rel(rootAbs, absDir),
          name: String(pkg.name ?? (dir || 'app')),
          private: Boolean(pkg.private),
          dependencies: pkg.dependencies ?? {},
          devDependencies: pkg.devDependencies ?? {},
        },
      });
    } catch { /* ignore malformed child manifest */ }
  };
  add('');
  const dirs = new Set<string>();
  const walk = (dir: string, depth: number) => {
    if (depth > 3) return;
    let entries: string[];
    try { entries = readdirSync(dir); } catch { return; }
    for (const entry of entries) {
      if (entry === 'node_modules' || entry === '.git' || entry === 'dist' || entry === 'build' || entry === '.next') continue;
      const abs = join(dir, entry);
      let st; try { st = statSync(abs); } catch { continue; }
      if (!st.isDirectory()) continue;
      const rp = rel(rootAbs, abs);
      if (isFile(join(abs, 'package.json')) && (patterns.length === 0 || matchesWorkspace(rp, patterns) || depth <= 2)) {
        if (!dirs.has(abs)) { dirs.add(abs); add(rp); }
      }
      if (depth < 2) walk(abs, depth + 1);
    }
  };
  for (const pat of patterns) {
    const base = pat.replace(/\/\*.*$/, '').replace(/^\.\//, '');
    const dir = resolve(rootAbs, base || '.');
    if (base && isFile(join(dir, 'package.json'))) add(base);
    if (existsSync(dir)) walk(dir, 0);
  }
  if (!patterns.length) {
    for (const d of ['apps', 'packages', 'services', 'libs']) {
      const base = join(rootAbs, d);
      if (!existsSync(base)) continue;
      for (const entry of readdirSync(base)) {
        const abs = join(base, entry);
        if (isFile(join(abs, 'package.json'))) add(`${d}/${entry}`);
      }
    }
  }
  return manifests;
}

/* --------------------------------------------------------------- npm */

function npmNameFromPath(path: string): string {
  const marker = 'node_modules/';
  const idx = path.lastIndexOf(marker);
  return idx >= 0 ? path.slice(idx + marker.length) : path;
}

function resolveNpmPath(entries: Map<string, any>, base: string, name: string): string | undefined {
  let cur = base;
  while (true) {
    const candidate = cur ? `${cur}/node_modules/${name}` : `node_modules/${name}`;
    if (entries.has(candidate)) return candidate;
    if (!cur) break;
    const marker = cur.lastIndexOf('/node_modules/');
    if (marker >= 0) cur = cur.slice(0, marker);
    else if (cur.startsWith('node_modules/')) cur = '';
    else {
      const slash = cur.lastIndexOf('/');
      cur = slash >= 0 ? cur.slice(0, slash) : '';
    }
  }
  return undefined;
}

/** package-lock.json v1-v3 (v3 `packages`; v1 nested `dependencies`). */
export function parseNpmLock(text: string, sourceFile: string): ScannedComponent[] {
  let lock: any;
  try { lock = JSON.parse(text); } catch { return []; }
  if (!lock || typeof lock !== 'object') return [];
  const packages = lock.packages;
  if (packages && typeof packages === 'object') {
    const entries = new Map<string, any>(Object.entries(packages));
    const depsOf = (path: string): string[] => {
      const e = entries.get(path) ?? {};
      return Object.keys({ ...(e.dependencies ?? {}), ...(e.optionalDependencies ?? {}) });
    };
    const workspaceManifests: { path: string; name: string; deps: Record<string, string>; dev: Record<string, string> }[] = [];
    for (const [path, e] of entries) {
      if (!e || typeof e !== 'object' || path.includes('node_modules/')) continue;
      if (e.link || (path !== '' && e.name === undefined)) continue;
      workspaceManifests.push({ path, name: String(e.name ?? (path || 'app')), deps: { ...(e.dependencies ?? {}), ...(e.optionalDependencies ?? {}) }, dev: e.devDependencies ?? {} });
    }
    const roots: { record: string; kind: 'production' | 'development'; workspace: string }[] = [];
    for (const w of workspaceManifests) {
      for (const name of Object.keys(w.deps)) {
        const record = resolveNpmPath(entries, w.path, name);
        if (record) roots.push({ record, kind: 'production', workspace: w.path });
      }
      for (const name of Object.keys(w.dev ?? {})) {
        const record = resolveNpmPath(entries, w.path, name);
        if (record) roots.push({ record, kind: 'development', workspace: w.path });
      }
    }
    const prod = new Set<string>();
    const dev = new Set<string>();
    const via = new Map<string, Set<string>>();
    const visit = (start: string, kind: 'production' | 'development', rootName: string) => {
      const q = [start];
      const seen = new Set<string>();
      while (q.length) {
        const cur = q.shift()!;
        if (seen.has(cur)) continue;
        seen.add(cur);
        if (kind === 'production') prod.add(cur); else if (!prod.has(cur)) dev.add(cur);
        const list = via.get(cur) ?? new Set<string>();
        if (cur !== start) list.add(rootName);
        via.set(cur, list);
        const e = entries.get(cur) ?? {};
        const base = cur;
        for (const dep of depsOf(cur)) {
          const next = resolveNpmPath(entries, base, dep);
          if (next) q.push(next);
        }
      }
    };
    for (const r of roots) {
      const e = entries.get(r.record);
      visit(r.record, r.kind, String(e?.name ?? npmNameFromPath(r.record)));
    }
    const out: ScannedComponent[] = [];
    for (const [path, e] of entries) {
      if (!e || typeof e !== 'object' || path === '' || path.includes('node_modules/') === false && e.link) continue;
      if (path === '' || e.link || (!path.includes('node_modules/') && path !== '')) continue;
      const name = String(e.name ?? npmNameFromPath(path));
      const version = String(e.version ?? '');
      if (!name || !version) continue;
      const scope: ScannedComponent['scope'] = prod.has(path) ? 'production' : dev.has(path) ? 'development' : 'unknown';
      const rootSet = via.get(path) ?? new Set<string>();
      const viaNames = [...rootSet];
      out.push(component('npm', name, version, scope, false, sourceFile, undefined, viaNames));
    }
    // Mark direct roots and give them the workspace path.
    const rootByRecord = new Map(roots.map((r) => [r.record, r]));
    for (const c of out) {
      const hit = [...entries.keys()].find((p) => {
        const e = entries.get(p);
        return e && String(e.name ?? npmNameFromPath(p)) === c.name && String(e.version ?? '') === c.version && rootByRecord.has(p);
      });
      if (hit) {
        c.direct = true;
        c.attribution = 'direct';
        c.workspace = rootByRecord.get(hit)!.workspace;
      }
    }
    return mergeComponents(out);
  }

  // npm v1 nested dependency tree.
  const out: ScannedComponent[] = [];
  const walk = (deps: Record<string, any>, parent: string, direct: boolean, depth: number) => {
    if (!deps || depth > 20) return;
    for (const [name, e] of Object.entries(deps)) {
      if (!e || typeof e !== 'object') continue;
      const version = String((e as any).version ?? '');
      if (version) out.push(component('npm', name, version, 'unknown', direct, sourceFile, undefined, direct ? [] : parent ? [parent] : []));
      if ((e as any).dependencies) walk((e as any).dependencies, name, false, depth + 1);
    }
  };
  walk(lock.dependencies ?? {}, '', true, 0);
  return mergeComponents(out);
}

/* -------------------------------------------------------------- pnpm */

function cleanPnpmKey(raw: string): { name: string; version: string } {
  let key = unquote(raw).replace(/^\//, '');
  key = key.replace(/\([^)]*\)$/g, '');
  if (key.startsWith('@')) {
    const slash = key.indexOf('/');
    const at = key.indexOf('@', slash + 1);
    if (at >= 0) return { name: key.slice(0, at), version: key.slice(at + 1).replace(/\(.*$/, '') };
    // pnpm v6 stores scoped packages as /@scope/name/1.2.3
     const parts = key.split('/');
     if (parts.length >= 3) return { name: `${parts[0]}/${parts[1]}`, version: parts[2]! };
     return { name: key, version: '' };
  }
  const at = key.lastIndexOf('@');
  if (at > 0) return { name: key.slice(0, at), version: key.slice(at + 1) };
  // pnpm v6 stores packages as /name/1.2.3
  const slash = key.lastIndexOf('/');
  if (slash > 0) return { name: key.slice(0, slash), version: key.slice(slash + 1) };
  return { name: key, version: '' };
}

/** pnpm-lock.yaml v6-v9. Handles importers, packages and snapshots sections. */
export function parsePnpmLock(text: string, sourceFile: string): ScannedComponent[] {
  interface Pkg { name: string; version: string; dev: boolean; deps: string[] }
  const pkgs = new Map<string, Pkg>();
  const importers = new Map<string, { name: string; version: string; kind: 'production' | 'development' }[]>();
  let section = '';
  let importer = '';
  let importerKind: 'production' | 'development' = 'production';
  let inImporterDeps = false;
  let currentImporterDep: string | null = null;
  let inImporterDepVersion = false;
  let currentPkg: Pkg | null = null;
  let pkgSectionDeps = false;
  const ensureImporter = (name: string) => {
    if (!importers.has(name)) importers.set(name, []);
  };

  for (const rawLine of text.split(/\r?\n/)) {
    if (!rawLine.trim() || /^\s*#/.test(rawLine)) continue;
    const indent = rawLine.match(/^\s*/)?.[0].length ?? 0;
    const line = rawLine.trim();
    if (indent === 0) {
      const key = line.replace(/:.*$/, '');
      if (key === 'importers' || key === 'packages' || key === 'snapshots') {
        section = key;
        currentPkg = null;
        inImporterDeps = false;
        currentImporterDep = null;
      } else {
        section = '';
      }
      continue;
    }
    if (section === 'importers') {
      if (indent === 2 && line.endsWith(':')) {
        importer = unquote(line.slice(0, -1));
        ensureImporter(importer);
        inImporterDeps = false;
        currentImporterDep = null;
      } else if (indent === 4 && /^(dependencies|devDependencies|optionalDependencies):$/.test(line)) {
        importerKind = line.startsWith('dev') ? 'development' : 'production';
        inImporterDeps = true;
        currentImporterDep = null;
      } else if (indent === 6 && inImporterDeps) {
        if (line.endsWith(':')) {
          currentImporterDep = unquote(line.slice(0, -1));
          inImporterDepVersion = false;
        } else {
          const m = /^((?:@[^/]+\/)?[^:]+):\s*(.+)$/.exec(line);
          if (m) {
            importers.get(importer)?.push({ name: unquote(m[1]!), version: unquote(m[2]!), kind: importerKind });
          }
        }
      } else if (indent === 8 && currentImporterDep && /^version:/.test(line)) {
        const version = unquote(line.replace(/^version:\s*/, ''));
        importers.get(importer)?.push({ name: currentImporterDep, version, kind: importerKind });
        inImporterDepVersion = true;
      } else if (indent <= 4) {
        inImporterDeps = false;
        currentImporterDep = null;
      }
      continue;
    }
    if (section === 'packages' || section === 'snapshots') {
      if (indent === 2 || (section === 'packages' && indent === 2) || (section === 'snapshots' && indent === 2)) {
        // A new package key. Some pnpm versions use a leading slash and @version.
        const key = line.replace(/:.*$/, '').trim();
        const { name, version } = cleanPnpmKey(key);
        if (name && version) {
          currentPkg = pkgs.get(`${name}@${version}`) ?? { name, version, dev: false, deps: [] };
          if (!pkgs.has(`${name}@${version}`)) pkgs.set(`${name}@${version}`, currentPkg);
          pkgSectionDeps = false;
        }
      } else if (currentPkg && indent === 4 && /^dev:$/.test(line)) {
        currentPkg.dev = true;
      } else if (currentPkg && indent === 4 && /^(dependencies|optionalDependencies):$/.test(line)) {
        pkgSectionDeps = true;
      } else if (currentPkg && indent === 4 && !/^(dependencies|optionalDependencies):$/.test(line)) {
        pkgSectionDeps = false;
      } else if (currentPkg && indent === 6 && pkgSectionDeps) {
        const m = /^((?:@[^/]+\/)?[^:]+):\s*(.+)$/.exec(line);
        if (m) currentPkg.deps.push(`${unquote(m[1]!)}@${unquote(m[2]!).replace(/\(.*$/, '')}`);
      }
    }
  }

  const keyOf = (name: string, version: string) => `${name}@${version.replace(/\(.*$/, '')}`;
  const byName = new Map<string, Pkg[]>();
  for (const p of pkgs.values()) {
    const list = byName.get(p.name) ?? [];
    list.push(p);
    byName.set(p.name, list);
  }
  const resolve = (name: string, version: string): Pkg | undefined => {
    const clean = version.replace(/\(.*$/, '');
    return pkgs.get(keyOf(name, clean)) ?? pkgs.get(keyOf(name, version)) ?? byName.get(name)?.[0];
  };
  const roots: { pkg: Pkg; kind: 'production' | 'development'; workspace: string }[] = [];
  for (const [path, deps] of importers) {
    for (const d of deps) {
      const p = resolve(d.name, d.version);
      if (p) roots.push({ pkg: p, kind: d.kind, workspace: path });
    }
  }
  const prod = new Set<Pkg>();
  const dev = new Set<Pkg>();
  const via = new Map<Pkg, Set<string>>();
  for (const root of roots) {
    const q: Pkg[] = [root.pkg];
    const seen = new Set<Pkg>();
    while (q.length) {
      const cur = q.shift()!;
      if (seen.has(cur)) continue;
      seen.add(cur);
      if (root.kind === 'production') prod.add(cur); else if (!prod.has(cur)) dev.add(cur);
      const set = via.get(cur) ?? new Set<string>();
      if (cur !== root.pkg) set.add(root.pkg.name);
      via.set(cur, set);
      for (const dep of cur.deps) {
        const sepAt = dep.startsWith('@') ? dep.indexOf('@', dep.indexOf('/') + 1) : dep.lastIndexOf('@');
        const n = sepAt > 0 ? dep.slice(0, sepAt) : dep;
        const v = sepAt > 0 ? dep.slice(sepAt + 1) : '';
        const p = resolve(n, v);
        if (p) q.push(p);
      }
    }
  }
  const out: ScannedComponent[] = [];
  for (const p of pkgs.values()) {
    const scope: ScannedComponent['scope'] = prod.has(p) ? 'production' : dev.has(p) ? 'development' : 'unknown';
    out.push(component('npm', p.name, p.version, scope, false, sourceFile, undefined, [...(via.get(p) ?? [])]));
  }
  const directKeys = new Set(roots.map((r) => keyOf(r.pkg.name, r.pkg.version)));
  for (const c of out) if (directKeys.has(keyOf(c.name, c.version))) {
    c.direct = true;
    c.attribution = 'direct';
    const r = roots.find((x) => keyOf(x.pkg.name, x.pkg.version) === keyOf(c.name, c.version));
    if (r && r.workspace !== '.') c.workspace = r.workspace;
  }
  return mergeComponents(out);
}

/* -------------------------------------------------------------- yarn */

function descriptorName(desc: string): { name: string; range: string } {
  const d = unquote(desc);
  // Yarn Berry descriptors can carry protocols after the first `@`
  // (npm:, patch:, workspace:, ...). The package name itself never contains
  // an `@` except the leading scope marker.
  const from = d.startsWith('@') ? d.indexOf('/', 1) + 1 : 0;
  const at = d.indexOf('@', from);
  if (at > 0) return { name: d.slice(0, at), range: d.slice(at + 1) };
  return { name: d, range: '' };
}

function versionRank(v: string): number[] {
  return v.split(/[.+-]/).map((x) => Number(x) || 0).slice(0, 4);
}
function greaterVersion(a: string, b: string): boolean {
  const aa = versionRank(a), bb = versionRank(b);
  for (let i = 0; i < 4; i++) if ((aa[i] ?? 0) !== (bb[i] ?? 0)) return (aa[i] ?? 0) > (bb[i] ?? 0);
  return false;
}

/** yarn.lock Classic and Berry (v8). `resolutions` from the root are applied by name. */
export function parseYarnLock(text: string, sourceFile: string, projectPath?: string): ScannedComponent[] {
  interface Block { descriptors: string[]; name: string; version: string; resolution: string; linkType: string; deps: string[] }
  const blocks: Block[] = [];
  let cur: Block | null = null;
  let inDeps = false;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const indent = raw.match(/^\s*/)?.[0].length ?? 0;
    const line = raw.trim();
    if (indent === 0 && line.endsWith(':')) {
      const head = unquote(line.slice(0, -1));
      const descriptors = head.split(/,\s+/).map(unquote).filter(Boolean);
      const name = descriptors[0] ? descriptorName(descriptors[0]).name : '';
      cur = { descriptors, name, version: '', resolution: '', linkType: '', deps: [] };
      blocks.push(cur);
      inDeps = false;
      continue;
    }
    if (!cur) continue;
    if (indent === 2) {
      if (/^version(?::|\s)/.test(line)) cur.version = unquote(line.replace(/^version:?\s*/, ''));
      else if (/^resolution:/.test(line)) cur.resolution = unquote(line.replace(/^resolution:\s*/, ''));
      else if (/^linkType:/.test(line)) cur.linkType = unquote(line.replace(/^linkType:\s*/, ''));
      inDeps = /^(dependencies|optionalDependencies):$/.test(line);
    } else if (indent >= 4 && inDeps) {
      const m = /^((?:@[^/]+\/)?[^:\s]+):\s*(.+)$/.exec(line)
        ?? /^((?:@[^/]+\/)?[^:\s]+)\s+["'](.+)["']$/.exec(line);
      if (m) cur.deps.push(`${unquote(m[1]!)}@${unquote(m[2]!).replace(/^npm:/, '')}`);
    }
  }
  const real = blocks.filter((b) => b.version && b.name !== '__metadata' && !b.resolution.includes('@workspace:') && b.linkType !== 'soft');
  const byName = new Map<string, Block[]>();
  for (const b of real) {
    const list = byName.get(b.name) ?? [];
    list.push(b);
    byName.set(b.name, list);
  }
  const resolveBlock = (name: string, range: string): Block | undefined => {
    const candidates = byName.get(name) ?? [];
    if (!candidates.length) return undefined;
    const pinned = resolutionFor(name);
    const wanted = pinned ?? range;
    const cleanRange = wanted.replace(/^npm:/, '');
    const exact = candidates.find((b) => b.descriptors.some((d) => {
      const x = descriptorName(d);
      const r = x.range.replace(/^npm:/, '');
      return x.name === name && (r === wanted || r === cleanRange);
    }));
    if (exact) return exact;
    return candidates.slice().sort((a, b) => greaterVersion(a.version, b.version) ? -1 : 1)[0];
  };
  // A lockfile alone cannot know which descriptors are production.
  // Use the package.json next to the lock (projectPath when supplied).
  const baseDir = projectPath ? resolve(projectPath) : dirname(resolve(sourceFile));
  let root: any = {};
  try { root = JSON.parse(read(join(baseDir, 'package.json'))); } catch { /* standalone lock */ }
  const resolutions: Record<string, string> = root.resolutions ?? {};
  const resolutionFor = (name: string): string | undefined => {
    if (resolutions[name]) return String(resolutions[name]);
    for (const [key, value] of Object.entries(resolutions)) {
      const bare = key.replace(/^\*\*\//, '').replace(/^\*\//, '');
      if (bare === name || bare.endsWith(`/${name}`)) return String(value);
    }
    return undefined;
  };
  const roots: { block: Block; kind: 'production' | 'development' }[] = [];
  const addRoot = (name: string, range: string, kind: 'production' | 'development') => {
    const b = resolveBlock(name, range);
    if (b) roots.push({ block: b, kind });
  };
  for (const [name, range] of Object.entries(root.dependencies ?? {})) addRoot(name, String(range), 'production');
  for (const [name, range] of Object.entries(root.optionalDependencies ?? {})) addRoot(name, String(range), 'production');
  for (const [name, range] of Object.entries(root.devDependencies ?? {})) addRoot(name, String(range), 'development');
  // Workspace manifests next to the lockfile.
  for (const w of readPackageManifests(baseDir)) {
    for (const [name, range] of Object.entries(w.workspace.dependencies)) addRoot(name, String(range), 'production');
    for (const [name, range] of Object.entries(w.workspace.devDependencies)) addRoot(name, String(range), 'development');
  }
  const prod = new Set<Block>();
  const dev = new Set<Block>();
  const via = new Map<Block, Set<string>>();
  for (const rootEntry of roots) {
    const q: Block[] = [rootEntry.block];
    const seen = new Set<Block>();
    while (q.length) {
      const cur = q.shift()!;
      if (seen.has(cur)) continue;
      seen.add(cur);
      if (rootEntry.kind === 'production') prod.add(cur); else if (!prod.has(cur)) dev.add(cur);
      const set = via.get(cur) ?? new Set<string>();
      if (cur !== rootEntry.block) set.add(rootEntry.block.name);
      via.set(cur, set);
      for (const dep of cur.deps) {
        const { name, range } = descriptorName(dep);
        if (!name || range.startsWith('workspace:') || range.startsWith('link:') || range.startsWith('portal:')) continue;
        const b = resolveBlock(name, range);
        if (b) q.push(b);
      }
    }
  }
  const out: ScannedComponent[] = [];
  for (const b of real) {
    const scope: ScannedComponent['scope'] = prod.has(b) ? 'production' : dev.has(b) ? 'development' : 'unknown';
    out.push(component('npm', b.name, b.version, scope, false, sourceFile, undefined, [...(via.get(b) ?? [])]));
  }
  const directSet = new Set(roots.map((r) => r.block));
  for (const c of out) {
    const b = real.find((x) => x.name === c.name && x.version === c.version);
    if (b && directSet.has(b)) { c.direct = true; c.attribution = 'direct'; }
  }
  return mergeComponents(out);
}

/* ------------------------------------------------------------ Python */

export function parseRequirements(text: string, sourceFile: string, scope: ScannedComponent['scope'] = 'production'): ScannedComponent[] {
  const out: ScannedComponent[] = [];
  const lines = text.replace(/\\\r?\n/g, ' ').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.split(/\s+#/)[0]!.trim();
    if (!line || line.startsWith('#') || line.startsWith('-')) continue;
    if (/^(git\+|https?:|file:|\.{0,2}\/)/i.test(line)) continue;
    const m = /^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]+\])?\s*(?:(===|==)\s*([^\s;]+))?/.exec(line);
    if (!m) continue;
    const name = canonPy(m[1]!);
    const version = m[3] ? m[3].trim() : 'unknown';
    out.push(component('PyPI', name, version, scope, true, sourceFile));
  }
  return mergeComponents(out);
}

function tomlStringArray(body: string): string[] {
  return [...body.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]!);
}

/** pyproject.toml: PEP 621, optional-dependencies, dependency-groups and Poetry tables. */
export function parsePyproject(text: string, sourceFile: string): ScannedComponent[] {
  const out: ScannedComponent[] = [];
  const addSpec = (spec: string, scope: ScannedComponent['scope']) => {
    const m = /^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]+\])?\s*(?:[<>=!~]=?\s*([^;,\s]+))?/.exec(spec.trim());
    if (!m) return;
    out.push(component('PyPI', canonPy(m[1]!), m[2] ?? 'unknown', scope, true, sourceFile));
  };
  const project = /\[project\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? '';
  const dep = /dependencies\s*=\s*\[([\s\S]*?)\]/.exec(project);
  if (dep) for (const spec of tomlStringArray(dep[1]!)) addSpec(spec, 'production');
  const optional = /\[project\.optional-dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? '';
  for (const m of optional.matchAll(/^([A-Za-z0-9_-]+)\s*=\s*\[([\s\S]*?)\]/gm)) {
    for (const spec of tomlStringArray(m[2]!)) addSpec(spec, 'development');
  }
  const groups = /\[dependency-groups\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? '';
  for (const m of groups.matchAll(/^([A-Za-z0-9_-]+)\s*=\s*\[([\s\S]*?)\]/gm)) {
    for (const spec of tomlStringArray(m[2]!)) addSpec(spec, 'development');
  }
  const poetry = /\[tool\.poetry\.dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? '';
  for (const line of poetry.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z0-9_.-]+)\s*=\s*(.+)$/.exec(line);
    if (!m || m[1] === 'python') continue;
    const val = m[2]!.trim();
    const quoted = /^["']([^"']+)["']/.exec(val);
    addSpec(`${m[1]}${quoted ? `==${quoted[1]}` : ''}`, 'production');
  }
  const poetryDev = /\[tool\.poetry\.(?:group\.[^.]+\.)?dev-dependencies\][\s\S]*?(?=\n\[|$)/.exec(text)?.[0] ?? '';
  for (const line of poetryDev.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z0-9_.-]+)\s*=\s*(.+)$/.exec(line);
    if (!m) continue;
    const quoted = /^["']([^"']+)["']/.exec(m[2]!.trim());
    addSpec(`${m[1]}${quoted ? `==${quoted[1]}` : ''}`, 'development');
  }
  return mergeComponents(out);
}

function parseTomlPackages(text: string, sourceFile: string, ecosystem: ScannedComponent['ecosystem'] = 'PyPI'): ScannedComponent[] {
  const out: ScannedComponent[] = [];
  const blocks = text.split(/^\[\[package\]\]$/m).slice(1);
  for (const block of blocks) {
    const name = /^name\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    const version = /^version\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    if (!name || !version) continue;
    const category = /^category\s*=\s*["']([^"']+)["']/m.exec(block)?.[1];
    const groups = /^groups\s*=\s*\[([^\]]*)\]/m.exec(block)?.[1] ?? '';
    const scope: ScannedComponent['scope'] = category === 'dev' || (groups && !/["']main["']/.test(groups)) ? 'development' : 'production';
    out.push(component(ecosystem, canonPy(name), version, scope, false, sourceFile));
  }
  return mergeComponents(out);
}

export function parsePoetryLock(text: string, sourceFile: string): ScannedComponent[] {
  return parseTomlPackages(text, sourceFile);
}
export function parseUvLock(text: string, sourceFile: string): ScannedComponent[] {
  return parseTomlPackages(text, sourceFile);
}

/* ------------------------------------------------------------- discovery */

function findFiles(root: string, names: string[], maxDepth = 2): string[] {
  const out: string[] = [];
  const walk = (dir: string, depth: number) => {
    if (depth > maxDepth) return;
    let entries: string[];
    try { entries = readdirSync(dir); } catch { return; }
    for (const entry of entries) {
      if (entry === 'node_modules' || entry === '.git' || entry === 'dist' || entry === 'build' || entry === '.next' || entry === '__pycache__') continue;
      const abs = join(dir, entry);
      let st; try { st = statSync(abs); } catch { continue; }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (names.includes(entry)) out.push(abs);
    }
  };
  walk(root, 0);
  return out;
}

function pythonScope(file: string): ScannedComponent['scope'] {
  return /(^|[._-])(dev|development|test|tests|testing|ci)([._-]|$)/i.test(basename(file)) ? 'development' : 'production';
}

/** Parse every supported manifest/lockfile in a repository. */
export function scanDependencies(projectPath: string, _options: ScanOptions = {}): ScanResult {
  const root = resolve(projectPath);
  const manifests = readPackageManifests(root);
  const workspaces = manifests.map((m) => m.workspace);
  const components: ScannedComponent[] = [];
  const lockfiles: string[] = [];
  const manifestFiles: string[] = manifests.map((m) => m.path);
  const warnings: string[] = [];
  const add = (list: ScannedComponent[]) => components.push(...list);

  const npmLock = join(root, 'package-lock.json');
  if (isFile(npmLock)) { lockfiles.push('package-lock.json'); add(parseNpmLock(read(npmLock), 'package-lock.json')); }
  const pnpmLock = join(root, 'pnpm-lock.yaml');
  if (isFile(pnpmLock)) { lockfiles.push('pnpm-lock.yaml'); add(parsePnpmLock(read(pnpmLock), 'pnpm-lock.yaml')); }
  const yarnLock = join(root, 'yarn.lock');
  if (isFile(yarnLock)) { lockfiles.push('yarn.lock'); add(parseYarnLock(read(yarnLock), 'yarn.lock', root)); }

  const pyDirs = new Set<string>([root]);
  for (const f of findFiles(root, ['pyproject.toml', 'poetry.lock', 'uv.lock', 'requirements.txt'], 3)) pyDirs.add(dirname(f));
  const directPy = new Set<string>();
  for (const dir of pyDirs) {
    const reqs = [...(isFile(join(dir, 'requirements.txt')) ? [join(dir, 'requirements.txt')] : []),
      ...['requirements-dev.txt', 'requirements-test.txt', 'dev-requirements.txt'].map((n) => join(dir, n)).filter(isFile)];
    for (const file of reqs) {
      const p = rel(root, file);
      if (!manifestFiles.includes(p)) manifestFiles.push(p);
      add(parseRequirements(read(file), p, pythonScope(file)));
    }
    const pyproject = join(dir, 'pyproject.toml');
    if (isFile(pyproject)) {
      const p = rel(root, pyproject);
      if (!manifestFiles.includes(p)) manifestFiles.push(p);
      const list = parsePyproject(read(pyproject), p);
      add(list);
      for (const c of list) if (c.direct) directPy.add(c.name);
    }
    const poetry = join(dir, 'poetry.lock');
    if (isFile(poetry)) {
      const p = rel(root, poetry);
      lockfiles.push(p);
      add(parsePoetryLock(read(poetry), p));
    }
    const uv = join(dir, 'uv.lock');
    if (isFile(uv)) {
      const p = rel(root, uv);
      lockfiles.push(p);
      add(parseUvLock(read(uv), p));
    }
  }

  // Mark direct Python lock/transitive entries and compute simple via roots.
  const py = components.filter((c) => c.ecosystem === 'PyPI');
  if (directPy.size) {
    const roots = py.filter((c) => directPy.has(c.name));
    for (const c of py) {
      if (roots.some((r) => r.name === c.name && r.version === c.version)) {
        c.direct = true; c.attribution = 'direct';
      } else {
        const via = roots.filter((r) => r.name !== c.name).map((r) => r.name);
        if (via.length && !c.via?.length) c.via = [...new Set(via)].slice(0, 20);
      }
    }
  }

  // De-duplicate npm records emitted by both a lockfile and a manifest.
  const merged = mergeComponents(components);
  if (!merged.length) warnings.push('No supported dependency manifest or lockfile found.');
  return {
    projectPath: root,
    scannedAt: new Date().toISOString(),
    lockfiles: [...new Set(lockfiles)],
    manifests: [...new Set(manifestFiles)],
    workspaces,
    components: merged,
    middleware: [],
    modules: [],
    warnings,
  };
}
