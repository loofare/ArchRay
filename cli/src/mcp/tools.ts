/**
 * Stateless ArchRay MCP tools.
 *
 * Every tool takes an explicit project_path so one server process can serve
 * multiple repositories without hidden conversation state. All filesystem and
 * network work stays in this CLI layer; core/src remains browser-safe.
 */
import { existsSync, mkdirSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { indexGraph, impactOf, layerOf } from '../../../core/src/graph';
import { graphLayerCategory, graphLayerLabel, graphLayers, parseGraphLayers } from '../../../core/src/layers';
import { t } from '../../../core/src/i18n';
import { validateView } from '../../../core/src/validate';
import { renderUpgradePrompt } from '../../../core/src/advisory';
import type { ArchGraph, ArchNode, LocalizedText, ViewState } from '../../../core/src/schema';
import type { SecurityFinding } from '../../../core/src/advisory';
import { scanDependencies } from '../scan/lockfiles';
import { scanMiddleware } from '../scan/middleware';
import { loadProjectGraph } from '../scan/mapper';
import { auditProject } from '../scan/audit';
import { scanAiSecurity } from '../scan/ai-security';
import { resolveIntelSession } from '../scan/license';
import type { AuditOptions, AuditReport, LoadedGraph } from '../scan/types';

export interface McpTool {
  name: string;
  title: string;
  description: string;
  annotations?: {
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
    openWorldHint?: boolean;
  };
  inputSchema: {
    type: 'object';
    properties: Record<string, unknown>;
    required?: string[];
    anyOf?: unknown[];
    additionalProperties?: boolean;
  };
}

const projectProperty = {
  type: 'string',
  description: 'Absolute or relative path to the repository/project to inspect.',
};

const layerListProperty = {
  type: 'array',
  items: { type: 'string' },
  description: 'Optional layer filter, e.g. ["client","gateway","data"].',
};

export const TOOLS: McpTool[] = [
  {
    name: 'get_architecture',
    title: 'Get Repository Architecture Graph',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Read a repository architecture graph (semantic .archray/graph.json or deterministic measured skeleton), with modules, dependencies, source paths and flows. Use when an agent asks how a codebase is structured, what modules exist, or which layer a component belongs to.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        layers: layerListProperty,
        detail: { type: 'string', enum: ['summary', 'full'], default: 'summary', description: 'summary returns compact module cards; full adds descriptions, health and alternatives.' },
        refresh: { type: 'boolean', default: false, description: 'Recompute the measured skeleton instead of relying on a cached scan.' },
        locale: { type: 'string', description: 'Preferred locale for localized names, e.g. zh-CN or en.' },
      },
      required: ['project_path'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_impact',
    title: 'Compute Module Blast Radius & Impact',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Compute the deterministic blast radius of replacing or changing a module: direct neighbors, transitive upstream callers, contracts that must be preserved, and affected user flows. Use before a refactor, dependency upgrade, or module replacement.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        module_id: { type: 'string', description: 'Architecture graph node id, e.g. auth.' },
        file_path: { type: 'string', description: 'Repository-relative source file; resolved to the most specific sourcePaths owner.' },
      },
      required: ['project_path'],
      anyOf: [{ required: ['module_id'] }, { required: ['file_path'] }],
      additionalProperties: false,
    },
  },
  {
    name: 'list_structure_issues',
    title: 'List Architecture Health & Coupling Hotspots',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'List static architecture health hotspots, coupling findings and low-replaceability lock-in modules with file evidence. Use when an agent asks what is risky, tightly coupled, hard to replace, or worth refactoring. This is architecture analysis, not a security vulnerability scan.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        min_severity: { type: 'string', enum: ['info', 'warn', 'critical'], default: 'warn' },
        issue_types: { type: 'array', items: { type: 'string' }, description: 'Optional filter, e.g. ["security","lock-in","coupling"].' },
        module_id: { type: 'string', description: 'Restrict to one graph node.' },
        locale: { type: 'string' },
      },
      required: ['project_path'],
      additionalProperties: false,
    },
  },
  {
    name: 'audit_dependencies',
    title: 'Audit Reachable Dependency CVEs & Supply Chain',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    description: 'Run an architecture-aware dependency security audit: OSV and local advisory cards, exposure triage (P0/P1/P2), EOL/unpinned middleware, impact on modules and flows, and an AI upgrade prompt. Use when an agent asks about vulnerable packages, dependency upgrades, CVE/GHSA exposure, or supply-chain risk.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        ecosystems: { type: 'array', items: { type: 'string' }, description: 'Optional ecosystem filter, e.g. ["npm","PyPI","Docker"].' },
        include_dev: { type: 'boolean', default: false },
        offline: { type: 'boolean', default: false },
        privacy_mode: { type: 'string', enum: ['standard', 'strict'], default: 'standard' },
        hub_url: { type: 'string', description: 'Optional ArchRay security intelligence hub URL; defaults to ARCHRAY_HUB_URL.' },
        api_key: { type: 'string', description: 'Optional hub API key; defaults to ARCHRAY_API_KEY.' },
        advisories_path: { type: 'string', description: 'Local advisory-card JSON for offline/reproducible audits.' },
        include_prompt: { type: 'boolean', default: true, description: 'Generate AI repair prompts for top P0/P1 findings only.' },
        max_findings: { type: 'number', default: 20, description: 'Maximum P0/P1 findings returned; P2 is summarized only.' },
      },
      required: ['project_path'],
      additionalProperties: false,
    },
  },
  {
    name: 'render_diagram',
    title: 'Render Interactive 3D/2D Architecture Diagram',
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Write a single-file interactive architecture diagram (3D/2D viewer) for a repository without opening a browser. Use when an agent or user asks for a visual map, architecture diagram, or a shareable HTML overview.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        output_path: { type: 'string', description: 'Output HTML path; defaults to <project>/.archray/index.html.' },
        layers: layerListProperty,
        select_module_id: { type: 'string', description: 'Module to focus/select in the generated view.' },
        lens: { type: 'string', enum: ['topology', 'health', 'replaceability'] },
        style: { type: 'string', enum: ['tech', 'blueprint', 'glass', 'paper'] },
        locale: { type: 'string' },
      },
      required: ['project_path'],
      additionalProperties: false,
    },
  },
  {
    name: 'audit_ai_security',
    title: 'Audit AI Code, Leaked Keys, RLS & MCP Security',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Run ArchRay\'s 18 deterministic AI & Vibe-Coding security rules (ARC-AI-001..018) with Redaction-First masking and Repo-Root Jail: detects leaked API/Stripe/Supabase keys, cross-migration missing RLS, MCP/Skill supply-chain backdoors, steganographic prompt injection, and AI blast-radius hazards. Returns a 0-100 Security Score and 0-deduction Capability Ingredients.',
    inputSchema: {
      type: 'object',
      properties: {
        project_path: projectProperty,
        offline: { type: 'boolean', default: true },
        api_key: { type: 'string', description: 'Optional Pro/Team key for cloud threat intel snapshot; defaults to ARCHRAY_API_KEY.' },
        hub_url: { type: 'string', description: 'Optional hub URL; defaults to ARCHRAY_HUB_URL.' },
      },
      required: ['project_path'],
      additionalProperties: false,
    },
  },
];

