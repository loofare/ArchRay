#!/usr/bin/env node
/**
 * GitHub Action runner for ArchRay Security Gate (`check`), optional `sbom-sync`, or `both`.
 * Zero runtime dependencies; zero LLM API key required.
 */
import { appendFileSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const actionRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const cliPath = join(actionRoot, 'cli', 'bin', 'archray.mjs');
const sbomSyncPath = join(actionRoot, 'actions', 'sbom-sync', 'sync.mjs');

const env = process.env;
const modeInput = (env.ARCHRAY_ACTION_MODE || '').trim().toLowerCase();
const mode = modeInput || 'check';

function setOutput(key, value) {
  const out = env.GITHUB_OUTPUT;
  if (!out) return;
  appendFileSync(out, `${key}=${String(value ?? '')}\n`);
}

function appendSummary(md) {
  const sum = env.GITHUB_STEP_SUMMARY;
  if (!sum) return;
  appendFileSync(sum, md + '\n');
}

let gateExitCode = 0;

if (mode === 'check' || mode === 'both') {
  const projectPath = env.ARCHRAY_ACTION_PROJECT_PATH || '.';
  const failOn = env.ARCHRAY_ACTION_FAIL_ON || 'p0';
  const minScore = (env.ARCHRAY_ACTION_MIN_SCORE || '').trim();
  const sarifFile = (env.ARCHRAY_ACTION_SARIF_FILE || 'archray-results.sarif').trim();
  const reportFile = (env.ARCHRAY_ACTION_REPORT_FILE || 'archray-report.html').trim();
  const offline = env.ARCHRAY_ACTION_OFFLINE === 'true';
  const onlyAi = env.ARCHRAY_ACTION_ONLY_AI === 'true';
  const jsonOutFile = join(tmpdir(), `archray-action-result-${process.pid}.json`);

  const args = [
    cliPath,
    'check',
    projectPath,
    '--fail-on',
    failOn,
    '--format',
    'json',
    '--output',
    jsonOutFile,
    '--sarif',
    sarifFile,
    '--report',
    reportFile,
  ];
  if (minScore) args.push('--min-score', minScore);
  if (offline) args.push('--offline');
  if (onlyAi) args.push('--only-ai');
  if (env.ARCHRAY_ACTION_BASELINE_FILE && env.ARCHRAY_ACTION_BASELINE_FILE.trim()) {
    args.push('--baseline', env.ARCHRAY_ACTION_BASELINE_FILE.trim());
  }
  if (env.ARCHRAY_ACTION_API_KEY) args.push('--api-key', env.ARCHRAY_ACTION_API_KEY);
  if (env.ARCHRAY_ACTION_HUB_URL) args.push('--hub', env.ARCHRAY_ACTION_HUB_URL);

  const run = spawnSync(process.execPath, args, { stdio: 'inherit', env });
  gateExitCode = run.status ?? 1;

  if (existsSync(jsonOutFile)) {
    try {
      const res = JSON.parse(readFileSync(jsonOutFile, 'utf8'));
      setOutput('score', res.security_score?.total ?? 0);
      setOutput('grade', res.security_score?.grade ?? 'F');
      setOutput('p0-count', res.counts?.p0 ?? 0);
      setOutput('p1-count', res.counts?.p1 ?? 0);
      setOutput('p2-count', res.counts?.p2 ?? 0);
      setOutput('passed', String(Boolean(res.gate?.passed)));
      setOutput('license-tier', res.license?.tier ?? 'free');
      setOutput('sarif-file', sarifFile);
      setOutput('report-file', reportFile);

      const md = [
        `## ArchRay PR Security Gate — ${res.gate?.passed ? 'PASS' : 'BLOCKED'} (${res.security_score?.total}/100 · Grade ${res.security_score?.grade})`,
        '',
        `- **Findings**: **${res.counts?.p0 ?? 0} P0** · **${res.counts?.p1 ?? 0} P1** · **${res.counts?.p2 ?? 0} P2**`,
        `- **Files Scanned**: ${res.files_scanned ?? 0} · **License Mode**: \`${res.license?.mode ?? 'free_baseline'}\``,
        ...(res.gate?.reasons?.length ? ['', '### Gate Blockers', ...res.gate.reasons.map((r) => `- ${r}`)] : []),
        '',
        `_Verified locally with zero source upload by [ArchRay v0.8.0](https://archray.dev/) · \`npx -y @archray/cli check --fail-on p0\`_`,
      ].join('\n');
      appendSummary(md);
    } catch {
      // Ignore parse errors
    } finally {
      rmSync(jsonOutFile, { force: true });
    }
  }
}

if ((mode === 'sbom-sync' || mode === 'both') && env.ARCHRAY_ACTION_API_KEY) {
  const syncRun = spawnSync(process.execPath, [sbomSyncPath], { stdio: 'inherit', env });
  if ((syncRun.status ?? 1) !== 0 && gateExitCode === 0) {
    gateExitCode = syncRun.status ?? 1;
  }
}

process.exit(gateExitCode);
