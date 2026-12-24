import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { describe, expect, it } from 'vitest';
import { handleMcpRequest } from '../../cli/src/mcp/server';
import { TOOLS, callTool } from '../../cli/src/mcp/tools';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const realworld = join(repoRoot, 'dist/trial/backend-realworld');
const cards = join(repoRoot, 'core/test/fixtures/sample-advisories.json');
const hasRealworld = process.env.ARCHRAY_FORCE_FIXTURE !== '1' && existsSync(join(realworld, '.archray/graph.json'));

function tempSemanticProject(): string {
  const dir = mkdtempSync(join(tmpdir(), 'archray-mcp-sem-'));
  mkdirSync(join(dir, 'src/app/routes/auth'), { recursive: true });
  mkdirSync(join(dir, '.archray'), { recursive: true });
  writeFileSync(join(dir, 'package.json'), JSON.stringify({
    name: 'sem-demo',
    version: '1.0.0',
    dependencies: { express: '^4.18.0', jws: '^3.2.2', 'cross-spawn': '^7.0.3' },
  }));
  writeFileSync(join(dir, 'package-lock.json'), JSON.stringify({
    lockfileVersion: 3,
    packages: {
      '': { name: 'sem-demo', version: '1.0.0', dependencies: { express: '^4.18.0', jws: '^3.2.2', 'cross-spawn': '^7.0.3' } },
      'node_modules/express': { name: 'express', version: '4.18.2' },
      'node_modules/jws': { name: 'jws', version: '3.2.2' },
      'node_modules/cross-spawn': { name: 'cross-spawn', version: '7.0.3' },
    },
  }));
  writeFileSync(join(dir, 'src/app/routes/auth/auth.ts'), "import jws from 'jws';\nexport const verify = () => jws;\n");
  writeFileSync(join(dir, '.archray/graph.json'), JSON.stringify({
    schemaVersion: '2.0',
    meta: { name: 'sem-demo', locales: ['en', 'zh-CN'], defaultLocale: 'en', generatedAt: '2026-12-09T00:00:00Z' },
    layers: [
      { id: 'gateway', name: 'Gateway', order: 0 },
      { id: 'service', name: 'Service', order: 1 },
      { id: 'data', name: 'Data', order: 2 },
    ],
    nodes: [
      { id: 'server', name: 'Server', kind: 'service', layer: 'service', sourcePaths: ['src/app/server.ts'] },
      { id: 'routes', name: 'Routes', kind: 'service', layer: 'service', sourcePaths: ['src/app/routes'] },
      {
        id: 'auth',
        name: 'Auth',
        kind: 'service',
        layer: 'gateway',
        sourcePaths: ['src/app/routes/auth'],
        health: {
          level: 'critical',
          findings: [{ type: 'coupling', severity: 'critical', text: 'High fan-in auth boundary', evidence: ['src/app/routes/auth/auth.ts:1'] }],
        },
      },
      { id: 'prisma', name: 'Prisma', kind: 'database', layer: 'data', sourcePaths: ['prisma'] },
    ],
    edges: [
      { id: 'e1', source: 'server', target: 'auth', label: 'mounts' },
      { id: 'e2', source: 'routes', target: 'auth', label: 'uses guards' },
      { id: 'e3', source: 'auth', target: 'prisma', label: 'queries' },
    ],
    flows: [{ id: 'register', name: 'Register', steps: [{ from: 'server', to: 'auth', action: 'mounts' }, { from: 'auth', to: 'prisma', action: 'queries' }] }],
  }));
  return dir;
}

function tempProject(): string {
  const dir = mkdtempSync(join(tmpdir(), 'archray-mcp-'));
  mkdirSync(join(dir, 'src'), { recursive: true });
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'mcp-demo', version: '1.0.0', dependencies: { express: '^4.18.0' } }));
  writeFileSync(join(dir, 'package-lock.json'), JSON.stringify({
    lockfileVersion: 3,
    packages: {
      '': { name: 'mcp-demo', version: '1.0.0', dependencies: { express: '^4.18.0' } },
      'node_modules/express': { name: 'express', version: '4.18.2' },
    },
  }));
  writeFileSync(join(dir, 'src/index.ts'), "import express from 'express';\nexport const app = express();\n");
  return dir;
}