interface LoadedArchitecture {
  root: string;
  loaded: LoadedGraph;
  graph: ArchGraph;
  locale: string;
}

const moduleRoot = dirname(fileURLToPath(import.meta.url));

function viewerHtmlPath(): string {
  // Bundled (cli/bin) sits two levels below the package root; source
  // (cli/src/mcp) sits three levels below it.
  for (const candidate of [resolve(moduleRoot, '../..'), resolve(moduleRoot, '../../..')]) {
    const file = join(candidate, 'viewer', 'dist', 'viewer.html');
    if (existsSync(file)) return file;
  }
  throw new Error('Viewer build not found. Run "npm run build" before rendering a diagram.');
}

function projectRoot(projectPath: unknown): string {
  if (typeof projectPath !== 'string' || !projectPath.trim()) throw new Error('project_path is required.');
  const root = resolve(projectPath);
  let st;
  try { st = statSync(root); } catch { throw new Error(`Project not found: ${root}`); }
  if (!st.isDirectory()) throw new Error(`project_path is not a directory: ${root}`);
  return existsSync(root) ? realpathSync(root) : root;
}

function loadArchitecture(projectPath: unknown, opts: { refresh?: boolean; locale?: string } = {}): LoadedArchitecture {
  const root = projectRoot(projectPath);
  const scan = scanDependencies(root);
  scan.middleware = scanMiddleware(root);
  const loaded = loadProjectGraph(root, scan);
  const locale = opts.locale && typeof opts.locale === 'string'
    ? opts.locale
    : (loaded.graph.meta.defaultLocale ?? loaded.graph.meta.locales[0] ?? 'en');
  return { root, loaded, graph: loaded.graph, locale };
}

