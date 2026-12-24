/** Architecture-aware audit orchestration: scan -> map -> OSV -> triage -> report. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  impactOf, indexGraph,
} from '../../../core/src/graph';
import {
  sanitizeForHub, triageFinding, validateAdvisoryCard,
  type AdvisoryCard, type SecurityFinding, type ScanScope, type Attribution,
} from '../../../core/src/advisory';
import { graphLayerCategory } from '../../../core/src/layers';
import type { ArchGraph } from '../../../core/src/schema';
import { scanDependencies } from './lockfiles';
import { scanMiddleware } from './middleware';
import { loadProjectGraph, mapScan } from './mapper';
import { affectedRange, exploitClasses, isAuthBypass, isRce, queryOsv, severityOf } from './osv';
import type { AuditCounts, AuditOptions, AuditReport, ScanResult } from './types';

export interface AuditRun {
  report: AuditReport;
  scan: ScanResult;
  graph: ArchGraph;
  graphSource: 'existing' | 'skeleton';
  cards: AdvisoryCard[];
}

export function loadAdvisoryCards(path: string): { cards: AdvisoryCard[]; warnings: string[] } {
  const warnings: string[] = [];
  if (!existsSync(path)) return { cards: [], warnings: [`情报卡文件不存在：${path}`] };
  let raw: unknown;
  try { raw = JSON.parse(readFileSync(path, 'utf8')); } catch (e: any) { return { cards: [], warnings: [`情报卡 JSON 无效：${e.message}`] }; }
  const list = Array.isArray(raw) ? raw : (raw as any)?.cards;
  if (!Array.isArray(list)) return { cards: [], warnings: ['情报卡文件应为数组或 { cards: [] }'] };
  const cards: AdvisoryCard[] = [];
  for (const item of list) {
    const checked = validateAdvisoryCard(item);
    if (checked.ok) cards.push(item as AdvisoryCard);
    else warnings.push(`跳过无效情报卡 ${(item as any)?.advisory_id ?? '?'}：${checked.errors[0]?.message ?? 'invalid'}`);
  }
  return { cards, warnings };
}

export function matchAdvisory(card: AdvisoryCard, ecosystem: string, name: string, ids: string[]): boolean {
  if (card.component.ecosystem !== ecosystem) return false;
  if (card.component.name.toLowerCase() !== name.toLowerCase()) return false;
  const signals = new Set([...card.signals.cve_ids, ...card.signals.ghsa_ids].map((x) => x.toUpperCase()));
  return ids.some((id) => signals.has(id.toUpperCase()));
}


function versionParts(v: string): (string | number)[] {
  const [main = '', pre = ''] = v.split('-', 2);
  const parts: (string | number)[] = [];
  for (const x of main.replace(/^v/, '').split('.')) parts.push(/^\d+$/.test(x) ? Number(x) : x);
  if (pre) for (const x of pre.split('.')) parts.push(/^\d+$/.test(x) ? Number(x) : x);
  return parts;
}
export function compareVersions(a: string, b: string): number {
  const aa = versionParts(a), bb = versionParts(b);
  for (let i = 0; i < Math.max(aa.length, bb.length); i++) {
    const x = aa[i], y = bb[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (typeof x === 'number' && typeof y === 'number') { if (x !== y) return x - y; }
    else {
      const xs = String(x), ys = String(y);
      if (xs !== ys) return xs < ys ? -1 : 1;
    }
  }
  return 0;
}
/** Compact semver range check for advisory-card strings like `>=15.6.0-canary.0 <15.6.0-canary.61`. */
export function satisfiesRange(version: string, range: string): boolean {
  const cleaned = range.trim();
  if (!cleaned) return true;
  const alternatives = cleaned.split(/\s*\|\|\s*/);
  return alternatives.some((alt) => {
    const tokens = alt.match(/(?:>=|<=|>|<|==|=)?\s*[0-9][0-9A-Za-z.+~-]*/g) ?? [];
    return tokens.every((token) => {
      const m = /^(>=|<=|>|<|==|=)?\s*(.+)$/.exec(token.trim());
      if (!m) return true;
      const op = m[1] ?? '=';
      const target = m[2]!;
      const cmp = compareVersions(version, target);
      if (op === '>=') return cmp >= 0;
      if (op === '<=') return cmp <= 0;
      if (op === '>') return cmp > 0;
      if (op === '<') return cmp < 0;
      return cmp === 0;
    });
  });
}

