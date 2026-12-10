import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  renderUpgradePrompt, sanitizeForHub, triageFinding, validateAdvisoryCard,
  type AdvisoryCard, type ScannedComponent, type SecurityFinding,
} from '../src/advisory';
import { indexGraph } from '../src/graph';
import { parseView } from '../src/view';
import type { ArchGraph } from '../src/schema';

const load = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const cards = load('./fixtures/sample-advisories.json') as AdvisoryCard[];
const fresh = load('../../examples/freshmart.graph.json') as ArchGraph;
const jwsCard = cards.find((c) => c.component.name === 'jws')!;

function component(over: Partial<ScannedComponent> = {}): ScannedComponent {
  return {
    ecosystem: 'npm',
    name: 'left-pad',
    version: '1.3.0',
    scope: 'production',
    direct: true,
    sourceFile: 'src/private/path.ts',
    moduleIds: [],
    layerCategories: [],
    attribution: 'direct',
    ...over,
  };
}

function graph(): ArchGraph {
  return {
    schemaVersion: '2.0',
    meta: { name: 'test', locales: ['en', 'zh-CN'], defaultLocale: 'en', generatedAt: '2026-01-01T00:00:00Z' },
    layers: [
      { id: 'client', name: 'Client', order: 0 },
      { id: 'gateway', name: 'Gateway', order: 1 },
      { id: 'service', name: 'Service', order: 2 },
      { id: 'data', name: 'Data', order: 3 },
    ],
    nodes: [
      { id: 'web', name: 'Web', kind: 'service', layer: 'client', sourcePaths: ['web'] },
      { id: 'auth', name: 'Auth', kind: 'service', layer: 'gateway', parent: 'web', sourcePaths: ['web/auth'] },
      { id: 'db', name: 'DB', kind: 'database', layer: 'data', parent: 'web', sourcePaths: ['web/db'] },
    ],
    edges: [
      { id: 'e1', source: 'web', target: 'auth', label: 'routes' },
      { id: 'e2', source: 'auth', target: 'db', protocol: 'sql', label: 'uses' },
    ],
    flows: [{ id: 'login', name: 'Login', steps: [{ from: 'auth', to: 'db', action: 'call' }] }],
  };
}

