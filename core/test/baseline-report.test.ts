import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { runCheck } from '../../cli/src/scan/check';
import { renderHtmlReport, renderMarkdownReport } from '../../cli/src/scan/report';

const dirs: string[] = [];
function makeRepo(): string {
  const dir = mkdtempSync(join(tmpdir(), 'archray-baseline-'));
  dirs.push(dir);
  mkdirSync(join(dir, 'src'), { recursive: true });
  writeFileSync(join(dir, '.gitignore'), '.env*\n');
  writeFileSync(join(dir, '.cursorignore'), '.env*\n');
  return dir;
}

afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

describe('Baseline legacy-debt freeze & signed deliverable reports', () => {
  const fakeLegacyKey = ['sk', 'proj', 'LegacyKeyForBaselineFreezeTest123456'].join('-');
  const fakeNewKey = ['ghp', 'NewSecretIntroducedInPR1234567890'].join('_');

  it('freezes legacy P0 findings across line shifts and fails only on newly introduced P0', async () => {
    const repo = makeRepo();
    writeFileSync(join(repo, 'src', 'legacy.ts'), `export const legacy = "${fakeLegacyKey}";\n`);

    // 1. Save baseline
    const saved = await runCheck(repo, {
      offline: true,
      onlyAi: true,
      failOn: 'p0',
      saveBaselinePath: '.archray/baseline.json',
    });
    expect(saved.baseline?.saved).toBe(true);
    expect(saved.baseline?.saved_entries).toBeGreaterThanOrEqual(1);
    expect(existsSync(join(repo, '.archray', 'baseline.json'))).toBe(true);

    // 2. Shift lines in legacy.ts and run with --baseline -> should PASS (exit 0)
    writeFileSync(join(repo, 'src', 'legacy.ts'), `// shifted comment line 1\n// shifted comment line 2\nexport const legacy = "${fakeLegacyKey}";\n`);
    const cleanWithBaseline = await runCheck(repo, {
      offline: true,
      onlyAi: true,
      failOn: 'p0',
      baselinePath: '.archray/baseline.json',
    });
    expect(cleanWithBaseline.gate.passed).toBe(true);
    expect(cleanWithBaseline.gate.exit_code).toBe(0);
    expect(cleanWithBaseline.counts.p0).toBe(0);
    expect(cleanWithBaseline.baseline?.exempted_count).toBeGreaterThanOrEqual(1);
    expect(cleanWithBaseline.baseline?.exempted_p0).toBeGreaterThanOrEqual(1);

    // 3. Introduce a new P0 in another file -> should BLOCK (exit 1)
    writeFileSync(join(repo, 'src', 'new-pr.ts'), `export const token = "${fakeNewKey}";\n`);
    const blocked = await runCheck(repo, {
      offline: true,
      onlyAi: true,
      failOn: 'p0',
      baselinePath: '.archray/baseline.json',
    });
    expect(blocked.gate.passed).toBe(false);
    expect(blocked.gate.exit_code).toBe(1);
    expect(blocked.counts.p0).toBe(1);
    expect(blocked.ai_findings.some((f) => f.file === 'src/new-pr.ts')).toBe(true);
    expect(blocked.ai_findings.some((f) => f.file === 'src/legacy.ts')).toBe(false);
  });

  it('renders signed-grade HTML and Markdown reports with attestation hashes and redaction', async () => {
    const repo = makeRepo();
    writeFileSync(join(repo, 'src', 'legacy.ts'), `export const legacy = "${fakeLegacyKey}";\n`);
    await runCheck(repo, { offline: true, onlyAi: true, saveBaselinePath: '.archray/baseline.json' });
    const res = await runCheck(repo, { offline: true, onlyAi: true, baselinePath: '.archray/baseline.json' });

    const html = renderHtmlReport(res);
    const md = renderMarkdownReport(res);

    expect(html).toContain('Repository Digest (SHA-256)');
    expect(html).toContain(res.repo_digest);
    expect(html).toContain('Intel Snapshot Version &amp; SHA-256');
    expect(html).toContain('Report Attestation Hash (SHA-256)');
    expect(html).toContain('Baseline Freeze');
    expect(html).toContain('exempted');
    expect(html).toContain('Capability Ingredients');
    expect(html).toContain('@media print');
    expect(html).not.toContain(fakeLegacyKey);

    expect(md).toContain('Repository Digest (SHA-256)');
    expect(md).toContain(res.repo_digest);
    expect(md).toContain('Report Attestation Hash (SHA-256)');
    expect(md).toContain('Baseline Legacy Freeze');
    expect(md).not.toContain(fakeLegacyKey);
  });
});
