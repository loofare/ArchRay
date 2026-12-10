/** Dockerfile / docker-compose image parsing and tech.json matching. */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative, resolve, sep } from 'node:path';
import type { MiddlewareFinding } from '../../../core/src/advisory';
import techData from '../../../knowledge/tech.json';

interface TechEntry {
  id: string;
  name: string;
  category: string;
  layers: string[];
  kinds: string[];
  aliases: string[];
}
const TECH = (techData as { entries: TechEntry[] }).entries;
const BY_TOKEN = new Map<string, TechEntry>();
for (const entry of TECH) {
  for (const token of [entry.id, entry.name, ...entry.aliases]) {
    BY_TOKEN.set(token.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), entry);
  }
}

const IMAGE_ALIASES: Record<string, string> = {
  postgres: 'postgresql', postgresql: 'postgresql', 'postgres-alpine': 'postgresql',
  mongo: 'mongodb', mongodb: 'mongodb',
  'apache/kafka': 'kafka', 'confluentinc/cp-kafka': 'kafka', kafka: 'kafka',
  'quay.io/keycloak/keycloak': 'keycloak', keycloak: 'keycloak',
  'docker.io/library/redis': 'redis', 'redis/redis-stack': 'redis', redis: 'redis',
  'docker.io/library/nginx': 'nginx', nginx: 'nginx',
  'docker.io/library/traefik': 'traefik', traefik: 'traefik',
  'docker.io/library/rabbitmq': 'rabbitmq', rabbitmq: 'rabbitmq',
  'docker.io/library/elasticsearch': 'elasticsearch', elasticsearch: 'elasticsearch',
  'docker.io/library/node': 'nodejs', node: 'nodejs', nodejs: 'nodejs',
  'docker.io/library/python': 'python', python: 'python',
  'docker.io/library/mysql': 'mysql', mysql: 'mysql',
};

const isFile = (p: string) => { try { return statSync(p).isFile(); } catch { return false; } };
const rel = (root: string, p: string) => relative(root, p).split(sep).join('/');

export function loadTechIndex(): Map<string, TechEntry> {
  return BY_TOKEN;
}