function localized(text: LocalizedText | undefined, locale: string, fallback = 'en'): string {
  return t(text, locale, fallback);
}

function nodeName(graph: ArchGraph, id: string, locale: string): string {
  const node = graph.nodes.find((n) => n.id === id);
  return node ? localized(node.name, locale) : id;
}

function nodeCard(graph: ArchGraph, node: ArchNode, locale: string, detail: 'summary' | 'full', dependsOn: string[], dependedBy: string[]) {
  const base = {
    id: node.id,
    name: localized(node.name, locale),
    kind: node.kind,
    ...(node.layer ? { layer: node.layer } : {}),
    ...(node.parent ? { parent: node.parent } : {}),
    source_paths: node.sourcePaths ?? [],
    tech_stack: node.techStack ?? [],
    depends_on: dependsOn,
    depended_by: dependedBy,
  };
  if (detail !== 'full') return base;
  return {
    ...base,
    summary: localized(node.summary, locale),
    description: localized(node.description, locale),
    health: node.health ?? null,
    contracts: node.contracts ?? null,
    alternatives: node.alternatives ?? null,
    metrics: node.metrics ?? null,
  };
}

function layerFilter(graph: ArchGraph, input: unknown): Set<string> | null {
  if (input === undefined || input === null) return null;
  if (!Array.isArray(input) || !input.every((x) => typeof x === 'string')) {
    throw new Error('layers must be an array of strings.');
  }
  if (!input.length) return null;
  const parsed = parseGraphLayers(graph, input as string[]);
  if (parsed.unknown.length) {
    const available = graphLayers(graph).join(', ') || '(none)';
    throw new Error(`Unknown layer: ${parsed.unknown.join(', ')}. Available: ${available}.`);
  }
  return new Set(parsed.layers);
}

function matchesLayer(graph: ArchGraph, node: ArchNode, wanted: Set<string> | null, idx = indexGraph(graph)): boolean {
  if (!wanted) return true;
  const raw = node.layer ?? layerOf(idx, node.id);
  if (!raw) return false;
  if (wanted.has(raw)) return true;
  const category = graphLayerCategory(graph, raw);
  return Boolean(category && wanted.has(category));
}

function filteredGraph(graph: ArchGraph, layers: Set<string> | null): ArchGraph {
  if (!layers) return graph;
  const idx = indexGraph(graph);
  const nodes = graph.nodes.filter((n) => matchesLayer(graph, n, layers, idx));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target));
  const flows = (graph.flows ?? []).filter((f) => f.steps.some((s) => ids.has(s.from) || ids.has(s.to)));
  return { ...graph, nodes, edges, ...(graph.flows ? { flows } : {}) };
}

function graphSummary(graph: ArchGraph, locale: string) {
  const layers = graphLayers(graph);
  const modules = graph.nodes.filter((n) => !(idxChildren(graph, n.id).length > 0 && n.kind === 'group')).length;
  return {
    name: localized(graph.meta.name, locale),
    modules,
    nodes: graph.nodes.length,
    edges: graph.edges.length,
    flows: graph.flows?.length ?? 0,
    layers: layers.length,
    generated_at: graph.meta.generatedAt,
    origin: graph.extensions?.origin === 'measured' ? 'measured' : 'semantic',
  };
}

