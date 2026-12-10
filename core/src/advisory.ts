/**
 * Browser-safe security advisory types, privacy sanitisation and exposure triage.
 *
 * This module deliberately contains no `node:*` imports: the viewer bundles
 * `@archray/core`, so all I/O (OSV, cache, filesystem) lives in `cli/src/scan`.
 */
import { FormatRegistry, Type, type Static } from '@sinclair/typebox';
import { Value } from '@sinclair/typebox/value';
import { impactOf, indexGraph, layerOf, type GraphIndex, type Impact } from './graph';
import { canonicalLayer, graphLayerCategory } from './layers';
import { t } from './i18n';
import type { ArchGraph, LocalizedText } from './schema';

if (!FormatRegistry.Has('date-time')) FormatRegistry.Set('date-time', (v) => !Number.isNaN(Date.parse(v)));

const Eco = Type.Union(
  [
    Type.Literal('npm'), Type.Literal('PyPI'), Type.Literal('Docker'), Type.Literal('Go'),
    Type.Literal('Maven'), Type.Literal('RubyGems'), Type.Literal('NuGet'),
    Type.Literal('Packagist'), Type.Literal('crates.io'), Type.Literal('other'),
  ],
  { description: 'Upstream package/image ecosystem.' }
);

export const AdvisoryComponent = Type.Object({
  ecosystem: Eco,
  name: Type.String({ minLength: 1, maxLength: 200 }),
  tech_id: Type.String({ minLength: 1, pattern: '^[a-z0-9][a-z0-9-]*$' }),
  category: Type.Union(
    ['frontend', 'backend', 'ai', 'data', 'infra', 'security', 'tooling', 'runtime', 'unknown']
      .map((v) => Type.Literal(v))
  ),
}, { additionalProperties: false });

export const AdvisorySignals = Type.Object({
  cve_ids: Type.Array(Type.String({ pattern: '^CVE-[0-9]{4}-[0-9]{4,}$' }), { uniqueItems: true }),
  ghsa_ids: Type.Array(Type.String({ pattern: '^GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}$' }), { uniqueItems: true }),
  in_cisa_kev: Type.Boolean(),
  epss_score: Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()]),
  public_exposure_sensitive: Type.Boolean(),
}, { additionalProperties: false });

export const AdvisoryVersionGuidance = Type.Object({
  branch: Type.String({ minLength: 1, maxLength: 80 }),
  affected_range: Type.String({ minLength: 1, maxLength: 200 }),
  minimal_safe_version: Type.String({ minLength: 1, maxLength: 100 }),
  upgrade_type: Type.Union(['patch', 'minor', 'major', 'image-tag', 'manual'].map((v) => Type.Literal(v))),
  breaking_change_risk: Type.Union(['low', 'medium', 'high'].map((v) => Type.Literal(v))),
  branch_eol: Type.Boolean(),
  eol_note: Type.Optional(Type.String({ maxLength: 400 })),
}, { additionalProperties: false });

export const AdvisoryPlaybook = Type.Object({
  breaking_changes: Type.Array(Type.String({ minLength: 5, maxLength: 400 }), { minItems: 1 }),
  related_packages_to_check: Type.Array(Type.String({ minLength: 1, maxLength: 120 })),
  temporary_mitigation: Type.String({ minLength: 10, maxLength: 800 }),
  verification_steps: Type.Array(Type.String({ minLength: 5, maxLength: 400 }), { minItems: 2 }),
}, { additionalProperties: false });

export const AdvisorySource = Type.Object({
  url: Type.String({ pattern: '^https://' }),
  kind: Type.Union(['advisory', 'vendor', 'cve', 'ghsa', 'release', 'kev', 'epss', 'docs'].map((v) => Type.Literal(v))),
  note: Type.Optional(Type.String({ maxLength: 300 })),
}, { additionalProperties: false });

