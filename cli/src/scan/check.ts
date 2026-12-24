/**
 * Unified CI Security Gate runner (`archray check` / `archray vet`).
 * 100% local source & lockfile parsing — zero source code upload, zero LLM API key required.
 */
import { relative, resolve } from 'node:path';
import {
  computeSecurityScore,
  type AiSecurityFinding,
  type AiSecurityScore,
  type CapabilityIngredients,
} from '../../../core/src/ai-security';
import type { SecurityFinding } from '../../../core/src/advisory';
import { auditProject } from './audit';
import { scanAiSecurity } from './ai-security';
import { applyBaseline, buildBaseline, loadBaseline, saveBaseline } from './baseline';
import { resolveIntelSession, type IntelSession } from './license';
import type { AuditReport } from './types';

export type FailOnLevel = 'p0' | 'p1' | 'p2' | 'none';

export interface CheckOptions {
  failOn?: FailOnLevel;
  minScore?: number;
  offline?: boolean;
  onlyAi?: boolean;
  includeDev?: boolean;
  includeTests?: boolean;
  privacy?: 'standard' | 'strict';
  advisories?: string;
  hubUrl?: string;
  apiKey?: string;
  cacheDir?: string;
  baselinePath?: string;
  saveBaselinePath?: string;
  maxFiles?: number;
  fetchImpl?: typeof fetch;
}

export interface CheckGateResult {
  passed: boolean;
  exit_code: 0 | 1;
  fail_on: FailOnLevel;
  min_score: number | null;
  reasons: string[];
}

export interface CheckBaselineSummary {
  enabled: boolean;
  path?: string;
  saved?: boolean;
  saved_entries?: number;
  exempted_count: number;
  exempted_p0: number;
  exempted_p1: number;
  exempted_p2: number;
  new_p0: number;
  new_p1: number;
  new_p2: number;
}

export interface CheckResult {
  project: string;
  repo_digest: string;
  checked_at: string;
  duration_ms: number;
  files_scanned: number;
  jail_skipped_symlinks: number;
  license: {
    tier: IntelSession['tier'];
    plan: string;
    mode: IntelSession['mode'];
    grace_hours: number;
    grace_remaining_hours?: number;
    snapshot_version?: string;
    snapshot_sha256?: string;
  };
  baseline?: CheckBaselineSummary;
  security_score: AiSecurityScore;
  counts: {
    p0: number;
    p1: number;
    p2: number;
    info: number;
    total: number;
    ai_findings: number;
    dependency_findings: number;
  };
  gate: CheckGateResult;
  ai_findings: AiSecurityFinding[];
  dependency_findings: SecurityFinding[];
  dependency_report?: AuditReport;
  capability_ingredients: CapabilityIngredients;
  warnings: string[];
}

