#!/usr/bin/env node
/**
 * Assemble and smoke-test the standalone zero-dependency npm package for @archray/mcp.
 * Usage: node scripts/package-npm-mcp.mjs [--name @archray/mcp] [--verify]
 */
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const rootPkg = JSON.parse(readFileSync('package.json', 'utf8'));
const version = rootPkg.version;

const nameFlagIdx = process.argv.indexOf('--name');
const pkgName = nameFlagIdx !== -1 && process.argv[nameFlagIdx + 1]
  ? process.argv[nameFlagIdx + 1]
  : '@archray/mcp';
const runVerify = !process.argv.includes('--no-verify');

const outDir = resolve('dist', 'npm-mcp');
const required = ['cli/bin/archray-mcp.mjs', 'viewer/dist/viewer.html', 'LICENSE', 'NOTICE'];
for (const file of required) {
  if (!existsSync(file)) throw new Error(`Missing ${file}; run "npm run build" first.`);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, 'cli', 'bin'), { recursive: true });
mkdirSync(join(outDir, 'viewer', 'dist'), { recursive: true });

copyFileSync('cli/bin/archray-mcp.mjs', join(outDir, 'cli', 'bin', 'archray-mcp.mjs'));
chmodSync(join(outDir, 'cli', 'bin', 'archray-mcp.mjs'), 0o755);
copyFileSync('viewer/dist/viewer.html', join(outDir, 'viewer', 'dist', 'viewer.html'));
copyFileSync('LICENSE', join(outDir, 'LICENSE'));
copyFileSync('NOTICE', join(outDir, 'NOTICE'));

const mcpPkg = {
  name: pkgName,
  mcpName: 'io.github.loofare/archray',
  version,
  description: 'ArchRay Local Stdio MCP server: architecture graph, deterministic blast radius (impactOf), structure hotspots, exposure-aware dependency/middleware security audit, and offline 3D/2D diagram rendering.',
  type: 'module',
  license: 'MIT',
  homepage: 'https://archray.dev',
  repository: { ...rootPkg.repository, url: 'git+https://github.com/loofare/ArchRay.git' },
  bugs: rootPkg.bugs,
  engines: { node: '>=20' },
  publishConfig: { access: 'public' },
  bin: {
    'archray-mcp': 'cli/bin/archray-mcp.mjs',
  },
  files: [
    'cli/bin/archray-mcp.mjs',
    'viewer/dist/viewer.html',
    'README.md',
    'LICENSE',
    'NOTICE',
  ],
  keywords: [
    'mcp',
    'model-context-protocol',
    'archray',
    'architecture',
    'blast-radius',
    'security-audit',
    'minimal-safe-version',
    'codebase-visualization',
    'claude-code',
    'cursor',
    'codex',
  ],
};

writeFileSync(join(outDir, 'package.json'), JSON.stringify(mcpPkg, null, 2) + '\n');

writeFileSync(join(outDir, 'README.md'), `# ${pkgName}

Local Stdio **Model Context Protocol (MCP)** server for [ArchRay](https://archray.dev) — 100% local, zero runtime dependencies, zero source upload.

## Quick Start

Add to Claude Code, Cursor, Codex, or any MCP-compatible host:

\`\`\`json
{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "${pkgName}"]
    }
  }
}
\`\`\`

## Tools Included (6 Stateless Tools)

- \`get_architecture\` — Read \`.archray/graph.json\` or cold-start a deterministic \`measured\` skeleton graph.
- \`get_impact\` — Compute deterministic blast radius (\`direct\`, \`upstream\`, \`mustKeep\`, \`flows\`) for a module or file path.
- \`list_structure_issues\` — Surface architecture health hotspots and lock-in risk with \`file:line\` evidence.
- \`audit_dependencies\` — Scan npm/pnpm/yarn, PyPI, and Docker middleware; triage P0 / P1 / P2 by layer exposure.
- \`audit_ai_security\` — Run 18 deterministic AI & Vibe-Coding security rules (\`ARC-AI-001..018\`) with Redaction-First & Repo-Root Jail.
- \`render_diagram\` — Emit an offline single-file 3D/2D HTML map (\`.archray/index.html\`) focused via \`?select=<module_id>\`.

## Links

- Website & Live 3D Demo: https://archray.dev
- Public Security Upgrade Advisories: https://archray.dev/advisories/
- Source Repository (MIT): https://github.com/loofare/ArchRay
`);

const tarballName = execFileSync('npm', ['pack', '--silent'], { cwd: outDir, encoding: 'utf8' }).trim().split('\n').pop();
const tarballPath = join(outDir, tarballName);
console.log(`Assembled ${pkgName}@${version} -> ${tarballPath}`);

if (runVerify) {
  const scratch = mkdtempSync(join(tmpdir(), 'archray-npm-mcp-smoke-'));
  const demoProj = join(scratch, 'demo');
  const extractDir = join(scratch, 'pkg');
  const outHtml = join(scratch, 'out.html');
  mkdirSync(join(demoProj, 'src'), { recursive: true });
  mkdirSync(extractDir, { recursive: true });
  writeFileSync(join(demoProj, 'package.json'), JSON.stringify({ name: 'demo', version: '1.0.0', dependencies: { express: '^4.18.2' } }));
  writeFileSync(join(demoProj, 'package-lock.json'), JSON.stringify({
    lockfileVersion: 3,
    packages: { '': { name: 'demo', dependencies: { express: '^4.18.2' } }, 'node_modules/express': { name: 'express', version: '4.18.2' } },
  }));
  writeFileSync(join(demoProj, 'src', 'index.ts'), "import express from 'express';\nexport const app = express();\n");

  try {
    execFileSync('tar', ['-xzf', tarballPath, '-C', extractDir]);
    const binPath = join(extractDir, 'package', 'cli', 'bin', 'archray-mcp.mjs');
    const child = spawn(process.execPath, [binPath], { cwd: scratch, stdio: ['pipe', 'pipe', 'pipe'] });
    const lines = [];
    const rl = createInterface({ input: child.stdout });
    const done = new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('npm-mcp smoke test timed out')), 30000);
      rl.on('line', (line) => {
        lines.push(line);
        if (lines.length === 4) {
          clearTimeout(timer);
          resolveDone();
        }
      });
      child.on('error', rejectDone);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'smoke', version: '1' } } }) + '\n');
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }) + '\n');
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_architecture', arguments: { project_path: demoProj } } }) + '\n');
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'render_diagram', arguments: { project_path: demoProj, output_path: outHtml } } }) + '\n');
    await done;
    child.kill();
    const parsed = lines.map((l) => JSON.parse(l));
    if (parsed[0].result?.serverInfo?.version !== version) {
      throw new Error(`Version mismatch: expected ${version}, got ${parsed[0].result?.serverInfo?.version}`);
    }
    if (parsed[1].result?.tools?.length !== 6) {
      throw new Error(`Expected 6 tools, got ${parsed[1].result?.tools?.length}`);
    }
    if (!parsed[2].result?.structuredContent?.modules?.length) {
      throw new Error('get_architecture returned no modules');
    }
    if (!existsSync(outHtml)) {
      throw new Error('render_diagram did not create output HTML from standalone package');
    }
    console.log(`Standalone tarball smoke test PASSED (${pkgName}@${version}, 6 tools + render_diagram verified)`);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}