function imageParts(image: string): { repo: string; tag: string | undefined; digest: string | undefined } {
  const value = image.trim().replace(/^["']|["']$/g, '');
  const at = value.indexOf('@');
  const digest = at >= 0 ? value.slice(at + 1) : undefined;
  const noDigest = at >= 0 ? value.slice(0, at) : value;
  const slash = noDigest.lastIndexOf('/');
  const colon = noDigest.indexOf(':', slash + 1);
  const repo = colon >= 0 ? noDigest.slice(0, colon) : noDigest;
  const tag = colon >= 0 ? noDigest.slice(colon + 1) : undefined;
  return { repo, tag, digest };
}

function techFor(repo: string): TechEntry | undefined {
  const full = repo.toLowerCase();
  const short = full.split('/').pop() ?? full;
  const alias = IMAGE_ALIASES[full] ?? IMAGE_ALIASES[short] ?? short;
  const direct = BY_TOKEN.get(alias.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  if (direct) return direct;
  // Try the last path segment against names/aliases after normalising.
  const candidates = [short, full.replace(/^docker\.io\/library\//, '')];
  for (const c of candidates) {
    const hit = BY_TOKEN.get(c.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    if (hit) return hit;
  }
  return undefined;
}

function makeFinding(image: string, sourceFile: string, service?: string): MiddlewareFinding {
  const { repo, tag, digest } = imageParts(image);
  const tech = techFor(repo);
  const version = digest ? `sha256:${digest.slice(0, 12)}` : tag;
  const pinned = Boolean(digest) || Boolean(tag && /\d+\.\d+\.\d+/.test(tag));
  return {
    ecosystem: 'Docker',
    name: tech?.id ?? repo,
    image,
    ...(version ? { version } : {}),
    ...(tech ? { tech_id: tech.id, layer: tech.layers[0] ?? 'platform', kind: tech.kinds[0] ?? 'service' } : { layer: 'platform', kind: 'service' }),
    ...(service ? { service } : {}),
    pinned,
    unpinned_tag: !pinned,
    sourceFile,
  };
}

/** Parse FROM instructions (build stages included) from a Dockerfile. */
export function parseDockerfile(text: string, sourceFile: string): MiddlewareFinding[] {
  const out: MiddlewareFinding[] = [];
  for (const line of text.split(/\r?\n/)) {
    const m = /^\s*FROM\s+(?:--\S+\s+)*([^\s]+)/i.exec(line);
    if (!m) continue;
    const image = m[1]!;
    if (/^\$|^scratch$/i.test(image)) continue;
    out.push(makeFinding(image, sourceFile));
  }
  return out;
}

/** Parse image references from a compose file, keeping the service name. */
export function parseCompose(text: string, sourceFile: string): MiddlewareFinding[] {
  const out: MiddlewareFinding[] = [];
  let inServices = false;
  let service = '';
  let serviceIndent = -1;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const indent = raw.match(/^\s*/)?.[0].length ?? 0;
    const line = raw.trim();
    if (indent === 0) {
      inServices = line === 'services:';
      service = '';
      serviceIndent = -1;
      continue;
    }
    if (!inServices) continue;
    if (serviceIndent < 0 && line.endsWith(':')) {
      service = line.slice(0, -1).trim();
      serviceIndent = indent;
      continue;
    }
    if (indent === serviceIndent && line.endsWith(':')) {
      service = line.slice(0, -1).trim();
      continue;
    }
    if (service && indent > serviceIndent && /^image:\s*/.test(line)) {
      const image = line.replace(/^image:\s*/, '').split(/\s+#/)[0]!.trim().replace(/^["']|["']$/g, '');
      if (image && !image.includes('${')) out.push(makeFinding(image, sourceFile, service));
    }
  }
  return out;
}

function findComposeFiles(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string, depth: number) => {
    if (depth > 3) return;
    let entries: string[];
    try { entries = readdirSync(dir); } catch { return; }
    for (const entry of entries) {
      if (entry === 'node_modules' || entry === '.git' || entry === 'dist' || entry === 'build' || entry === '.next') continue;
      const abs = join(dir, entry);
      let st; try { st = statSync(abs); } catch { continue; }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (/^docker-compose.*\.ya?ml$/i.test(entry)) out.push(abs);
    }
  };
  walk(root, 0);
  return out;
}

function findDockerfiles(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string, depth: number) => {
    if (depth > 3) return;
    let entries: string[];
    try { entries = readdirSync(dir); } catch { return; }
    for (const entry of entries) {
      if (entry === 'node_modules' || entry === '.git' || entry === 'dist' || entry === 'build' || entry === '.next') continue;
      const abs = join(dir, entry);
      let st; try { st = statSync(abs); } catch { continue; }
      if (st.isDirectory()) walk(abs, depth + 1);
      else if (/^Dockerfile(\..+)?$/i.test(entry)) out.push(abs);
    }
  };
  walk(root, 0);
  return out;
}

export function scanMiddleware(projectPath: string): MiddlewareFinding[] {
  const root = resolve(projectPath);
  const out: MiddlewareFinding[] = [];
  const dockerfiles = new Set(findDockerfiles(root));
  for (const file of ['Dockerfile', 'Dockerfile.prod', 'Dockerfile.dev']) {
    const abs = join(root, file);
    if (isFile(abs)) dockerfiles.add(abs);
  }
  for (const abs of dockerfiles) {
    out.push(...parseDockerfile(readFileSync(abs, 'utf8'), rel(root, abs)));
  }
  for (const abs of findComposeFiles(root)) {
    out.push(...parseCompose(readFileSync(abs, 'utf8'), rel(root, abs)));
  }
  // One row per source+image+service; keep the most specific service label.
  const seen = new Set<string>();
  return out.filter((f) => {
    const key = `${f.sourceFile}|${f.image}|${f.service ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function imageNameFromFinding(f: MiddlewareFinding): string {
  return basename(f.image.split('@')[0]!.split(':')[0]!);
}