function safeVersion(card: AdvisoryCard | undefined, installed: string): string | undefined {
  if (!card) return undefined;
  const branchOf = (g: { branch: string }) => g.branch.replace(/\.x$/i, '.');
  const hit = card.version_guidance.find((g) => satisfiesRange(installed, g.affected_range) || installed.startsWith(branchOf(g)));
  const nonEol = hit && !hit.branch_eol ? hit : card.version_guidance.find((g) => !g.branch_eol);
  return (nonEol ?? hit ?? card.version_guidance[0])?.minimal_safe_version;
}

function remoteMatchToCard(match: any): AdvisoryCard {
  const component = match?.component ?? {};
  const playbook = match?.upgrade_playbook ?? {
    breaking_changes: ['请以中台公开版本指引和官方 release notes 为准，升级前先做兼容性验证。'],
    related_packages_to_check: [String(component.name ?? 'dependency')],
    temporary_mitigation: '升级前固定当前锁文件并准备回滚路径；在隔离环境验证启动、测试和关键接口。',
    verification_steps: ['确认锁文件与运行进程中的实际版本一致', '运行项目测试、构建和启动冒烟检查'],
  };
  const prompt = match?.agent_prompt_template
    ?? `目标：把 ${String(component.name ?? '依赖')} 从 {{installed_version}} 升级到最小安全版本 {{minimal_safe_version}}（情报卡 {{advisory_id}}）。先定位锁文件与使用点，验证版本一致后再合并；不得执行 npm publish、git push 或直接操作生产环境，跨大版本需先输出迁移与回滚方案等待确认。`;
  const guidance = {
    branch: String(match?.branch ?? 'unknown'),
    affected_range: String(match?.affected_range ?? '<0.0.0'),
    minimal_safe_version: String(match?.minimal_safe_version ?? component.version ?? '0.0.0'),
    upgrade_type: 'patch' as const,
    breaking_change_risk: 'medium' as const,
    branch_eol: Boolean(match?.branch_eol),
    ...(match?.eol_note ? { eol_note: String(match.eol_note) } : {}),
  };
  const reasons = Array.isArray(match?.priority_reasons) && match.priority_reasons.length
    ? match.priority_reasons.join('；')
    : '中台按脱敏依赖组件与公开暴露面评估。';
  return {
    advisory_id: String(match?.advisory_id),
    component: {
      ecosystem: component.ecosystem ?? 'npm',
      name: String(component.name ?? 'unknown'),
      tech_id: String(match?.tech_id ?? component.tech_id ?? 'unknown'),
      category: match?.category ?? 'unknown',
    },
    urgency: match?.urgency ?? 'P2_LOW',
    urgency_rationale: reasons.length >= 20 ? reasons : `${reasons}；建议结合本地架构影响复核。`,
    signals: {
      cve_ids: Array.isArray(match?.cve_ids) ? match.cve_ids : [],
      ghsa_ids: Array.isArray(match?.ghsa_ids) ? match.ghsa_ids : [],
      in_cisa_kev: Boolean(match?.in_cisa_kev),
      epss_score: typeof match?.epss_score === 'number' ? match.epss_score : null,
      public_exposure_sensitive: true,
    },
    version_guidance: [guidance],
    upgrade_playbook: playbook,
    agent_prompt_template: prompt,
    public_summary: match?.public_summary ?? { 'zh-CN': '中台匹配到该依赖的升级情报。', en: 'The hub matched an upgrade advisory for this dependency.' },
    sources: Array.isArray(match?.sources) ? match.sources : [],
    verified_at: new Date().toISOString(),
    review_status: 'verified',
  } as AdvisoryCard;
}

