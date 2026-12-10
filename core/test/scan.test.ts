import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { validateGraph } from '../src/validate';
import { parseNpmLock, parsePnpmLock, parsePyproject, parseRequirements, parseYarnLock, scanDependencies } from '../../cli/src/scan/lockfiles';
import { parseCompose, parseDockerfile } from '../../cli/src/scan/middleware';
import { auditProject } from '../../cli/src/scan/audit';
import { buildSkeletonGraph, mapScan } from '../../cli/src/scan/mapper';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const realworld = join(repoRoot, 'dist/trial/backend-realworld');
const cards = join(repoRoot, 'core/test/fixtures/sample-advisories.json');
const hasRealworld = process.env.ARCHRAY_FORCE_FIXTURE !== '1' && existsSync(join(realworld, '.archray/graph.json'));

function tempProject(): string {
  const dir = mkdtempSync(join(tmpdir(), 'archray-scan-'));
  mkdirSync(join(dir, 'src'), { recursive: true });
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'demo-app', version: '1.0.0', dependencies: { express: '^4.18.0' } }));
  writeFileSync(join(dir, 'package-lock.json'), JSON.stringify({ lockfileVersion: 3, packages: { '': { name: 'demo-app', version: '1.0.0', dependencies: { express: '^4.18.0' } }, 'node_modules/express': { name: 'express', version: '4.18.2' } } }));
  writeFileSync(join(dir, 'src/index.ts'), "import express from 'express';\n");
  return dir;
}

describe('npm lock', () => {
  it('resolves direct and transitive packages with production scope', () => {
    const lock = {
      lockfileVersion: 3,
      packages: {
        '': { name: 'app', dependencies: { express: '^4.18.0' }, devDependencies: { vitest: '^1.0.0' } },
        'node_modules/express': { name: 'express', version: '4.18.2', dependencies: { qs: '6.11.0' } },
        'node_modules/qs': { name: 'qs', version: '6.11.0' },
        'node_modules/vitest': { name: 'vitest', version: '1.0.0', dev: true },
      },
    };
    const result = parseNpmLock(JSON.stringify(lock), 'package-lock.json');
    const express = result.find((c) => c.name === 'express')!;
    const qs = result.find((c) => c.name === 'qs')!;
    const vitest = result.find((c) => c.name === 'vitest')!;
    expect(express).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
    expect(qs).toMatchObject({ scope: 'production', direct: false });
    expect(vitest.scope).toBe('development');
    expect(vitest.direct).toBe(true);
  });
});

describe('npm lock without root name', () => {
  it('still starts BFS from the root workspace entry', () => {
    const lock = { lockfileVersion: 3, packages: { '': { dependencies: { express: '^4.18.0' } }, 'node_modules/express': { version: '4.18.2' } } };
    const result = parseNpmLock(JSON.stringify(lock), 'package-lock.json');
    expect(result.find((c) => c.name === 'express')).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
  });
});

describe('pnpm lock v9', () => {
  it('reads importers and snapshots', () => {
    const lock = `lockfileVersion: '9.0'

importers:
  .:
    dependencies:
      express:
        specifier: ^4.18.0
        version: 4.18.2
    devDependencies:
      vitest:
        specifier: ^1.0.0
        version: 1.0.0

packages:
  express@4.18.2:
    resolution: {integrity: sha512-test}
  vitest@1.0.0:
    resolution: {integrity: sha512-test}

snapshots:
  express@4.18.2:
    dependencies:
      qs: 6.11.0
  qs@6.11.0: {}
  vitest@1.0.0: {}
`;
    const result = parsePnpmLock(lock, 'pnpm-lock.yaml');
    expect(result.find((c) => c.name === 'express')).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
    expect(result.find((c) => c.name === 'qs')).toMatchObject({ version: '6.11.0', scope: 'production', direct: false });
    expect(result.find((c) => c.name === 'vitest')).toMatchObject({ scope: 'development', direct: true });
  });
});

describe('yarn classic resolutions', () => {
  it('applies wildcard resolutions to transitive descriptors', () => {
    const dir = mkdtempSync(join(tmpdir(), 'archray-yarn-res-'));
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'app', dependencies: { express: '^4.18.0' }, resolutions: { '**/qs': '6.11.0' } }));
    const lock = `express@^4.18.0:
  version "4.18.2"
  dependencies:
    qs "^6.10.0"

qs@^6.10.0:
  version "6.10.3"

qs@6.11.0:
  version "6.11.0"
`;
    writeFileSync(join(dir, 'yarn.lock'), lock);
    const result = parseYarnLock(lock, join(dir, 'yarn.lock'), dir);
    expect(result.some((c) => c.name === 'qs' && c.version === '6.11.0' && c.scope === 'production')).toBe(true);
  });
});

