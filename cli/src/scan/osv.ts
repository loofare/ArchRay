/** OSV batch client with a 24h on-disk cache and a strict offline mode. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import type { ScannedComponent } from '../../../core/src/advisory';
import type { OsvVuln } from './types';

const TTL = 24 * 60 * 60 * 1000;
const API = 'https://api.osv.dev/v1';

interface QueryHit { at: number; ids: string[] }
interface CacheFile {
  version: 2;
  updated_at: number;
  queries: Record<string, QueryHit>;
  details: Record<string, { at: number; data: OsvVuln | null }>;
}

export function osvCachePath(cacheDir?: string): string {
  return join(cacheDir ?? process.env.ARCHRAY_CACHE_DIR ?? join(homedir(), '.cache', 'archray'), 'osv-cache.json');
}

function emptyCache(): CacheFile {
  return { version: 2, updated_at: 0, queries: {}, details: {} };
}

export function readOsvCache(cacheDir?: string): CacheFile {
  const path = osvCachePath(cacheDir);
  if (!existsSync(path)) return emptyCache();
  try {
    const parsed = JSON.parse(readFileSync(path, 'utf8')) as CacheFile;
    if (parsed?.version !== 2) return emptyCache();
    return { version: 2, updated_at: parsed.updated_at ?? 0, queries: parsed.queries ?? {}, details: parsed.details ?? {} };
  } catch {
    return emptyCache();
  }
}

export function writeOsvCache(cache: CacheFile, cacheDir?: string): void {
  const path = osvCachePath(cacheDir);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(cache) + '\n');
}

const keyOf = (c: ScannedComponent) => `${c.ecosystem}:${c.name}@${c.version}`;

async function jsonFetch(url: string, init?: RequestInit): Promise<any> {
  const res = await fetch(url, init);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`OSV ${res.status} ${res.statusText}`);
  return res.json();
}

export interface OsvResult {
  entries: { component: ScannedComponent; ids: string[] }[];
  details: Map<string, OsvVuln>;
  cacheState: 'fresh' | 'stale' | 'offline' | 'missing';
  warnings: string[];
  queries: number;
}

/** Query OSV for supported ecosystems. Docker has no OSV ecosystem and is skipped. */
export async function queryOsv(
  components: ScannedComponent[],
  opts: { offline?: boolean; cacheDir?: string; includeDev?: boolean } = {},
): Promise<OsvResult> {
  const cache = readOsvCache(opts.cacheDir);
  const warnings: string[] = [];
  const supported = components.filter((c) =>
    c.version && c.version !== 'unknown' && (c.ecosystem === 'npm' || c.ecosystem === 'PyPI')
  );
  const skipped = components.filter((c) => c.ecosystem === 'Docker');
  if (skipped.length) warnings.push(`OSV 不接受 Docker 生态查询；${skipped.length} 个镜像条目仅做 unpinned/EOL 卫生检查。`);
  const entries: OsvResult['entries'] = [];
  const want = new Map<string, ScannedComponent>();
  for (const c of supported) {
    const key = keyOf(c);
    const hit = cache.queries[key];
    if (hit && (opts.offline || Date.now() - hit.at < TTL)) {
      entries.push({ component: c, ids: hit.ids });
    } else {
      want.set(key, c);
    }
  }
  let cacheState: OsvResult['cacheState'] = 'fresh';
  if (want.size) {
    if (opts.offline) {
      cacheState = 'offline';
      for (const c of want.values()) warnings.push(`离线缓存缺少 ${keyOf(c)}。`);
    } else {
      const list = [...want.values()];
      for (let i = 0; i < list.length; i += 400) {
        const chunk = list.slice(i, i + 400);
        try {
          const body = { queries: chunk.map((c) => ({ package: { ecosystem: c.ecosystem, name: c.name }, version: c.version })) };
          const data = await jsonFetch(`${API}/querybatch`, {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
          });
          const results: { vulns?: { id: string; modified?: string }[] }[] = data?.results ?? [];
          chunk.forEach((c, j) => {
            const ids = (results[j]?.vulns ?? []).map((v) => v.id);
            cache.queries[keyOf(c)] = { at: Date.now(), ids };
            entries.push({ component: c, ids });
          });
          cache.updated_at = Date.now();
          writeOsvCache(cache, opts.cacheDir);
        } catch (e: any) {
          cacheState = 'stale';
          warnings.push(`OSV 批量查询失败，使用已有缓存：${e.message}`);
          for (const c of chunk) {
            const hit = cache.queries[keyOf(c)];
            if (hit) entries.push({ component: c, ids: hit.ids });
            else warnings.push(`无缓存可回退：${keyOf(c)}`);
          }
        }
      }
    }
  } else if (!supported.length) {
    cacheState = 'missing';
  }
  const ids = [...new Set(entries.flatMap((e) => e.ids))];
  const details = new Map<string, OsvVuln>();
  for (const id of ids) {
    const hit = cache.details[id];
    if (hit && (opts.offline || Date.now() - hit.at < TTL)) {
      if (hit.data) details.set(id, hit.data);
      continue;
    }
    if (opts.offline) {
      if (hit?.data) details.set(id, hit.data);
      continue;
    }
    try {
      const data = await jsonFetch(`${API}/vulns/${encodeURIComponent(id)}`);
      cache.details[id] = { at: Date.now(), data: data ?? null };
      if (data) details.set(id, data);
    } catch (e: any) {
      warnings.push(`OSV 详情 ${id} 获取失败：${e.message}`);
    }
  }
  if (!opts.offline && ids.length) writeOsvCache(cache, opts.cacheDir);
  return { entries, details, cacheState, warnings, queries: want.size };
}