function idxChildren(graph: ArchGraph, id: string): string[] {
  return graph.nodes.filter((n) => n.parent === id).map((n) => n.id);
}

export async function callTool(name: string, input: Record<string, unknown> = {}): Promise<unknown> {
  switch (name) {
    case 'get_architecture': return getArchitecture(input);
    case 'get_impact': return getImpact(input);
    case 'list_structure_issues': return listStructureIssues(input);
    case 'audit_dependencies': return auditDependencies(input);
    case 'render_diagram': return renderDiagram(input);
    case 'audit_ai_security': return auditAiSecurityTool(input);
    default: throw new Error(`Unknown tool: ${name}`);
  }
}

function getArchitecture(input: Record<string, unknown>) {
  const arch = loadArchitecture(input.project_path, { refresh: input.refresh === true, locale: typeof input.locale === 'string' ? input.locale : undefined });
  const wanted = layerFilter(arch.graph, input.layers);
  const graph = filteredGraph(arch.graph, wanted);
  const idx = indexGraph(graph);
  const detail = input.detail === 'full' ? 'full' : 'summary';
  const nodes = graph.nodes;
  const edgePairs = graph.edges;
  const modules = nodes.map((n) => {
    const dependsOn = edgePairs.filter((e) => e.source === n.id).map((e) => e.target);
    const dependedBy = edgePairs.filter((e) => e.target === n.id).map((e) => e.source);
    return nodeCard(graph, n, arch.locale, detail, dependsOn, dependedBy);
  });
  const flows = (graph.flows ?? []).map((f) => ({
    id: f.id,
    name: localized(f.name, arch.locale),
    category: f.category,
    steps: f.steps.map((s) => ({ from: s.from, to: s.to, action: localized(s.action, arch.locale), edge: s.edge })),
  }));
  const layerCards = graphLayers(graph).map((id) => ({
    id,
    label: graphLayerLabel(graph, id, arch.locale),
    module_count: nodes.filter((n) => matchesLayer(graph, n, new Set([id]), idx)).length,
  }));
  return {
    project: arch.root,
    graph_origin: arch.loaded.source === 'existing' ? 'semantic' : 'measured',
    graph_path: arch.loaded.path ?? null,
    summary: graphSummary(graph, arch.locale),
    layers: layerCards,
    modules,
    flows,
    meta: {
      locale: arch.locale,
      detail,
      filtered: Boolean(wanted),
      note: arch.loaded.source === 'existing'
        ? 'Architecture is read from the repository semantic graph.'
        : 'Architecture is a deterministic measured skeleton; source inspection and a semantic graph can refine it.',
    },
  };
}

function getImpact(input: Record<string, unknown>) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === 'string' ? input.locale : undefined });
  const idx = indexGraph(arch.graph);
  let id: string | undefined;
  if (typeof input.module_id === 'string' && input.module_id.trim()) {
    id = input.module_id.trim();
  } else if (typeof input.file_path === 'string' && input.file_path.trim()) {
    const target = normalizeRel(arch.root, input.file_path.trim());
    let best = '';
    for (const n of arch.graph.nodes) {
      for (const raw of n.sourcePaths ?? []) {
        const p = raw.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/$/, '');
        if (p === '.' || target === p || target.startsWith(p + '/')) {
          if (p.length > best.length) { best = p; id = n.id; }
        }
      }
    }
    if (!id) throw new Error(`No module owns file: ${input.file_path}`);
  } else {
    throw new Error('Provide module_id or file_path.');
  }
  if (!id || !idx.byId.has(id)) throw new Error(`Unknown module: ${id}`);
  const imp = impactOf(idx, id);
  const node = idx.byId.get(id)!;
  return {
    project: arch.root,
    module: {
      id,
      name: localized(node.name, arch.locale),
      kind: node.kind,
      layer: node.layer ?? layerOf(idx, id),
      source_paths: node.sourcePaths ?? [],
      tech_stack: node.techStack ?? [],
    },
    direct: imp.direct,
    upstream: imp.upstream,
    mustKeep: imp.mustKeep,
    flows: imp.flows,
    flow_names: imp.flows.map((f) => localized(arch.graph.flows?.find((x) => x.id === f)?.name, arch.locale)),
    graph_origin: arch.loaded.source === 'existing' ? 'semantic' : 'measured',
  };
}

