/**
 * Deterministic legacy-debt baseline freeze (`--save-baseline` & `--baseline`).
 *
 * Freezes existing findings by `rule_id + normalizedPath + fingerprint` (independent of
 * line number shifts) so teams adopting `archray check` in CI only fail on newly
 * introduced P0/P1 findings.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { AiSecurityFinding } from '../../../core/src/ai-security';
import type { SecurityFinding } from '../../../core/src/advisory';

export const DEFAULT_BASELINE_REL = '.archray/baseline.json';

export interface BaselineEntry {
  kind: 'ai' | 'dep';
  rule_id: string;
  path: string;
  fingerprint: string;
  severity: string;
  added_at: string;
}

export interface BaselineFile {
  schema_version: '1';
  created_at: string;
  entries: BaselineEntry[];
}

export interface BaselinePartition {
  activeAi: AiSecurityFinding[];
  suppressedAi: AiSecurityFinding[];
  activeDeps: SecurityFinding[];
  suppressedDeps: SecurityFinding[];
}

export function normalizeBaselinePath(rawPath: string): string {
  return String(rawPath ?? '')
    .replaceAll('\\', '/')
    .replace(/^\.\//, '');
}

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function normalizeToken(value: string): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

export function fingerprintAiFinding(finding: AiSecurityFinding): string {
  const path = normalizeBaselinePath(finding.file);
  const token = normalizeToken(finding.evidence?.matched || finding.message);
  return sha256(`ai|${finding.rule_id}|${path}|${token}`);
}

export function fingerprintDepFinding(finding: SecurityFinding): string {
  const rule = finding.advisory?.advisory_id ?? finding.vuln_id;
  const eco = finding.component.ecosystem.toLowerCase();
  const name = finding.component.name.toLowerCase();
  const version = finding.component.version;
  return sha256(`dep|${rule}|${eco}|${name}|${version}`);
}

export function buildBaseline(
  aiFindings: AiSecurityFinding[],
  depFindings: SecurityFinding[],
  now: Date = new Date(),
): BaselineFile {
  const addedAt = now.toISOString();
  const seen = new Set<string>();
  const entries: BaselineEntry[] = [];

  for (const f of aiFindings) {
    if (f.severity === 'info') continue;
    const path = normalizeBaselinePath(f.file);
    const fingerprint = fingerprintAiFinding(f);
    const key = `ai|${f.rule_id}|${path}|${fingerprint}`;
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({
      kind: 'ai',
      rule_id: f.rule_id,
      path,
      fingerprint,
      severity: f.severity,
      added_at: addedAt,
    });
  }

  for (const d of depFindings) {
    const rule = d.advisory?.advisory_id ?? d.vuln_id;
    const path = `${d.component.ecosystem}:${d.component.name}@${d.component.version}`;
    const fingerprint = fingerprintDepFinding(d);
    const key = `dep|${rule}|${path}|${fingerprint}`;
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({
      kind: 'dep',
      rule_id: rule,
      path,
      fingerprint,
      severity: d.urgency,
      added_at: addedAt,
    });
  }

  entries.sort((a, b) =>
    a.kind.localeCompare(b.kind)
    || a.rule_id.localeCompare(b.rule_id)
    || a.path.localeCompare(b.path)
    || a.fingerprint.localeCompare(b.fingerprint));

  return {
    schema_version: '1',
    created_at: addedAt,
    entries,
  };
}

export function saveBaseline(filePath: string, baseline: BaselineFile): void {
  mkdirSync(dirname(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmp, JSON.stringify(baseline, null, 2) + '\n', 'utf8');
  renameSync(tmp, filePath);
}

export function loadBaseline(filePath: string): BaselineFile {
  if (!existsSync(filePath)) {
    throw new Error(`Baseline file not found: ${filePath}. Run with --save-baseline to generate it first.`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(filePath, 'utf8'));
  } catch (e: any) {
    throw new Error(`Invalid baseline JSON (${filePath}): ${e?.message ?? e}`);
  }
  const doc = parsed as Partial<BaselineFile>;
  if (!doc || doc.schema_version !== '1' || !Array.isArray(doc.entries)) {
    throw new Error(`Invalid baseline schema in ${filePath}: expected schema_version "1" and entries array.`);
  }
  return doc as BaselineFile;
}

export function applyBaseline(
  aiFindings: AiSecurityFinding[],
  depFindings: SecurityFinding[],
  baseline: BaselineFile,
): BaselinePartition {
  const aiSet = new Set<string>();
  const depSet = new Set<string>();
  for (const e of baseline.entries) {
    if (e.kind === 'ai') aiSet.add(`${e.rule_id}|${normalizeBaselinePath(e.path)}|${e.fingerprint}`);
    else if (e.kind === 'dep') depSet.add(`${e.rule_id}|${e.fingerprint}`);
  }

  const activeAi: AiSecurityFinding[] = [];
  const suppressedAi: AiSecurityFinding[] = [];
  for (const f of aiFindings) {
    if (f.severity === 'info') {
      activeAi.push(f);
      continue;
    }
    const key = `${f.rule_id}|${normalizeBaselinePath(f.file)}|${fingerprintAiFinding(f)}`;
    if (aiSet.has(key)) suppressedAi.push(f);
    else activeAi.push(f);
  }

  const activeDeps: SecurityFinding[] = [];
  const suppressedDeps: SecurityFinding[] = [];
  for (const d of depFindings) {
    const rule = d.advisory?.advisory_id ?? d.vuln_id;
    const key = `${rule}|${fingerprintDepFinding(d)}`;
    if (depSet.has(key)) suppressedDeps.push(d);
    else activeDeps.push(d);
  }

  return { activeAi, suppressedAi, activeDeps, suppressedDeps };
}