export const AdvisoryCard = Type.Object({
  advisory_id: Type.String({ pattern: '^ARC-[0-9]{4}-[0-9]{4,}$' }),
  component: AdvisoryComponent,
  tech_id_new: Type.Optional(Type.Boolean()),
  urgent_pinned: Type.Optional(Type.Boolean()),
  urgency: Type.Union(['P0_URGENT', 'P1_IMPORTANT', 'P2_LOW'].map((v) => Type.Literal(v))),
  urgency_rationale: Type.String({ minLength: 20, maxLength: 1200 }),
  signals: AdvisorySignals,
  version_guidance: Type.Array(AdvisoryVersionGuidance, { minItems: 1 }),
  upgrade_playbook: AdvisoryPlaybook,
  agent_prompt_template: Type.String({
    minLength: 120,
    maxLength: 3000,
    pattern: '\\{\\{minimal_safe_version\\}\\}',
  }),
  public_summary: Type.Object({
    'zh-CN': Type.String({ minLength: 30, maxLength: 1000 }),
    en: Type.String({ minLength: 30, maxLength: 1000 }),
  }, { additionalProperties: false }),
  sources: Type.Array(AdvisorySource, { minItems: 1 }),
  verified_at: Type.String({ format: 'date-time' }),
  review_status: Type.Union(['draft', 'verified'].map((v) => Type.Literal(v))),
}, {
  $id: 'https://archray.dev/schemas/advisory-card.schema.json',
  additionalProperties: false,
});

export type AdvisoryComponent = Static<typeof AdvisoryComponent>;
export type AdvisorySignals = Static<typeof AdvisorySignals>;
export type AdvisoryVersionGuidance = Static<typeof AdvisoryVersionGuidance>;
export type AdvisoryPlaybook = Static<typeof AdvisoryPlaybook>;
export type AdvisorySource = Static<typeof AdvisorySource>;
export type AdvisoryCard = Static<typeof AdvisoryCard>;

export type Urgency = AdvisoryCard['urgency'];
export type ScanScope = 'production' | 'development' | 'build' | 'unknown';
export type FindingConfidence = 'confirmed' | 'likely' | 'needs_review';
export type Attribution = 'direct' | 'transitive' | 'middleware' | 'unattributed';

export const ScannedComponent = Type.Object({
  ecosystem: Eco,
  name: Type.String({ minLength: 1 }),
  version: Type.String(),
  scope: Type.Union(['production', 'development', 'build', 'unknown'].map((v) => Type.Literal(v))),
  direct: Type.Boolean(),
  via: Type.Optional(Type.Array(Type.String())),
  sourceFile: Type.String({ minLength: 1 }),
  moduleIds: Type.Array(Type.String()),
  layerCategories: Type.Array(Type.String()),
  attribution: Type.Union(['direct', 'transitive', 'middleware', 'unattributed'].map((v) => Type.Literal(v))),
  workspace: Type.Optional(Type.String()),
  private: Type.Optional(Type.Boolean()),
  registry: Type.Optional(Type.String()),
}, { additionalProperties: false });

export type ScannedComponent = Static<typeof ScannedComponent>;

export const MiddlewareFinding = Type.Object({
  ecosystem: Type.Literal('Docker'),
  name: Type.String({ minLength: 1 }),
  image: Type.String({ minLength: 1 }),
  version: Type.Optional(Type.String()),
  tech_id: Type.Optional(Type.String()),
  layer: Type.Optional(Type.String()),
  kind: Type.Optional(Type.String()),
  service: Type.Optional(Type.String()),
  pinned: Type.Boolean(),
  unpinned_tag: Type.Boolean(),
  sourceFile: Type.String({ minLength: 1 }),
}, { additionalProperties: false });

export type MiddlewareFinding = Static<typeof MiddlewareFinding>;

export const ImpactSchema = Type.Object({
  direct: Type.Array(Type.String()),
  upstream: Type.Array(Type.String()),
  mustKeep: Type.Array(Type.String()),
  flows: Type.Array(Type.String()),
}, { additionalProperties: false });

export const SecurityFinding = Type.Object({
  vuln_id: Type.String({ minLength: 1 }),
  aliases: Type.Array(Type.String()),
  component: Type.Object({
    ecosystem: Eco,
    name: Type.String({ minLength: 1 }),
    version: Type.String(),
  }, { additionalProperties: false }),
  urgency: Type.Union(['P0_URGENT', 'P1_IMPORTANT', 'P2_LOW'].map((v) => Type.Literal(v))),
  candidate: Type.Optional(Type.Boolean()),
  confidence: Type.Union(['confirmed', 'likely', 'needs_review'].map((v) => Type.Literal(v))),
  module_id: Type.Optional(Type.String()),
  layer: Type.Optional(Type.String()),
  impact: Type.Optional(ImpactSchema),
  advisory: Type.Optional(AdvisoryCard),
  minimal_safe_version: Type.Optional(Type.String()),
  summary: Type.Optional(Type.String()),
  severity: Type.Optional(Type.String()),
  scope: Type.Optional(Type.String()),
  evidence: Type.Array(Type.String()),
  source: Type.Union(['osv', 'hub', 'local', 'middleware', 'unknown'].map((v) => Type.Literal(v))),
  checked_at: Type.String({ format: 'date-time' }),
}, { additionalProperties: false });