const SEVERITY_RANK: Record<string, number> = { info: 0, warn: 1, critical: 2 };

function listStructureIssues(input: Record<string, unknown>) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === 'string' ? input.locale : undefined });
  const min = typeof input.min_severity === 'string' && input.min_severity in SEVERITY_RANK ? input.min_severity : 'warn';
  const minRank = SEVERITY_RANK[min]!;
  const typeFilter = Array.isArray(input.issue_types) && input.issue_types.length
    ? new Set(input.issue_types.filter((x): x is string => typeof x === 'string').map((x) => x.toLowerCase()))
    : null;
  const onlyModule = typeof input.module_id === 'string' && input.module_id.trim() ? input.module_id.trim() : null;
  const issues: Array<Record<string, unknown>> = [];
  for (const n of arch.graph.nodes) {
    if (onlyModule && n.id !== onlyModule) continue;
    const module = { id: n.id, name: localized(n.name, arch.locale), kind: n.kind, layer: n.layer };
    const findings = n.health?.findings ?? [];
    for (const f of findings) {
      const rawSeverity = String(f.severity ?? 'info').toLowerCase();
      if ((SEVERITY_RANK[rawSeverity] ?? 0) < minRank) continue;
      if (typeFilter && !typeFilter.has(String(f.type).toLowerCase())) continue;
      issues.push({
        module_id: n.id,
        module,
        type: f.type,
        severity: rawSeverity,
        text: localized(f.text, arch.locale),
        evidence: f.evidence ?? [],
        analysis: 'static architecture finding, not a security vulnerability',
      });
    }
    if ((n.alternatives?.replaceability ?? '').toLowerCase() === 'low') {
      if (SEVERITY_RANK.warn! < minRank) continue;
      if (typeFilter && !typeFilter.has('lock-in') && !typeFilter.has('replaceability')) continue;
      issues.push({
        module_id: n.id,
        module,
        type: 'lock-in',
        severity: 'warn',
        text: localized(n.alternatives?.rationale, arch.locale) || `Low replaceability: ${localized(n.name, arch.locale)} is tightly coupled to its current implementation.`,
        evidence: n.sourcePaths ?? [],
        lock_in: n.alternatives?.lockIn ?? [],
        analysis: 'static architecture finding, not a security vulnerability',
      });
    }
  }
  const counts = { info: 0, warn: 0, critical: 0, total: issues.length };
  for (const issue of issues) {
    const sev = String(issue.severity) as 'info' | 'warn' | 'critical';
    if (sev in counts) counts[sev] += 1;
  }
  return {
    project: arch.root,
    graph_origin: arch.loaded.source === 'existing' ? 'semantic' : 'measured',
    disclaimer: 'Structural architecture analysis only. These are not security vulnerability findings; use audit_dependencies for package/CVE exposure.',
    issues,
    summary: { ...counts, low_replaceability: issues.filter((i) => i.type === 'lock-in').length, min_severity: min },
    meta: { note: 'health findings and alternatives.replaceability === "low" from the selected architecture graph.' },
  };
}