describe('MCP protocol', () => {
  it('negotiates initialize, lists five tools, pings and rejects unknown methods', async () => {
    const init = await handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1' } } });
    expect(init?.result).toMatchObject({ protocolVersion: '2024-11-05', serverInfo: { name: 'archray' } });
    expect((init?.result as any).capabilities.tools).toBeDefined();
    expect(await handleMcpRequest({ jsonrpc: '2.0', method: 'notifications/initialized' })).toBeNull();
    const ping = await handleMcpRequest({ jsonrpc: '2.0', id: 2, method: 'ping' });
    expect(ping?.result).toEqual({});
    const list = await handleMcpRequest({ jsonrpc: '2.0', id: 3, method: 'tools/list' });
    const tools = (list?.result as any).tools as any[];
    expect(tools).toHaveLength(6);
    expect(tools.map((t) => t.name).sort()).toEqual(['audit_ai_security', 'audit_dependencies', 'get_architecture', 'get_impact', 'list_structure_issues', 'render_diagram']);
    for (const tool of tools) {
      expect(tool.inputSchema.type).toBe('object');
      expect(tool.inputSchema.required).toContain('project_path');
      expect(tool.description.length).toBeGreaterThan(20);
    }
    const unknown = await handleMcpRequest({ jsonrpc: '2.0', id: 4, method: 'nope' });
    expect(unknown?.error?.code).toBe(-32601);
  });
});