/* -------------------------------------------------------------- severity */

interface CvssMetrics { AV?: string; AC?: string; PR?: string; UI?: string; S?: string; C?: string; I?: string; A?: string }

export function cvss3Score(vector: string): number | null {
  const parts = vector.replace(/^CVSS:3\.[01]\//, '').split('/');
  const m: CvssMetrics = {};
  for (const part of parts) {
    const [k, v] = part.split(':');
    if (k && v) (m as any)[k] = v;
  }
  const AV = ({ N: 0.85, A: 0.62, L: 0.55, P: 0.2 } as Record<string, number>)[m.AV ?? ''];
  const AC = ({ L: 0.77, H: 0.44 } as Record<string, number>)[m.AC ?? ''];
  const UI = ({ N: 0.85, R: 0.62 } as Record<string, number>)[m.UI ?? ''];
  const scopeChanged = m.S === 'C';
  const PR = (scopeChanged
    ? ({ N: 0.85, L: 0.68, H: 0.5 } as Record<string, number>)
    : ({ N: 0.85, L: 0.62, H: 0.27 } as Record<string, number>))[m.PR ?? ''];
  const cia = (x?: string) => ({ H: 0.56, L: 0.22, N: 0 } as Record<string, number>)[x ?? ''] ?? 0;
  if (AV === undefined || AC === undefined || UI === undefined || PR === undefined) return null;
  const iss = 1 - (1 - cia(m.C)) * (1 - cia(m.I)) * (1 - cia(m.A));
  const impact = scopeChanged
    ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15)
    : 6.42 * iss;
  const exploit = 8.22 * AV * AC * PR * UI;
  const raw = impact <= 0 ? 0 : scopeChanged ? Math.min(1.08 * (impact + exploit), 10) : Math.min(impact + exploit, 10);
  return Math.ceil(raw * 10) / 10;
}

export function severityOf(vuln: OsvVuln): 'critical' | 'high' | 'medium' | 'low' | 'info' {
  const db = String(vuln.database_specific?.severity ?? '').toLowerCase();
  if (db === 'critical' || db === 'high' || db === 'medium' || db === 'low') return db;
  for (const s of vuln.severity ?? []) {
    if (s.score) {
      const score = /^CVSS:/.test(s.score) ? cvss3Score(s.score) : Number(s.score);
      if (score !== null && Number.isFinite(score)) {
        if (score >= 9) return 'critical';
        if (score >= 7) return 'high';
        if (score >= 4) return 'medium';
        return 'low';
      }
    }
  }
  return 'medium';
}

const AUTH_RE = /(authentication|authorization|auth) bypass|bypass(?:es)? (?:authentication|authorization)|improper (authentication|authorization)|signature (verification|forgery)|forged? signature|verif(?:y|ies|ication).{0,30}signature|session fixation|privilege escalation|tenant isolation|impersonat|token (validation|forgery)/i;
const RCE_RE = /remote code execution|arbitrary code execution|command injection|os command|\brce\b/i;

export function exploitClasses(vuln: OsvVuln): ('rce' | 'auth_bypass')[] {
  const text = `${vuln.summary ?? ''} ${(vuln.details ?? '').slice(0, 1200)}`;
  const out: ('rce' | 'auth_bypass')[] = [];
  if (AUTH_RE.test(text)) out.push('auth_bypass');
  if (RCE_RE.test(text)) out.push('rce');
  return out;
}

export function isAuthBypass(vuln: OsvVuln): boolean { return AUTH_RE.test(`${vuln.summary ?? ''} ${vuln.details ?? ''}`); }
export function isRce(vuln: OsvVuln): boolean { return RCE_RE.test(`${vuln.summary ?? ''} ${vuln.details ?? ''}`); }

export function affectedRange(vuln: OsvVuln, name: string): string {
  const ranges = (vuln.affected ?? []).filter((a) => a.package?.name?.toLowerCase() === name.toLowerCase());
  const out: string[] = [];
  for (const a of ranges) {
    for (const r of a.ranges ?? []) {
      const ev = (r.events ?? []).map((e) => e.fixed ? `<${e.fixed}` : e.introduced ? `>=${e.introduced}` : e.last_affected ? `<=${e.last_affected}` : '').filter(Boolean);
      if (ev.length) out.push(ev.join(' '));
    }
  }
  return out.join(', ') || '范围见上游公告';
}