describe('advisory cards', () => {
  it('validates all sample fixture cards', () => {
    expect(cards.length).toBeGreaterThanOrEqual(2);
    for (const card of cards) {
      const result = validateAdvisoryCard(card);
      expect(result.errors, card.advisory_id).toEqual([]);
      expect(result.ok).toBe(true);
    }
  });

  it('rejects a malformed card without throwing', () => {
    const bad: any = structuredClone(jwsCard);
    bad.advisory_id = 'ARC-26-1';
    bad.sources[0].url = 'http://insecure.example';
    bad.version_guidance[0].minimal_safe_version = '^3.2.3';
    bad.agent_prompt_template = 'do the upgrade';
    const result = validateAdvisoryCard(bad);
    expect(result.ok).toBe(false);
    expect(result.errors.some((e) => /advisory_id/.test(e.path))).toBe(true);
    expect(result.errors.some((e) => /sources/.test(e.path))).toBe(true);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('rejects non-exact safe versions even when schema passes', () => {
    const bad: any = structuredClone(jwsCard);
    bad.version_guidance[0].minimal_safe_version = '<3.2.3';
    const result = validateAdvisoryCard(bad);
    expect(result.ok).toBe(false);
    expect(result.errors.some((e) => /exact version/.test(e.message))).toBe(true);
  });

  it('rejects placeholder text and non-exact safe versions', () => {
    const bad: any = structuredClone(jwsCard);
    bad.upgrade_playbook.temporary_mitigation = 'TODO: write mitigation later';
    bad.version_guidance[0].minimal_safe_version = '3.2.3 or later';
    const result = validateAdvisoryCard(bad);
    expect(result.ok).toBe(false);
    expect(result.errors.some((e) => /placeholder/.test(e.message))).toBe(true);
    expect(result.errors.some((e) => /exact version/.test(e.message))).toBe(true);
  });
});

describe('privacy sanitisation', () => {
  const g = graph();
  const list: ScannedComponent[] = [
    component({ name: 'left-pad', moduleIds: ['auth'], layerCategories: ['gateway'] }),
    component({ name: '@private/secret-sdk', sourceFile: 'packages/private/index.ts' }),
    component({ name: 'file:../local-package' }),
    component({ name: 'git+https://github.com/private/repo.git' }),
    component({ name: '@nestjs/common', moduleIds: ['web'], layerCategories: ['client'] }),
  ];

  it('strict mode emits only ecosystem/name/version and drops private packages', () => {
    const out = sanitizeForHub(list, g, 'strict');
    expect(out).toHaveLength(2);
    for (const item of out) expect(Object.keys(item).sort()).toEqual(['ecosystem', 'name', 'version']);
    const text = JSON.stringify(out);
    expect(text).not.toContain('private');
    expect(text).not.toContain('packages/');
    expect(text).not.toContain('src/');
    expect(text).not.toContain('auth');
  });

  it('standard mode adds only sanitised exposure labels', () => {
    const out = sanitizeForHub(list, g, 'standard') as any[];
    const left = out.find((x) => x.name === 'left-pad')!;
    expect(left).toMatchObject({ scope: 'production', layer_category: 'gateway', exposed: true, in_core_flow: true });
    expect(Object.keys(left).sort()).toEqual(['ecosystem', 'exposed', 'in_core_flow', 'layer_category', 'name', 'scope', 'version']);
    expect(JSON.stringify(out)).not.toMatch(/packages\/|src\/private|moduleIds/);
  });
});

describe('triage', () => {
  it('marks a production auth bypass on a service path as a P0 candidate', () => {
    const r = triageFinding({ severity: 'high', scope: 'production', layer: 'service', exploitClass: ['auth_bypass'], confidence: 'confirmed' });
    expect(r.urgency).toBe('P0_URGENT');
    expect(r.candidate).toBe(true);
  });

  it('NEVER marks needs_review as P0, even with KEV', () => {
    const r = triageFinding({ severity: 'critical', scope: 'production', layer: 'service', inCisaKev: true, confidence: 'needs_review' });
    expect(r.urgency).not.toBe('P0_URGENT');
  });

  it('downgrades dev-only and platform findings to P2', () => {
    expect(triageFinding({ severity: 'critical', scope: 'development', layer: 'service', exploitClass: ['rce'] }).urgency).toBe('P2_LOW');
    expect(triageFinding({ severity: 'critical', scope: 'production', layer: 'platform', exploitClass: ['rce'] }).urgency).toBe('P2_LOW');
  });

  it('keeps production high severity findings at P1 and unpinned middleware at P1', () => {
    expect(triageFinding({ severity: 'high', scope: 'production', layer: 'data' }).urgency).toBe('P1_IMPORTANT');
    expect(triageFinding({ severity: 'medium', scope: 'production', layer: 'gateway', unpinnedTag: true }).urgency).toBe('P1_IMPORTANT');
  });

  it('does not promote an unattributed medium finding', () => {
    expect(triageFinding({ severity: 'medium', scope: 'production', layer: 'unknown', attribution: 'unattributed' }).urgency).toBe('P2_LOW');
  });
});

describe('upgrade prompt', () => {
  it('renders real impactOf data and guardrails', () => {
    const g = graph();
    const finding: SecurityFinding = {
      vuln_id: 'GHSA-869p-cjfg-cm3x',
      aliases: ['CVE-2025-65945'],
      component: { ecosystem: 'npm', name: 'jws', version: '3.2.2' },
      urgency: 'P0_URGENT',
      candidate: true,
      confidence: 'confirmed',
      module_id: 'auth',
      layer: 'gateway',
      advisory: jwsCard,
      minimal_safe_version: '3.2.3',
      evidence: ['npm:jws@3.2.2'],
      source: 'local',
      checked_at: '2026-12-09T00:00:00Z',
    };
    const text = renderUpgradePrompt(finding, indexGraph(g), 'zh-CN');
    expect(text).toContain('30 秒决策卡');
    expect(text).toContain('架构影响');
    expect(text).toContain('直接相连');
    expect(text).toContain('3.2.3');
    expect(text).toContain('防越界护栏');
    expect(text).toContain('不得自动执行 npm publish');
    expect(text).toContain('Web');
    expect(text).toContain('DB');
    expect(text).toContain('Login');
  });

  it('handles a finding without a card without throwing', () => {
    const finding: SecurityFinding = {
      vuln_id: 'GHSA-test',
      aliases: [],
      component: { ecosystem: 'npm', name: 'unknown-pkg', version: '1.0.0' },
      urgency: 'P2_LOW',
      confidence: 'needs_review',
      evidence: [],
      source: 'osv',
      checked_at: '2026-12-09T00:00:00Z',
    };
    expect(renderUpgradePrompt(finding, null, 'en')).toContain('No local advisory card matched');
  });
});

describe('view select', () => {
  it('keeps a valid select and opens no stale warning', () => {
    const { view, warnings } = parseView({ viewVersion: '1', select: 'auth' }, graph());
    expect(view.select).toBe('auth');
    expect(warnings).not.toContain('stale:select');
  });

  it('drops an unknown select with stale:select', () => {
    const { view, warnings } = parseView({ viewVersion: '1', select: 'missing' }, graph());
    expect(view.select).toBeUndefined();
    expect(warnings).toContain('stale:select');
  });
});