async function fetchHubCards(
  hubUrl: string,
  graph: ArchGraph,
  scan: ScanResult,
  privacy: 'standard' | 'strict',
  apiKey?: string,
): Promise<{ cards: AdvisoryCard[]; matches: number; warnings: string[] }> {
  const components = sanitizeForHub(scan.components, graph, privacy);
  try {
    const res = await fetch(`${hubUrl.replace(/\/$/, '')}/v1/audit/match`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({ privacy_mode: privacy, components }),
    });
    if (!res.ok) return { cards: [], matches: 0, warnings: [`中台匹配失败：HTTP ${res.status}`] };
    const body = await res.json() as any;
    const raw = Array.isArray(body) ? body : body?.matches ?? body?.cards ?? [];
    const cards: AdvisoryCard[] = [];
    const warnings: string[] = [];
    const seen = new Set<string>();
    for (const item of raw) {
      if (!item || !item.advisory_id) continue;
      const key = `${item.advisory_id}|${item.component?.ecosystem}:${item.component?.name}@${item.component?.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const card = remoteMatchToCard(item);
      const checked = validateAdvisoryCard(card);
      if (checked.ok) cards.push(card);
      else warnings.push(`中台返回无效情报卡：${checked.errors[0]?.message ?? 'invalid'}`);
    }
    return { cards, matches: raw.length, warnings };
  } catch (e: any) {
    return { cards: [], matches: 0, warnings: [`中台不可用，继续使用本地/OSV：${e.message}`] };
  }
}

function countsOf(findings: SecurityFinding[]): AuditCounts {
  const counts: AuditCounts = { P0_URGENT: 0, P1_IMPORTANT: 0, P2_LOW: 0, total: findings.length };
  for (const f of findings) {
    if (f.urgency === 'P0_URGENT') counts.P0_URGENT += 1;
    else if (f.urgency === 'P1_IMPORTANT') counts.P1_IMPORTANT += 1;
    else counts.P2_LOW += 1;
  }
  return counts;
}

/** Run the complete local audit. Network is only used for OSV (unless offline) and an optional hub. */
export async function auditProject(projectPath: string, options: AuditOptions = {}): Promise<AuditRun> {
  const root = resolve(projectPath);
  const scan = scanDependencies(root, options);
  scan.middleware = scanMiddleware(root);
  const loaded = loadProjectGraph(root, scan, { graphPath: options.graphPath, cacheDir: options.cacheDir });
  const mapped = mapScan(loaded.graph, scan, root);
  const warnings = [...mapped.warnings];
  const cards: AdvisoryCard[] = [];
  if (options.advisories) {
    const local = loadAdvisoryCards(resolve(options.advisories));
    cards.push(...local.cards);
    warnings.push(...local.warnings);
  }
  if (Array.isArray(options.extraCards) && options.extraCards.length) {
    const seenCardIds = new Set(cards.map((c) => c.advisory_id));
    for (const c of options.extraCards) {
      if (!seenCardIds.has(c.advisory_id)) {
        seenCardIds.add(c.advisory_id);
        cards.push(c);
      }
    }
  }
  if (options.hubUrl) {
    const hub = await fetchHubCards(options.hubUrl, loaded.graph, mapped, options.privacy ?? 'standard', options.apiKey);
    cards.push(...hub.cards);
    warnings.push(...hub.warnings);
  }
  const includeDev = Boolean(options.includeDev);
  const queryList = mapped.components.filter((c) => includeDev || c.scope === 'production' || c.scope === 'unknown');
  const osv = await queryOsv(queryList, { offline: options.offline, cacheDir: options.cacheDir, includeDev });
  warnings.push(...osv.warnings);
  const idx = indexGraph(loaded.graph);
  const findings: SecurityFinding[] = [];
  const seen = new Set<string>();
  const checkedAt = new Date().toISOString();
  for (const entry of osv.entries) {
    if (!includeDev && entry.component.scope !== 'production' && entry.component.scope !== 'unknown') continue;
    for (const id of entry.ids) {
      const vuln = osv.details.get(id);
      if (!vuln) continue;
      const aliases = vuln.aliases ?? [];
      const ids = [id, ...aliases];
      const card = cards.find((c) => matchAdvisory(c, entry.component.ecosystem, entry.component.name, ids));
      const moduleId = entry.component.moduleIds[0];
      const layer = entry.component.layerCategories[0]
        ?? (moduleId ? graphLayerCategory(loaded.graph, idx.byId.get(moduleId)?.layer) : undefined);
      const classes = exploitClasses(vuln);
      const impact = moduleId ? impactOf(idx, moduleId) : undefined;
      const inFlow = Boolean(impact?.flows.length);
      const triage = triageFinding({
        severity: severityOf(vuln),
        confidence: entry.component.version === 'unknown' ? 'needs_review' : 'confirmed',
        scope: entry.component.scope as ScanScope,
        layer,
        exploitClass: classes,
        inCoreFlow: inFlow,
        flows: impact?.flows,
        attribution: entry.component.attribution as Attribution,
      });
      const key = `${id}|${entry.component.ecosystem}:${entry.component.name}@${entry.component.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const range = affectedRange(vuln, entry.component.name);
      findings.push({
        vuln_id: id,
        aliases,
        component: { ecosystem: entry.component.ecosystem, name: entry.component.name, version: entry.component.version },
        urgency: triage.urgency,
        candidate: triage.candidate,
        confidence: triage.confidence,
        ...(moduleId ? { module_id: moduleId } : {}),
        ...(layer ? { layer } : {}),
        ...(impact ? { impact } : {}),
        ...(card ? { advisory: card } : {}),
        ...(safeVersion(card, entry.component.version) ? { minimal_safe_version: safeVersion(card, entry.component.version) } : {}),
        ...(vuln.summary ? { summary: vuln.summary } : {}),
        severity: severityOf(vuln),
        scope: entry.component.scope,
        evidence: [
          `${entry.component.ecosystem}:${entry.component.name}@${entry.component.version}`,
          `affected: ${range}`,
          `attribution: ${entry.component.attribution}${entry.component.via?.length ? ` via ${entry.component.via.slice(0, 5).join(', ')}` : ''}`,
        ],
        source: 'osv',
        checked_at: checkedAt,
      });
    }
  }


  // Offline / no-OSV fallback: local advisory cards are enough to produce a
  // finding when the installed version falls inside a guidance range.
  for (const c of mapped.components) {
    if (!includeDev && c.scope !== 'production' && c.scope !== 'unknown') continue;
    for (const card of cards) {
      if (card.component.ecosystem !== c.ecosystem || card.component.name.toLowerCase() !== c.name.toLowerCase()) continue;
      const guidance = card.version_guidance.find((g) => satisfiesRange(c.version, g.affected_range));
      if (!guidance) continue;
      const vulnId = card.signals.ghsa_ids[0] ?? card.signals.cve_ids[0] ?? card.advisory_id;
      const key = `${vulnId}|${c.ecosystem}:${c.name}@${c.version}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const moduleId = c.moduleIds[0];
      const layer = c.layerCategories[0] ?? (moduleId ? graphLayerCategory(loaded.graph, idx.byId.get(moduleId)?.layer) : undefined);
      const impact = moduleId ? impactOf(idx, moduleId) : undefined;
      const severity = card.urgency === 'P0_URGENT' ? 'critical' : card.urgency === 'P1_IMPORTANT' ? 'high' : 'medium';
      const triage = triageFinding({
        severity,
        confidence: 'confirmed',
        scope: c.scope as ScanScope,
        layer,
        exploitClass: card.urgency === 'P0_URGENT' ? ['auth_bypass'] : [],
        inCoreFlow: Boolean(impact?.flows.length),
        attribution: c.attribution as Attribution,
      });
      findings.push({
        vuln_id: vulnId,
        aliases: [...card.signals.cve_ids, ...card.signals.ghsa_ids],
        component: { ecosystem: c.ecosystem, name: c.name, version: c.version },
        urgency: triage.urgency,
        candidate: triage.candidate,
        confidence: 'confirmed',
        ...(moduleId ? { module_id: moduleId } : {}),
        ...(layer ? { layer } : {}),
        ...(impact ? { impact } : {}),
        advisory: card,
        minimal_safe_version: guidance.minimal_safe_version,
        summary: card.public_summary['zh-CN'],
        severity,
        scope: c.scope,
        evidence: [`${c.ecosystem}:${c.name}@${c.version}`, `advisory: ${card.advisory_id}`, `affected: ${guidance.affected_range}`, `attribution: ${c.attribution}`],
        source: 'local',
        checked_at: checkedAt,
      });
    }
  }

  // Middleware hygiene: unpinned images are P1 when on a production/core layer.
  for (const m of mapped.middleware) {
    if (!m.unpinned_tag) continue;
    const layer = m.layer ?? 'platform';
    const triage = triageFinding({
      severity: 'medium', confidence: 'confirmed', scope: 'production', layer,
      unpinnedTag: true, middleware: true, attribution: 'middleware',
    });
    const id = `HYGIENE-${m.tech_id ?? m.name}`;
    const key = `${id}|Docker:${m.name}@${m.version ?? 'latest'}|${m.sourceFile}`;
    if (seen.has(key)) continue;
    seen.add(key);
    findings.push({
      vuln_id: id,
      aliases: [],
      component: { ecosystem: 'Docker', name: m.name, version: m.version ?? 'latest' },
      urgency: triage.urgency,
      candidate: false,
      confidence: 'confirmed',
      ...(m.layer ? { layer: m.layer } : {}),
      severity: 'medium',
      scope: 'production',
      evidence: [`image: ${m.image}`, `pinned: false`, `source: ${m.sourceFile}`],
      source: 'middleware',
      checked_at: checkedAt,
    } as SecurityFinding);
  }

  findings.sort((a, b) => {
    const rank: Record<string, number> = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
    return (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9) || a.component.name.localeCompare(b.component.name);
  });
  const report: AuditReport = {
    security_baseline: {
      packages_scanned: mapped.components.length,
      osv_entries: osv.entries.reduce((n, e) => n + e.ids.length, 0),
      unique_advisories: osv.details.size,
      cache: osv.cacheState,
      network: !options.offline,
    },
    counts: countsOf(findings),
    findings,
    middleware_hygiene: mapped.middleware,
    privacy_mode: options.privacy ?? 'standard',
    checked_at: checkedAt,
    graph_source: loaded.source,
    warnings: [...new Set(warnings)],
  };
  return { report, scan: { ...mapped, middleware: mapped.middleware }, graph: loaded.graph, graphSource: loaded.source, cards };
}