export type SecurityFinding = Static<typeof SecurityFinding>;

/* ------------------------------------------------------------- validation */

export interface AdvisoryIssue { path: string; message: string }

/** TypeBox + semantic checks for the Phase 0 advisory-card contract. */
export function validateAdvisoryCard(input: unknown): { ok: boolean; errors: AdvisoryIssue[] } {
  const errors: AdvisoryIssue[] = [];
  for (const err of Value.Errors(AdvisoryCard, input)) {
    errors.push({ path: err.path || '/', message: err.message });
    if (errors.length > 50) break;
  }
  if (errors.length) return { ok: false, errors };

  const card = input as AdvisoryCard;
  if (card.review_status === 'verified' && Number.isNaN(Date.parse(card.verified_at))) {
    errors.push({ path: '/verified_at', message: 'verified_at must be an ISO 8601 date-time' });
  }
  if (!card.public_summary['zh-CN'].trim() || !card.public_summary.en.trim()) {
    errors.push({ path: '/public_summary', message: 'public_summary requires non-empty zh-CN and en text' });
  }
  const badSource = card.sources.find((s) => !/^https:\/\//i.test(s.url));
  if (badSource) errors.push({ path: '/sources', message: `source must be https: ${badSource.url}` });
  for (const [i, g] of card.version_guidance.entries()) {
    if (/[\s^~><=*]|(^|\.)x($|\.)/i.test(g.minimal_safe_version)) {
      errors.push({ path: `/version_guidance/${i}/minimal_safe_version`, message: 'minimal_safe_version must be an exact version' });
    }
  }
  const placeholder = /\b(TODO|TBD|FIXME|lorem ipsum)\b/i.exec(JSON.stringify(input));
  if (placeholder) errors.push({ path: '/', message: `placeholder text is not allowed: ${placeholder[0]}` });
  return { ok: errors.length === 0, errors };
}

/* ---------------------------------------------------------------- privacy */

const PUBLIC_SCOPES = new Set([
  '@nestjs', '@modelcontextprotocol', '@langchain', '@prisma', '@next', '@types', '@babel',
  '@vitejs', '@tailwindcss', '@radix-ui', '@tanstack', '@sentry', '@aws-sdk', '@google-cloud',
  '@azure', '@stripe', '@auth', '@vercel', '@swc', '@esbuild', '@rollup', '@sinclair',
  '@vitest', '@testing-library', '@emotion', '@mui', '@apollo', '@graphql', '@trpc', '@hookform',
  '@floating-ui', '@internationalized', '@react-aria', '@react-stately', '@react-types', '@formatjs',
  '@octokit', '@docusaurus', '@mdx-js', '@playwright', '@puppeteer', '@cypress', '@nx', '@angular',
  '@ionic', '@capacitor', '@expo', '@react-native', '@sveltejs', '@astrojs', '@nuxt', '@vue',
  '@iconify', '@headlessui', '@heroicons', '@tabler', '@tiptap', '@codemirror', '@lezer', '@uiw',
  '@monaco-editor', '@xterm', '@zip.js', '@js-joda', '@noble', '@scure', '@solana',
  '@ethersproject', '@wagmi', '@rainbow-me', '@metamask', '@walletconnect', '@cosmjs', '@polkadot',
  '@substrate', '@libp2p', '@multiformats', '@stablelib', '@chainsafe', '@ethereumjs',
  '@openzeppelin', '@uniswap', '@aave', '@compound', '@makerdao', '@curvefi', '@yearn',
  '@sushiswap', '@balancer', '@gnosis', '@safe-global', '@ensdomains', '@aragon', '@superfluid',
  '@0x', '@paraswap', '@kyber', '@bancor', '@loopring', '@dydx', '@synthetix', '@uniswap',
]);

const PRIVATE_MARKERS = [
  /(^|[\s/*])file:/i, /(^|[\s/*])link:/i, /(^|[\s/*])workspace:/i, /(^|[\s/*])portal:/i,
  /git\+/i, /github:/i, /gitlab:/i, /bitbucket:/i, /ssh:\/\//i, /git@/i,
  /https?:\/\/(github|gitlab|bitbucket)\.com/i,
  /(^|\/)(registry\.(internal|local|corp)|localhost:\d+|[^/]+\.(internal|local)\/)/i,
];

function privateComponent(c: ScannedComponent): boolean {
  if (c.private) return true;
  const scope = c.name.startsWith('@') ? c.name.slice(0, c.name.indexOf('/')) : '';
  if (scope && !PUBLIC_SCOPES.has(scope)) return true;
  const hay = [c.name, c.sourceFile, c.workspace ?? '', ...(c.via ?? [])].join(' ');
  if (PRIVATE_MARKERS.some((re) => re.test(hay))) return true;
  if (c.registry && !/^https:\/\/(registry\.npmjs\.org|pypi\.org|files\.pythonhosted\.org|registry\.yarnpkg\.com)/i.test(c.registry)) return true;
  return false;
}

function moduleInfo(graph: ArchGraph, component: ScannedComponent): {
  categories: string[];
  moduleIds: string[];
  exposed: boolean;
  inCoreFlow: boolean;
} {
  const idx = indexGraph(graph);
  const moduleIds = component.moduleIds.filter((id) => idx.byId.has(id));
  const cats = new Set(component.layerCategories);
  for (const id of moduleIds) {
    const cat = graphLayerCategory(graph, layerOf(idx, id));
    if (cat) cats.add(cat);
  }
  const categories = [...cats];
  const core = new Set(['client', 'edge', 'gateway', 'service']);
  const exposed = categories.some((c) => core.has(c))
    || (component.attribution === 'middleware' && categories.some((c) => c === 'data' || c === 'gateway'));
  const subtree = new Set(moduleIds);
  const inCoreFlow = (graph.flows ?? []).some((f) =>
    f.steps.some((s) => subtree.has(s.from) || subtree.has(s.to))
    && (!f.category || f.category === 'core')
  );
  return { categories, moduleIds, exposed, inCoreFlow };
}

export type HubComponentStrict = { ecosystem: string; name: string; version: string };
export type HubComponentStandard = HubComponentStrict & {
  scope: ScanScope;
  layer_category: string;
  exposed: boolean;
  in_core_flow: boolean;
};

/**
 * Whitelist-only payload for the private hub. Never returns paths, module names,
 * source text, credentials, private scopes or git/registry URLs.
 */
export function sanitizeForHub(
  components: ScannedComponent[],
  graph: ArchGraph,
  mode: 'standard' | 'strict',
): HubComponentStrict[] | HubComponentStandard[] {
  const seen = new Set<string>();
  const out: (HubComponentStrict | HubComponentStandard)[] = [];
  for (const c of components) {
    if (!c.name || !c.version || privateComponent(c)) continue;
    const key = `${c.ecosystem}:${c.name}@${c.version}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const info = moduleInfo(graph, c);
    if (mode === 'strict') {
      out.push({ ecosystem: c.ecosystem, name: c.name, version: c.version });
    } else {
      out.push({
        ecosystem: c.ecosystem,
        name: c.name,
        version: c.version,
        scope: c.scope as ScanScope,
        layer_category: info.categories[0] ?? c.layerCategories[0] ?? 'unknown',
        exposed: info.exposed,
        in_core_flow: info.inCoreFlow,
      });
    }
  }
  return out;
}

/* ----------------------------------------------------------------- triage */

export type ExploitClass = 'rce' | 'auth_bypass' | 'dos' | 'xss' | 'ssrf' | 'sqli' | 'other' | string;

export interface TriageInput {
  severity?: 'critical' | 'high' | 'medium' | 'moderate' | 'low' | 'info' | string;
  confidence?: FindingConfidence;
  scope?: ScanScope;
  prod?: boolean;
  dev?: boolean;
  layer?: string;
  layerCategory?: string;
  inCisaKev?: boolean;
  in_cisa_kev?: boolean;
  kev?: boolean;
  exploitClass?: ExploitClass | ExploitClass[];
  exploit_classes?: ExploitClass | ExploitClass[];
  inCoreFlow?: boolean;
  flows?: string[];
  eol?: boolean;
  branchEol?: boolean;
  unpinnedTag?: boolean;
  unattributed?: boolean;
  attribution?: Attribution;
  middleware?: boolean;
}

export interface TriageResult {
  urgency: Urgency;
  candidate: boolean;
  confidence: FindingConfidence;
  reasons: string[];
  rationale: string;
}

const CORE_LAYERS = new Set(['client', 'edge', 'gateway', 'service']);
const P1_LAYERS = new Set(['client', 'gateway', 'service', 'data', 'async']);
const MIDDLEWARE_LAYERS = new Set(['client', 'gateway', 'service', 'data', 'async', 'platform']);

function normaliseSeverity(v: TriageInput['severity']): 'critical' | 'high' | 'medium' | 'low' | 'info' {
  const s = String(v ?? 'medium').toLowerCase();
  if (s === 'moderate') return 'medium';
  if (s === 'critical' || s === 'high' || s === 'medium' || s === 'low' || s === 'info') return s;
  return 'medium';
}

/** Deterministic exposure-aware priority used by the CLI, MCP and hub alike. */
export function triageFinding(input: TriageInput): TriageResult {
  const confidence = input.confidence ?? 'confirmed';
  const severity = normaliseSeverity(input.severity);
  const scope = input.scope ?? (input.dev ? 'development' : input.prod === false ? 'unknown' : 'production');
  const layer = canonicalLayer(input.layerCategory ?? input.layer) ?? input.layerCategory ?? input.layer ?? 'unknown';
  const coreLayer = CORE_LAYERS.has(layer);
  const inCoreFlow = Boolean(input.inCoreFlow || (input.flows ?? []).length > 0);
  const kev = Boolean(input.inCisaKev ?? input.in_cisa_kev ?? input.kev);
  const classes = ([] as ExploitClass[]).concat(input.exploitClass ?? input.exploit_classes ?? []);
  const exploit = new Set(classes.map((c) => String(c).toLowerCase()));
  const authBypass = exploit.has('auth_bypass') || exploit.has('authbypass') || exploit.has('auth-bypass');
  const rce = exploit.has('rce');
  const eol = Boolean(input.eol ?? input.branchEol);
  const unpinned = Boolean(input.unpinnedTag);
  const production = scope === 'production';
  const devOnly = scope === 'development' || scope === 'build';
  const unattributed = input.attribution === 'unattributed' || input.unattributed || layer === 'unknown';
  const reasons: string[] = [];

  if (devOnly || layer === 'platform') {
    reasons.push(devOnly ? '仅开发/构建依赖，生产运行路径不可达' : '仅平台工具链，未进入生产数据路径');
    return result('P2_LOW', false, confidence, reasons);
  }
  if (layer === 'external') {
    reasons.push('外部 SaaS/第三方节点，默认不进入本地处置队列');
    return result('P2_LOW', false, confidence, reasons);
  }
  if (unattributed && severity !== 'critical' && severity !== 'high') {
    reasons.push('未归属到可执行模块的低/中危依赖');
    return result('P2_LOW', false, confidence, reasons);
  }

  const p0 = production
    && confidence !== 'needs_review'
    && (kev || ((authBypass || rce) && (severity === 'critical' || severity === 'high') && (coreLayer || inCoreFlow)));

  if (p0) {
    if (kev) reasons.push('命中 CISA KEV（在野利用）');
    if (authBypass) reasons.push('鉴权绕过类漏洞');
    if (rce) reasons.push('远程代码执行类漏洞');
    if (coreLayer) reasons.push(`位于生产 ${layer} 层`);
    if (inCoreFlow) reasons.push('触及核心业务流');
    reasons.push('P0 为静态可达性候选，实施前仍需人工确认函数级调用');
    return result('P0_URGENT', true, confidence, reasons);
  }

  if (production && (severity === 'critical' || severity === 'high' || (severity === 'medium' && P1_LAYERS.has(layer)) || (eol && MIDDLEWARE_LAYERS.has(layer)) || (unpinned && MIDDLEWARE_LAYERS.has(layer)))) {
    if (severity === 'critical' || severity === 'high') reasons.push(`生产路径存在 ${severity} 风险`);
    if (severity === 'medium' && P1_LAYERS.has(layer)) reasons.push(`生产 ${layer} 层的中危项需排期`);
    if (eol) reasons.push('生产中间件分支已 EOL');
    if (unpinned) reasons.push('生产镜像未锁定补丁版本');
    if (confidence === 'needs_review') reasons.push('归属或调用关系需人工复核，因此不升级为 P0');
    return result('P1_IMPORTANT', false, confidence, reasons);
  }

  if (severity === 'critical' || severity === 'high') {
    reasons.push('高危但生产可达性/归属不足，先降级观察');
  } else {
    reasons.push('低/中危且不在生产关键层');
  }
  return result('P2_LOW', false, confidence, reasons);

  function result(urgency: Urgency, candidate: boolean, conf: FindingConfidence, why: string[]): TriageResult {
    const rationale = why.length ? why.join('；') : '未命中 P0/P1 条件';
    return { urgency, candidate, confidence: conf, reasons: why, rationale };
  }
}

/* ---------------------------------------------------------------- prompt */

function safeText(text: LocalizedText | undefined, locale: string, fallback: string): string {
  return text ? t(text, locale, fallback) : fallback;
}

function versionFor(finding: SecurityFinding, card: AdvisoryCard | undefined): string | undefined {
  if (finding.minimal_safe_version) return finding.minimal_safe_version;
  if (!card) return undefined;
  const installed = finding.component.version;
  const guidance = card.version_guidance.find((g) => {
    if (g.branch_eol) return false;
    return g.affected_range.includes(installed) || installed.startsWith(g.branch.replace(/\.x$/, '.'));
  }) ?? card.version_guidance.find((g) => !g.branch_eol) ?? card.version_guidance[0];
  return guidance?.minimal_safe_version;
}

/**
 * Render both the 30-second decision card and the full architecture-aware AI
 * repair package. Deterministic impact comes from the graph, never from an LLM.
 */
export function renderUpgradePrompt(
  finding: SecurityFinding,
  graphIndex: GraphIndex | null | undefined,
  locale: string,
): string {
  const zh = locale.toLowerCase().startsWith('zh');
  const card = finding.advisory;
  const def = graphIndex?.graph.meta.defaultLocale ?? 'en';
  const nameOf = (id: string) => {
    const n = graphIndex?.byId.get(id);
    return n ? t(n.name, locale, def) || id : id;
  };
  const impact: Impact = finding.impact
    ?? (graphIndex && finding.module_id ? impactOf(graphIndex, finding.module_id) : { direct: [], upstream: [], mustKeep: [], flows: [] });
  const version = versionFor(finding, card) ?? (zh ? '（未知，需查情报卡）' : '(unknown; check advisory card)');
  const component = `${finding.component.ecosystem}:${finding.component.name}@${finding.component.version}`;
  const flowNames = impact.flows.map((id) => {
    const f = graphIndex?.graph.flows?.find((x) => x.id === id);
    return f ? safeText(f.name, locale, id) : id;
  });
  const lines: string[] = [];
  const push = (...xs: string[]) => lines.push(...xs);

  push(
    zh ? `# ArchRay 安全升级任务：${component}` : `# ArchRay security upgrade task: ${component}`,
    '',
    zh ? '## 30 秒决策卡' : '## 30-second decision card',
    `- ${zh ? '情报卡' : 'Advisory'}: ${finding.vuln_id}${card ? ` (${card.advisory_id})` : ''}`,
    `- ${zh ? '优先级' : 'Priority'}: ${finding.urgency}${finding.candidate ? (zh ? '（P0 静态候选，需人工确认）' : ' (P0 static candidate; human confirmation required)') : ''}`,
    `- ${zh ? '置信度' : 'Confidence'}: ${finding.confidence}`,
    `- ${zh ? '安全版本' : 'Safe version'}: ${version}`,
    `- ${zh ? '分层' : 'Layer'}: ${finding.layer ?? 'unknown'}${finding.module_id ? ` · ${finding.module_id}` : ''}`,
    `- ${zh ? '依据' : 'Evidence'}: ${finding.evidence.join('; ') || '-'}`,
    `- ${zh ? '来源' : 'Source'}: ${finding.source} · ${finding.checked_at}`,
  );
  if (card) {
    push(
      `- ${zh ? '信号' : 'Signals'}: CVE ${card.signals.cve_ids.join(', ') || '-'} · GHSA ${card.signals.ghsa_ids.join(', ') || '-'} · KEV ${card.signals.in_cisa_kev} · EPSS ${card.signals.epss_score ?? '-'}`,
      `- ${zh ? '暴露面' : 'Exposure'}: ${card.signals.public_exposure_sensitive ? (zh ? '公网敏感' : 'public-facing') : (zh ? '非公网敏感' : 'not public-facing')}`,
    );
  }
  push('', zh ? '## 架构影响（由 ArchRay 依赖图实测）' : '## Blast radius (measured by the ArchRay graph)');
  push(
    `- ${zh ? '直接相连' : 'Direct'}: ${impact.direct.map(nameOf).join(', ') || '-'}`,
    `- ${zh ? '上游调用方（契约变化会破坏）' : 'Upstream callers (break if the contract changes)'}: ${impact.upstream.map(nameOf).join(', ') || '-'}`,
    `- ${zh ? '必须保持的契约' : 'Contracts to preserve'}: ${impact.mustKeep.join('; ') || '-'}`,
    `- ${zh ? '涉及业务流' : 'Affected flows'}: ${flowNames.join(', ') || '-'}`,
  );
  push('', zh ? '## 升级路径' : '## Upgrade path');
  if (card) {
    for (const g of card.version_guidance) {
      push(`- ${g.branch}: ${g.affected_range} → ${g.minimal_safe_version}${g.branch_eol ? (zh ? `（EOL：${g.eol_note ?? '需跨分支'}）` : ` (EOL: ${g.eol_note ?? 'cross-branch'})`) : ''}`);
    }
    push('', zh ? '## 避坑点（情报卡 breaking_changes）' : '## Pitfalls (advisory breaking_changes)');
    push(...card.upgrade_playbook.breaking_changes.map((x) => `- ${x}`));
    push('', zh ? '## 临时缓解' : '## Temporary mitigation');
    push(card.upgrade_playbook.temporary_mitigation);
    push('', zh ? '## 升级后验证步骤' : '## Post-upgrade verification');
    push(...card.upgrade_playbook.verification_steps.map((x) => `- ${x}`));
    push('', zh ? '## 上游 Agent 模板（已渲染）' : '## Upstream agent template (rendered)');
    push(card.agent_prompt_template
      .replaceAll('{{installed_version}}', finding.component.version)
      .replaceAll('{{minimal_safe_version}}', version)
      .replaceAll('{{advisory_id}}', card.advisory_id));
  } else {
    push(zh ? '- 未匹配到本地情报卡；先核对上游公告与锁文件，再执行版本升级。' : '- No local advisory card matched; verify the upstream advisory and lockfile before upgrading.');
  }
  push(
    '',
    zh ? '## 防越界护栏（必须遵守）' : '## Guardrails (mandatory)',
    zh
      ? '- 只修改与本条命中直接相关的依赖与锁文件；不得顺手升级无关依赖或重构无关代码。'
      : '- Touch only the dependency and lockfile entries directly related to this finding; do not opportunistically upgrade unrelated dependencies or refactor unrelated code.',
    zh
      ? '- 先核对必须保持的契约与业务流；跨大版本必须先输出迁移、回滚与验证计划，等待用户授权后再实施。'
      : '- Verify the contracts and flows above first; for a major upgrade, produce a migration, rollback and verification plan and wait for user authorisation before changing code.',
    zh
      ? '- 不得自动执行 npm publish、docker push、git push，不得修改生产环境或 secrets。'
      : '- Do not run npm publish, docker push, git push, or modify production/secrets automatically.',
    '',
    zh ? '## 请求' : '## Request',
    zh
      ? `请先复核上述源码与图谱事实，说明目标、依据与未知；给出保持契约的最小升级、回滚与验证步骤。完成后报告实际命令与观察结果。`
      : 'Review the source and graph facts above, state the goal, evidence and unknowns, then propose the minimal contract-preserving upgrade, rollback and verification steps. Report the exact commands and observations afterwards.',
  );
  return lines.join('\n');
}