describe('MCP tools', () => {
  it('get_architecture cold-starts a measured skeleton and reads a semantic graph', async () => {
    const dir = tempProject();
    try {
      const cold = await callTool('get_architecture', { project_path: dir }) as any;
      expect(cold.graph_origin).toBe('measured');
      expect(cold.modules.some((m: any) => m.id === 'app' || m.id === 'src')).toBe(true);
      expect(cold.summary.nodes).toBeGreaterThan(0);
    } finally { rmSync(dir, { recursive: true, force: true }); }

    const semDir = hasRealworld ? realworld : tempSemanticProject();
    try {
      const real = await callTool('get_architecture', { project_path: semDir, detail: 'full' }) as any;
      expect(real.graph_origin).toBe('semantic');
      expect(real.modules.some((m: any) => m.id === 'auth' && m.layer === 'gateway')).toBe(true);
      expect(real.modules.find((m: any) => m.id === 'auth').health.level).toBe('critical');
      expect(real.flows.some((f: any) => f.id === 'register')).toBe(true);
      const filtered = await callTool('get_architecture', { project_path: semDir, layers: ['gateway'] }) as any;
      expect(filtered.modules.every((m: any) => m.layer === 'gateway')).toBe(true);
      expect(filtered.modules.some((m: any) => m.id === 'auth')).toBe(true);
    } finally { if (!hasRealworld) rmSync(semDir, { recursive: true, force: true }); }
  });

  it('get_impact resolves module_id and file_path with real upstream, mustKeep and flows', async () => {
    const semDir = hasRealworld ? realworld : tempSemanticProject();
    try {
      const byId = await callTool('get_impact', { project_path: semDir, module_id: 'auth' }) as any;
      expect(byId.module.id).toBe('auth');
      expect(byId.upstream).toContain('server');
      expect(byId.upstream).toContain('routes');
      expect(byId.mustKeep).toEqual(expect.arrayContaining(['mounts', 'uses guards']));
      expect(byId.flows).toContain('register');
      const byFile = await callTool('get_impact', { project_path: semDir, file_path: 'src/app/routes/auth/auth.ts' }) as any;
      expect(byFile.module.id).toBe('auth');
      expect(byFile.direct).toContain('prisma');
      await expect(callTool('get_impact', { project_path: semDir })).rejects.toThrow(/module_id or file_path/);
    } finally { if (!hasRealworld) rmSync(semDir, { recursive: true, force: true }); }
  });

  it('list_structure_issues returns health hotspots with evidence and a disclaimer', async () => {
    const semDir = hasRealworld ? realworld : tempSemanticProject();
    try {
      const result = await callTool('list_structure_issues', { project_path: semDir }) as any;
      expect(result.issues.some((i: any) => i.module_id === 'auth' && i.severity === 'critical')).toBe(true);
      expect(result.issues.find((i: any) => i.module_id === 'auth').evidence.length).toBeGreaterThan(0);
      expect(result.disclaimer).toMatch(/not security vulnerability/i);
      expect(result.summary.total).toBeGreaterThan(0);
    } finally { if (!hasRealworld) rmSync(semDir, { recursive: true, force: true }); }
  });

  it('audit_dependencies finds jws P0, keeps impact/prompt and collapses P2', async () => {
    const semDir = hasRealworld ? realworld : tempSemanticProject();
    try {
      const result = await callTool('audit_dependencies', {
        project_path: semDir,
        offline: true,
        advisories_path: cards,
        include_prompt: true,
        max_findings: 20,
      }) as any;
      expect(result.counts.P0_URGENT).toBeGreaterThanOrEqual(1);
      expect(result.counts.P2_LOW).toBeGreaterThan(0);
      const jws = result.findings.find((f: any) => f.component.name === 'jws');
      expect(jws).toBeTruthy();
      expect(jws.urgency).toBe('P0_URGENT');
      expect(jws.minimal_safe_version).toBe('3.2.3');
      expect(jws.impact.upstream).toContain('server');
      expect(jws.decision_prompt).toContain('3.2.3');
      expect(result.p2_summary.count).toBe(result.counts.P2_LOW);
      expect(result.meta.upgrade_hint).toMatch(/情报中台/);
    } finally { if (!hasRealworld) rmSync(semDir, { recursive: true, force: true }); }
  }, 60000);

  it('render_diagram embeds select without returning HTML', async () => {
    const semDir = hasRealworld ? realworld : tempSemanticProject();
    const out = join(tmpdir(), `archray-mcp-test-${process.pid}-${Date.now()}.html`);
    try {
      const result = await callTool('render_diagram', {
        project_path: semDir,
        output_path: out,
        select_module_id: 'auth',
        lens: 'health',
        style: 'tech',
      }) as any;
      expect(result.path).toBe(out);
      expect(result.select_module_id).toBe('auth');
      expect(JSON.stringify(result)).not.toContain('<html');
      const html = readFileSync(out, 'utf8');
      expect(html).toContain('window.__ARCHRAY_DATA__');
      expect(html).toContain('window.__ARCHRAY_VIEW__');
      expect(html).toContain('"select":"auth"');
    } finally {
      rmSync(out, { force: true });
      if (!hasRealworld) rmSync(semDir, { recursive: true, force: true });
    }
  }, 60000);

  it('audit_ai_security scans with Redaction-First and returns 0-100 Security Score', async () => {
    const dir = tempProject();
    try {
      const fakeTok = ['sk', 'proj', 'AbCdEfGhIjKlMnOpQrStUvWxYz123456'].join('-');
      writeFileSync(join(dir, 'src/leak.ts'), `export const k = "${fakeTok}";\n`);
      const result = await callTool('audit_ai_security', { project_path: dir, offline: true }) as any;
      expect(result.counts.p0).toBeGreaterThanOrEqual(1);
      expect(result.security_score.total).toBeLessThanOrEqual(59);
      expect(result.security_score.grade).toBe('F');
      expect(JSON.stringify(result)).not.toContain(fakeTok);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('MCP stdio process', () => {
  it('keeps stdout as pure line-delimited JSON-RPC', async () => {
    const bundle = join(repoRoot, 'cli/bin/archray-mcp.mjs');
    expect(existsSync(bundle)).toBe(true);
    const semDir = hasRealworld ? realworld : tempSemanticProject();
    const child = spawn(process.execPath, [bundle], { cwd: repoRoot, stdio: ['pipe', 'pipe', 'pipe'] });
    const lines: string[] = [];
    const rl = createInterface({ input: child.stdout });
    const done = new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('MCP subprocess timed out')), 30000);
      rl.on('line', (line) => {
        lines.push(line);
        if (lines.length === 3) { clearTimeout(timer); resolve(); }
      });
      child.on('error', reject);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'smoke', version: '1' } } }) + '\n');
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }) + '\n');
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_impact', arguments: { project_path: semDir, module_id: 'auth' } } }) + '\n');
    try {
      await done;
      const parsed = lines.map((line) => JSON.parse(line));
      expect(parsed).toHaveLength(3);
      expect(parsed[0].result.serverInfo.name).toBe('archray');
      expect(parsed[1].result.tools).toHaveLength(6);
      expect(parsed[2].result.structuredContent.module.id).toBe('auth');
      expect(parsed.every((m) => m.jsonrpc === '2.0')).toBe(true);
    } finally {
      child.kill();
      if (!hasRealworld) rmSync(semDir, { recursive: true, force: true });
    }
  }, 45000);
});