describe('pnpm lock v6', () => {
  it('reads slash-separated package keys', () => {
    const lock = `lockfileVersion: 5.4

importers:
  .:
    specifiers:
      express: ^4.18.0
    dependencies:
      express: 4.18.2
packages:
  /express/4.18.2:
    resolution: {integrity: sha512-test}
    dependencies:
      qs: 6.11.0
    dev: false
  /qs/6.11.0:
    resolution: {integrity: sha512-test}
    dev: false
`;
    const result = parsePnpmLock(lock, 'pnpm-lock.yaml');
    expect(result.find((c) => c.name === 'express')).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
    expect(result.find((c) => c.name === 'qs')).toMatchObject({ version: '6.11.0', scope: 'production', direct: false });
  });
});

describe('yarn classic lock', () => {
  it('reads classic version "x" fields', () => {
    const dir = mkdtempSync(join(tmpdir(), 'archray-yarn-classic-'));
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'app', dependencies: { express: '^4.18.0' } }));
    const lock = `express@^4.18.0:
  version "4.18.2"
  resolved "https://registry.yarnpkg.com/express/-/express-4.18.2.tgz"
  dependencies:
    qs "6.11.0"

qs@6.11.0:
  version "6.11.0"
  resolved "https://registry.yarnpkg.com/qs/-/qs-6.11.0.tgz"
`;
    writeFileSync(join(dir, 'yarn.lock'), lock);
    const result = parseYarnLock(lock, join(dir, 'yarn.lock'), dir);
    expect(result.find((c) => c.name === 'express')).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
    expect(result.find((c) => c.name === 'qs')).toMatchObject({ version: '6.11.0', scope: 'production', direct: false });
  });
});

describe('yarn berry lock', () => {
  it('resolves descriptors and dependencies', () => {
    const dir = mkdtempSync(join(tmpdir(), 'archray-yarn-'));
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'app', dependencies: { express: '^4.18.0' } }));
    const lock = `__metadata:
  version: 8
  cacheKey: 10c0

"express@npm:^4.18.0":
  version: 4.18.2
  resolution: "express@npm:4.18.2"
  dependencies:
    qs: "npm:6.11.0"
  checksum: abc

"qs@npm:6.11.0":
  version: 6.11.0
  resolution: "qs@npm:6.11.0"
  checksum: def
`;
    writeFileSync(join(dir, 'yarn.lock'), lock);
    const result = parseYarnLock(lock, join(dir, 'yarn.lock'), dir);
    expect(result.find((c) => c.name === 'express')).toMatchObject({ version: '4.18.2', scope: 'production', direct: true });
    expect(result.find((c) => c.name === 'qs')).toMatchObject({ version: '6.11.0', scope: 'production', direct: false });
    expect(result.some((c) => c.name === '__metadata')).toBe(false);
  });
});

describe('Python manifests', () => {
  it('parses requirements with scopes and skips editable/git entries', () => {
    const result = parseRequirements('Django==5.2.0\nrequests>=2.0 # web\n-r other.txt\ngit+https://github.com/x/y.git#egg=y\n', 'requirements.txt');
    expect(result.find((c) => c.name === 'django')).toMatchObject({ version: '5.2.0', scope: 'production', direct: true });
    expect(result.find((c) => c.name === 'requests')).toMatchObject({ version: 'unknown' });
    expect(result.some((c) => c.name === 'other' || c.name === 'y')).toBe(false);
  });

  it('parses PEP 621 dependencies and optional dev groups', () => {
    const pyproject = `[project]
name = "demo"
dependencies = [
  "fastapi>=0.109.0",
  "httpx==0.27.0",
]
[project.optional-dependencies]
dev = ["pytest==8.0.0"]

[tool.poetry.dependencies]
python = "^3.11"
requests = "^2.31"
`;
    const result = parsePyproject(pyproject, 'pyproject.toml');
    expect(result.find((c) => c.name === 'fastapi')).toMatchObject({ direct: true, scope: 'production' });
    expect(result.find((c) => c.name === 'httpx')).toMatchObject({ version: '0.27.0', scope: 'production' });
    expect(result.find((c) => c.name === 'pytest')).toMatchObject({ scope: 'development' });
    expect(result.find((c) => c.name === 'requests')).toMatchObject({ scope: 'production' });
  });
});

describe('Docker / compose', () => {
  it('detects unpinned FROM tags and skips build flags', () => {
    const result = parseDockerfile('FROM --platform=$BUILDPLATFORM node:22 AS build\nFROM postgres:18\nFROM alpine\n', 'Dockerfile');
    expect(result).toHaveLength(3);
    expect(result[0]).toMatchObject({ tech_id: 'nodejs', pinned: false, unpinned_tag: true });
    expect(result[1]).toMatchObject({ tech_id: 'postgresql', unpinned_tag: true });
    expect(result[2]).toMatchObject({ unpinned_tag: true });
    expect(result[2]?.tech_id).toBeUndefined();
  });

  it('parses compose services and distinguishes pinned patch tags', () => {
    const compose = `services:
  web:
    image: redis:latest
  db:
    image: postgres:18
  cache:
    image: redis:8.2.2
  ignored:
    image: \${IMAGE}
`;
    const result = parseCompose(compose, 'docker-compose.yml');
    expect(result.find((x) => x.service === 'web')?.unpinned_tag).toBe(true);
    expect(result.find((x) => x.service === 'db')?.unpinned_tag).toBe(true);
    expect(result.find((x) => x.service === 'cache')?.unpinned_tag).toBe(false);
    expect(result.some((x) => x.service === 'ignored')).toBe(false);
  });

  it('accepts four-space service indentation', () => {
    const found = parseCompose('services:\n    redis:\n        image: redis:8.2.2\n', 'docker-compose.yml');
    expect(found[0]).toMatchObject({ name: 'redis', version: '8.2.2', pinned: true });
  });
});