async function auditDependencies(input: Record<string, unknown>) {
  const root = projectRoot(input.project_path);
  const hubUrl = typeof input.hub_url === 'string' && input.hub_url.trim()
    ? input.hub_url.trim()
    : process.env.ARCHRAY_HUB_URL;
  const apiKey = typeof input.api_key === 'string' && input.api_key.trim()
    ? input.api_key.trim()
    : process.env.ARCHRAY_API_KEY;
  const opts: AuditOptions = {
    offline: input.offline === true,
    includeDev: input.include_dev === true,
    privacy: input.privacy_mode === 'strict' ? 'strict' : 'standard',
    ...(typeof input.advisories_path === 'string' && input.advisories_path.trim() ? { advisories: resolve(input.advisories_path) } : {}),
    ...(hubUrl ? { hubUrl } : {}),
    ...(apiKey ? { apiKey } : {}),
  };
  const run = await auditProject(root, opts);
  const ecosystems = Array.isArray(input.ecosystems) && input.ecosystems.length
    ? new Set(input.ecosystems.filter((x): x is string => typeof x === 'string').map((x) => x.toLowerCase()))
    : null;
  const all = run.report.findings.filter((f) => !ecosystems || ecosystems.has(f.component.ecosystem.toLowerCase()));
  const p0p1 = all.filter((f) => f.urgency === 'P0_URGENT' || f.urgency === 'P1_IMPORTANT');
  const p2 = all.filter((f) => f.urgency === 'P2_LOW');
  const max = Math.max(1, Math.min(100, Number.isFinite(input.max_findings) ? Number(input.max_findings) : 20));
  const idx = indexGraph(run.graph);
  const includePrompt = input.include_prompt !== false;
  const findings = p0p1.slice(0, max).map((f) => {
    const copy: Record<string, unknown> = {
      vuln_id: f.vuln_id,
      aliases: f.aliases,
      component: f.component,
      urgency: f.urgency,
      confidence: f.confidence,
      module_id: f.module_id,
      layer: f.layer,
      impact: f.impact,
      minimal_safe_version: f.minimal_safe_version,
      severity: f.severity,
      summary: f.summary,
      evidence: f.evidence,
      source: f.source,
      advisory_id: f.advisory?.advisory_id,
    };
    if (includePrompt) copy.decision_prompt = renderUpgradePrompt(f, idx, run.graph.meta.defaultLocale ?? run.graph.meta.locales[0] ?? 'en');
    return copy;
  });
  const counts = {
    P0_URGENT: p0p1.filter((f) => f.urgency === 'P0_URGENT').length,
    P1_IMPORTANT: p0p1.filter((f) => f.urgency === 'P1_IMPORTANT').length,
    P2_LOW: p2.length,
    total: all.length,
  };
  const middleware = run.report.middleware_hygiene.filter((m) => !ecosystems || ecosystems.has('docker'));
  return {
    project: root,
    graph_origin: run.graphSource === 'existing' ? 'semantic' : 'measured',
    graph_path: null,
    security_baseline: {
      ...run.report.security_baseline,
      packages_scanned: ecosystems ? run.scan.components.filter((c) => ecosystems.has(c.ecosystem.toLowerCase())).length : run.report.security_baseline.packages_scanned,
    },
    counts,
    findings,
    middleware_hygiene: middleware,
    p2_summary: { count: p2.length, note: 'P2 low/dev/orphan findings are collapsed; ask for the full report via the CLI if needed.' },
    privacy_mode: run.report.privacy_mode,
    checked_at: run.report.checked_at,
    warnings: run.report.warnings,
    meta: {
      hub_connected: Boolean(hubUrl),
      hub_authenticated: Boolean(apiKey),
      returned_findings: findings.length,
      total_p0_p1: p0p1.length,
      ...(!hubUrl && p0p1.length
        ? { upgrade_hint: '本地结果只基于公开 OSV 与本地情报卡。接入 ArchRay 安全升级情报中台可解锁 P0/P1 的优先级研判、避坑手册与每日自动守护；在此之前请按 P0/P1 证据人工复核。' }
        : {}),
    },
  };
}

