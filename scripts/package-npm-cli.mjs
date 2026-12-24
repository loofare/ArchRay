#!/usr/bin/env node
/**
 * Assemble and smoke-test the standalone zero-dependency npm package for `@archray/cli`
 * (used by `npx -y @archray/cli check --fail-on p0 --format sarif`).
 * Usage: node scripts/package-npm-cli.mjs [--name @archray/cli] [--no-verify]
 */
import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const rootPkg = JSON.parse(readFileSync('package.json', 'utf8'));
const version = rootPkg.version;
const nameFlagIdx = process.argv.indexOf('--name');
const pkgName = nameFlagIdx !== -1 && process.argv[nameFlagIdx + 1] ? process.argv[nameFlagIdx + 1] : '@archray/cli';
const runVerify = !process.argv.includes('--no-verify');

const outDir = resolve('dist', 'npm-cli');
const required = ['cli/bin/archray.mjs', 'cli/bin/archray-mcp.mjs', 'viewer/dist/viewer.html', 'knowledge/tech.json', 'LICENSE', 'NOTICE'];
for (const file of required) {
  if (!existsSync(file)) throw new Error(`Missing ${file}; run "npm run build" first.`);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, 'cli', 'bin'), { recursive: true });
mkdirSync(join(outDir, 'viewer', 'dist'), { recursive: true });

copyFileSync('cli/bin/archray.mjs', join(outDir, 'cli', 'bin', 'archray.mjs'));
copyFileSync('cli/bin/archray-mcp.mjs', join(outDir, 'cli', 'bin', 'archray-mcp.mjs'));
chmodSync(join(outDir, 'cli', 'bin', 'archray.mjs'), 0o755);
chmodSync(join(outDir, 'cli', 'bin', 'archray-mcp.mjs'), 0o755);
copyFileSync('viewer/dist/viewer.html', join(outDir, 'viewer', 'dist', 'viewer.html'));
for (const dir of ['knowledge', 'schema']) cpSync(dir, join(outDir, dir), { recursive: true });
copyFileSync('LICENSE', join(outDir, 'LICENSE'));
copyFileSync('NOTICE', join(outDir, 'NOTICE'));

const cliPkg = {
  name: pkgName,
  version,
  description: 'ArchRay CLI & CI Security Gate: 18 deterministic AI/MCP/Supabase/Blast-Radius rules, SARIF 2.1.0, deliverable audit reports, 3D/2D architecture maps, and local Stdio MCP.',
  type: 'module',
  license: 'MIT',
  homepage: 'https://archray.dev',
  repository: { ...rootPkg.repository, url: 'git+https://github.com/loofare/ArchRay.git' },
  bugs: rootPkg.bugs,
  engines: { node: '>=20' },
  publishConfig: { access: 'public' },
  bin: {
    cli: 'cli/bin/archray.mjs',
    archray: 'cli/bin/archray.mjs',
    'archray-mcp': 'cli/bin/archray-mcp.mjs',
  },
  files: ['cli/bin/', 'viewer/dist/viewer.html', 'knowledge/', 'schema/', 'README.md', 'LICENSE', 'NOTICE'],
};

writeFileSync(join(outDir, 'package.json'), JSON.stringify(cliPkg, null, 2) + '\n');
writeFileSync(join(outDir, 'README.md'), `# ${pkgName}\n\nZero-dependency CLI & PR/CI Security Gate for AI projects (\`npx -y @archray/cli check --fail-on p0 --format sarif\`).\n`);

const tarballName = execFileSync('npm', ['pack', '--silent'], { cwd: outDir, encoding: 'utf8' }).trim().split('\n').pop();
const tarballPath = join(outDir, tarballName);
console.log(`Assembled ${pkgName}@${version} -> ${tarballPath}`);

if (runVerify) {
  const scratch = mkdtempSync(join(tmpdir(), 'archray-npm-cli-smoke-'));
  const demoProj = join(scratch, 'demo');
  const extractDir = join(scratch, 'pkg');
  mkdirSync(join(demoProj, 'src'), { recursive: true });
  mkdirSync(extractDir, { recursive: true });
  writeFileSync(join(demoProj, '.gitignore'), '.env*\n');
  writeFileSync(join(demoProj, '.cursorignore'), '.env*\n');
  writeFileSync(join(demoProj, 'src', 'index.ts'), 'export const ok = true;\n');

  try {
    execFileSync('tar', ['-xzf', tarballPath, '-C', extractDir]);
    const binPath = join(extractDir, 'package', 'cli', 'bin', 'archray.mjs');
    const clean = spawnSync(process.execPath, [binPath, 'check', demoProj, '--offline', '--only-ai', '--fail-on', 'p0', '--format', 'sarif'], { encoding: 'utf8' });
    if (clean.status !== 0) throw new Error(`Expected exit 0 on clean repo, got ${clean.status}: ${clean.stderr}`);
    const sarif = JSON.parse(clean.stdout);
    if (sarif.version !== '2.1.0') throw new Error(`Expected SARIF 2.1.0, got ${sarif.version}`);
    console.log(`Standalone CLI tarball smoke test PASSED (${pkgName}@${version}, SARIF 2.1.0 verified)`);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}