describe('skeleton graph and mapping', () => {
  it('builds a validateGraph-passing skeleton without writing into the repo', () => {
    const dir = tempProject();
    const scan = scanDependencies(dir);
    const graph = buildSkeletonGraph(dir, scan, { writeCache: false });
    expect(validateGraph(graph).ok).toBe(true);
    expect(graph.nodes.some((n) => n.layer === 'service')).toBe(true);
    const mapped = mapScan(graph, scan, dir);
    expect(mapped.modules.some((m) => m.moduleId === 'src')).toBe(true);
  });

  it.skipIf(!hasRealworld)('maps a real existing graph', () => {
    const scan = scanDependencies(realworld);
    const graph = JSON.parse(readFileSync(join(realworld, '.archray/graph.json'), 'utf8'));
    const mapped = mapScan(graph, scan, realworld);
    expect(mapped.components.length).toBeGreaterThan(500);
    expect(mapped.modules.length).toBeGreaterThan(0);
  });
});

describe('most-specific module ownership', () => {
  it('attributes a file to the longest sourcePaths prefix', () => {
    const dir = tempProject();
    mkdirSync(join(dir, 'packages/features/bookings/src'), { recursive: true });
    writeFileSync(join(dir, 'packages/features/bookings/src/booking.ts'), "import express from 'express';\n");
    const scan = scanDependencies(dir);
    const graph = buildSkeletonGraph(dir, scan, { writeCache: false });
    graph.nodes.push(
      { id: 'features', name: 'features', kind: 'group', layer: 'service', sourcePaths: ['packages/features'] },
      { id: 'bookings', name: 'bookings', kind: 'service', layer: 'service', sourcePaths: ['packages/features/bookings/src'] },
    );
    const mapped = mapScan(graph, scan, dir);
    expect(mapped.components.some((c) => c.name === 'express' && c.moduleIds.includes('bookings') && !c.moduleIds.includes('features'))).toBe(true);
  });
});

describe('end-to-end scan/audit', () => {
  it('audits a project offline with local cards', async () => {
    if (hasRealworld) {
      const run = await auditProject(realworld, { offline: true, advisories: cards });
      expect(run.report.findings.some((f) => f.component.name === 'jws')).toBe(true);
      expect(run.report.findings.find((f) => f.component.name === 'jws')?.urgency).toBe('P0_URGENT');
      expect(run.report.counts.total).toBeGreaterThan(0);
      expect(run.graphSource).toBe('existing');
      return;
    }
    const dir = tempProject();
    mkdirSync(join(dir, '.archray'), { recursive: true });
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'audit-demo', version: '1.0.0', dependencies: { jws: '^3.2.2' } }));
    writeFileSync(join(dir, 'package-lock.json'), JSON.stringify({
      lockfileVersion: 3,
      packages: { '': { name: 'audit-demo', dependencies: { jws: '^3.2.2' } }, 'node_modules/jws': { name: 'jws', version: '3.2.2' } },
    }));
    writeFileSync(join(dir, 'src/index.ts'), "import jws from 'jws';\nexport const verify = () => jws;\n");
    writeFileSync(join(dir, '.archray/graph.json'), JSON.stringify({
      schemaVersion: '2.0',
      meta: { name: 'audit-demo', locales: ['en'], defaultLocale: 'en', generatedAt: '2026-12-09T00:00:00Z' },
      layers: [{ id: 'gateway', name: 'Gateway', order: 0 }],
      nodes: [{ id: 'auth', name: 'Auth', kind: 'service', layer: 'gateway', sourcePaths: ['src'] }],
      edges: [],
    }));
    try {
      const run = await auditProject(dir, { offline: true, advisories: cards });
      expect(run.report.findings.some((f) => f.component.name === 'jws')).toBe(true);
      expect(run.report.findings.find((f) => f.component.name === 'jws')?.urgency).toBe('P0_URGENT');
      expect(run.report.counts.total).toBeGreaterThan(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 60_000);

  it('cold-start scans the ArchRay repository itself', () => {
    const scan = scanDependencies(repoRoot);
    const graph = buildSkeletonGraph(repoRoot, scan, { writeCache: false });
    expect(validateGraph(graph).ok).toBe(true);
    expect(scan.components.length).toBeGreaterThan(10);
  });
});