function normalizeRel(root: string, file: string): string {
  const abs = isAbsolute(file) ? file : resolve(root, file);
  return relative(root, abs).split(sep).join('/').replace(/^\.\//, '');
}

function renderDiagram(input: Record<string, unknown>) {
  const arch = loadArchitecture(input.project_path, { locale: typeof input.locale === 'string' ? input.locale : undefined });
  const graph = arch.graph;
  const layers = layerFilter(graph, input.layers);
  if (layers) {
    const parsed = parseGraphLayers(graph, input.layers as string[]);
    parsed.layers = parsed.layers.filter((l) => layers.has(l));
  }
  const select = typeof input.select_module_id === 'string' && input.select_module_id.trim()
    ? input.select_module_id.trim()
    : undefined;
  if (select && !graph.nodes.some((n) => n.id === select)) throw new Error(`Unknown select_module_id: ${select}`);
  const lens = ['topology', 'health', 'replaceability'].includes(String(input.lens)) ? input.lens as ViewState['lens'] : undefined;
  const STYLE: Record<string, ViewState['theme']> = { tech: 'midnight', blueprint: 'blueprint', glass: 'glass', paper: 'paper' };
  const style = typeof input.style === 'string' ? input.style : 'tech';
  if (!STYLE[style]) throw new Error(`Unknown style: ${style}. Use tech, blueprint, glass or paper.`);
  const locale = typeof input.locale === 'string' && input.locale.trim() ? input.locale.trim() : arch.locale;
  if (!graph.meta.locales.includes(locale)) {
    throw new Error(`Language ${locale} is not in this graph (${graph.meta.locales.join(', ')}).`);
  }
  const view: ViewState = {
    viewVersion: '1',
    locale,
    theme: STYLE[style],
    ...(layers ? { layers: [...layers] } : {}),
    ...(select ? { select } : {}),
    ...(lens ? { lens } : {}),
  };
  const check = validateView(view);
  if (!check.ok) throw new Error(check.errors.map((e) => `${e.path}: ${e.message}`).join('\n'));
  const output = typeof input.output_path === 'string' && input.output_path.trim()
    ? (isAbsolute(input.output_path) ? input.output_path : resolve(arch.root, input.output_path))
    : join(arch.root, '.archray', 'index.html');
  mkdirSync(dirname(output), { recursive: true });
  let html = readFileSync(viewerHtmlPath(), 'utf8');
  const embed = (value: unknown) => JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
    .replace(/[\u007f-\uffff]/g, (ch) => '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'));
  const name = graph.meta.name;
  const title = typeof name === 'string' ? name : Object.values(name)[0] ?? 'ArchRay';
  const escapedTitle = String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapedTitle} — ArchRay</title>`);
  html = html.replace('</head>', () => `<script>window.__ARCHRAY_DATA__=${embed(graph)};window.__ARCHRAY_VIEW__=${embed(view)};</script></head>`);
  writeFileSync(output, html);
  return {
    path: output,
    file_url: `file://${output}`,
    select_module_id: select ?? null,
    lens: lens ?? 'topology',
    views: { layers: view.layers ?? graphLayers(graph), lens: lens ?? 'topology', style, locale, select: select ?? null },
    note: 'Single-file offline architecture diagram. Static view only; no security conclusion is implied.',
  };
}

async function auditAiSecurityTool(input: Record<string, unknown>) {
  const root = projectRoot(input.project_path);
  const offline = input.offline !== false;
  const apiKey = typeof input.api_key === 'string' ? input.api_key.trim() : undefined;
  const hubUrl = typeof input.hub_url === 'string' ? input.hub_url.trim() : undefined;
  const session = await resolveIntelSession({
    offline,
    ...(apiKey ? { apiKey } : {}),
    ...(hubUrl ? { hubUrl } : {}),
  });
  const scan = scanAiSecurity(root, { intel: session.intel });
  return {
    project: root,
    security_score: scan.security_score,
    counts: scan.counts,
    findings: scan.findings,
    capability_ingredients: scan.capability_ingredients,
    license: { tier: session.tier, plan: session.plan, mode: session.mode },
    meta: {
      files_scanned: scan.files_scanned,
      jail_skipped_symlinks: scan.jail_skipped_symlinks,
      duration_ms: scan.duration_ms,
      redaction_first: true,
    },
  };
}