export async function runCheck(projectPath: string, options: CheckOptions = {}): Promise<CheckResult> {
  const started = Date.now();
  const root = resolve(projectPath);
  const failOn: FailOnLevel = options.failOn ?? 'p0';
  const minScore = typeof options.minScore === 'number' && Number.isFinite(options.minScore)
    ? Math.max(0, Math.min(100, options.minScore))
    : null;

  const session = await resolveIntelSession({
    ...(options.apiKey !== undefined ? { apiKey: options.apiKey } : {}),
    ...(options.hubUrl !== undefined ? { hubUrl: options.hubUrl } : {}),
    ...(options.offline !== undefined ? { offline: options.offline } : {}),
    ...(options.cacheDir !== undefined ? { cacheDir: options.cacheDir } : {}),
    ...(options.fetchImpl !== undefined ? { fetchImpl: options.fetchImpl } : {}),
  });

  const ai = scanAiSecurity(root, {
    intel: session.intel,
    ...(options.maxFiles ? { maxFiles: options.maxFiles } : {}),
    ...(options.includeTests !== undefined ? { includeTests: options.includeTests } : {}),
  });

  let depFindings: SecurityFinding[] = [];
  let depReport: AuditReport | undefined;
  const warnings = [...session.warnings, ...ai.warnings];

  if (!options.onlyAi) {
    const auditRun = await auditProject(root, {
      offline: Boolean(options.offline),
      includeDev: Boolean(options.includeDev),
      privacy: options.privacy ?? 'standard',
      ...(options.advisories ? { advisories: options.advisories } : {}),
      ...(session.advisories.length ? { extraCards: session.advisories } : {}),
      ...(options.cacheDir ? { cacheDir: options.cacheDir } : {}),
      // Pass verified hub URL/key only if user explicitly enabled hub or has an active Pro key and is online
      ...(!options.offline && options.hubUrl ? { hubUrl: options.hubUrl } : {}),
      ...(!options.offline && options.apiKey ? { apiKey: options.apiKey } : {}),
    });
    depReport = auditRun.report;
    depFindings = auditRun.report.findings;
    warnings.push(...auditRun.report.warnings);
  }

  let activeAi = ai.findings;
  let activeDeps = depFindings;
  let baselineSummary: CheckBaselineSummary | undefined;

  if (options.saveBaselinePath) {
    const savePath = resolve(root, options.saveBaselinePath);
    const built = buildBaseline(ai.findings, depFindings);
    saveBaseline(savePath, built);
    baselineSummary = {
      enabled: false,
      path: relative(root, savePath).replaceAll('\\', '/') || savePath,
      saved: true,
      saved_entries: built.entries.length,
      exempted_count: 0,
      exempted_p0: 0,
      exempted_p1: 0,
      exempted_p2: 0,
      new_p0: ai.counts.p0 + (depReport?.counts.P0_URGENT ?? 0),
      new_p1: ai.counts.p1 + (depReport?.counts.P1_IMPORTANT ?? 0),
      new_p2: ai.counts.p2 + (depReport?.counts.P2_LOW ?? 0),
    };
  }

  if (options.baselinePath) {
    const basePath = resolve(root, options.baselinePath);
    const baseline = loadBaseline(basePath);
    const partitioned = applyBaseline(ai.findings, depFindings, baseline);
    activeAi = partitioned.activeAi;
    activeDeps = partitioned.activeDeps;
    const exemptedP0 = partitioned.suppressedAi.filter((f) => f.severity === 'P0').length
      + partitioned.suppressedDeps.filter((d) => d.urgency === 'P0_URGENT').length;
    const exemptedP1 = partitioned.suppressedAi.filter((f) => f.severity === 'P1').length
      + partitioned.suppressedDeps.filter((d) => d.urgency === 'P1_IMPORTANT').length;
    const exemptedP2 = partitioned.suppressedAi.filter((f) => f.severity === 'P2').length
      + partitioned.suppressedDeps.filter((d) => d.urgency === 'P2_LOW').length;
    baselineSummary = {
      ...(baselineSummary ?? {}),
      enabled: true,
      path: relative(root, basePath).replaceAll('\\', '/') || basePath,
      exempted_count: partitioned.suppressedAi.length + partitioned.suppressedDeps.length,
      exempted_p0: exemptedP0,
      exempted_p1: exemptedP1,
      exempted_p2: exemptedP2,
      new_p0: activeAi.filter((f) => f.severity === 'P0').length + activeDeps.filter((d) => d.urgency === 'P0_URGENT').length,
      new_p1: activeAi.filter((f) => f.severity === 'P1').length + activeDeps.filter((d) => d.urgency === 'P1_IMPORTANT').length,
      new_p2: activeAi.filter((f) => f.severity === 'P2').length + activeDeps.filter((d) => d.urgency === 'P2_LOW').length,
    };
  }

  const activeAiP0 = activeAi.filter((f) => f.severity === 'P0').length;
  const activeAiP1 = activeAi.filter((f) => f.severity === 'P1').length;
  const activeAiP2 = activeAi.filter((f) => f.severity === 'P2').length;
  const activeAiInfo = activeAi.filter((f) => f.severity === 'info').length;

  const activeDepCounts = !options.onlyAi
    ? {
        p0: activeDeps.filter((d) => d.urgency === 'P0_URGENT').length,
        p1: activeDeps.filter((d) => d.urgency === 'P1_IMPORTANT').length,
        p2: activeDeps.filter((d) => d.urgency === 'P2_LOW').length,
      }
    : undefined;

  const score = computeSecurityScore(activeAi, activeDepCounts);
  const totalP0 = activeAiP0 + (activeDepCounts?.p0 ?? 0);
  const totalP1 = activeAiP1 + (activeDepCounts?.p1 ?? 0);
  const totalP2 = activeAiP2 + (activeDepCounts?.p2 ?? 0);

  const reasons: string[] = [];
  if (failOn === 'p0' && totalP0 > 0) {
    reasons.push(`Found ${totalP0} P0 blocker(s) (--fail-on p0).`);
  } else if (failOn === 'p1' && (totalP0 > 0 || totalP1 > 0)) {
    reasons.push(`Found ${totalP0} P0 and ${totalP1} P1 finding(s) (--fail-on p1).`);
  } else if (failOn === 'p2' && totalP0 + totalP1 + totalP2 > 0) {
    reasons.push(`Found ${totalP0 + totalP1 + totalP2} finding(s) (--fail-on p2).`);
  }
  if (minScore !== null && score.total < minScore) {
    reasons.push(`Security score ${score.total}/100 is below --min-score ${minScore}.`);
  }

  const passed = reasons.length === 0;

  return {
    project: ai.project_path,
    repo_digest: ai.repo_digest,
    checked_at: new Date().toISOString(),
    duration_ms: Date.now() - started,
    files_scanned: ai.files_scanned,
    jail_skipped_symlinks: ai.jail_skipped_symlinks,
    license: {
      tier: session.tier,
      plan: session.plan,
      mode: session.mode,
      grace_hours: session.grace_hours,
      ...(session.grace_remaining_hours !== undefined ? { grace_remaining_hours: session.grace_remaining_hours } : {}),
      ...(session.snapshot_version ? { snapshot_version: session.snapshot_version } : {}),
      ...(session.snapshot_sha256 ? { snapshot_sha256: session.snapshot_sha256 } : {}),
    },
    ...(baselineSummary ? { baseline: baselineSummary } : {}),
    security_score: score,
    counts: {
      p0: totalP0,
      p1: totalP1,
      p2: totalP2,
      info: activeAiInfo,
      total: totalP0 + totalP1 + totalP2 + activeAiInfo,
      ai_findings: activeAi.length,
      dependency_findings: activeDeps.length,
    },
    gate: {
      passed,
      exit_code: passed ? 0 : 1,
      fail_on: failOn,
      min_score: minScore,
      reasons,
    },
    ai_findings: activeAi,
    dependency_findings: activeDeps,
    ...(depReport ? { dependency_report: depReport } : {}),
    capability_ingredients: ai.capability_ingredients,
    warnings: [...new Set(warnings)],
  };
}
