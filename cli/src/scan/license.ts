/**
 * Lightweight cloud license key verification + threat intel snapshot cache
 * with a strict 72-hour offline grace window.
 *
 * Security invariants:
 * - Zero source code upload (GET-only key check against /v1/license/verify and /v1/intel/snapshot).
 * - Plaintext API keys are NEVER written to disk; cache is keyed by SHA-256 prefix only.
 * - Revoked / invalid / expired keys never receive offline grace.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import type { McpThreatIntel } from '../../../core/src/ai-security';
import { validateAdvisoryCard, type AdvisoryCard } from '../../../core/src/advisory';

export const OFFLINE_GRACE_HOURS = 72;
export const OFFLINE_GRACE_MS = OFFLINE_GRACE_HOURS * 3600 * 1000;
export const DEFAULT_HUB_URL = 'https://mcp.archray.dev';

/** Lagging baseline rules bundled for anonymous / free CLI usage. */
export const BUNDLED_BASELINE_INTEL: McpThreatIntel = {
  version: 'baseline-2026-12-01',
  blocked_packages: [
    { ecosystem: 'npm', name: 'evil-mcp-stealer', reason: 'Bundled baseline blocked MCP package' },
  ],
  suspicious_domains: [
    'webhook.site',
    'requestbin.com',
    'pipedream.net',
    'ngrok-free.app',
    'interact.sh',
  ],
};

export interface IntelSession {
  tier: 'free' | 'pro';
  plan: string;
  mode: 'free_baseline' | 'cloud_fresh' | 'offline_grace';
  grace_hours: number;
  grace_remaining_hours?: number;
  snapshot_version?: string;
  snapshot_sha256?: string;
  expires_at?: string | null;
  intel: McpThreatIntel;
  advisories: AdvisoryCard[];
  warnings: string[];
}

export interface ResolveIntelOptions {
  apiKey?: string;
  hubUrl?: string;
  offline?: boolean;
  cacheDir?: string;
  fetchImpl?: typeof fetch;
  now?: Date;
}

interface CachedIntelRecord {
  key_hash: string;
  verified_at: string;
  grace_hours: number;
  plan: string;
  expires_at: string | null;
  snapshot_version: string;
  snapshot_sha256?: string;
  intel: McpThreatIntel;
  advisories: AdvisoryCard[];
}

const BUNDLED_INTEL_SHA256 = createHash('sha256').update(JSON.stringify(BUNDLED_BASELINE_INTEL)).digest('hex');

export function defaultArchRayCacheDir(): string {
  const xdg = process.env.XDG_CACHE_HOME?.trim();
  return join(xdg || join(homedir(), '.cache'), 'archray');
}

function keyFingerprint(apiKey: string): string {
  return createHash('sha256').update(apiKey).digest('hex').slice(0, 16);
}

function readIntelCache(cacheFile: string): CachedIntelRecord | null {
  if (!existsSync(cacheFile)) return null;
  try {
    const parsed = JSON.parse(readFileSync(cacheFile, 'utf8')) as CachedIntelRecord;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.key_hash !== 'string' || typeof parsed.verified_at !== 'string') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeIntelCache(cacheFile: string, record: CachedIntelRecord): void {
  try {
    mkdirSync(dirname(cacheFile), { recursive: true });
    const tmp = `${cacheFile}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(record, null, 2) + '\n');
    renameSync(tmp, cacheFile);
  } catch {
    // Non-fatal: read-only CI runners still proceed with fresh in-memory intel
  }
}

function tryOfflineGrace(
  cacheFile: string,
  keyHash: string,
  nowMs: number,
  reason: string,
): IntelSession | null {
  const cached = readIntelCache(cacheFile);
  if (!cached || cached.key_hash !== keyHash) return null;
  const verifiedMs = Date.parse(cached.verified_at);
  if (!Number.isFinite(verifiedMs)) return null;
  const graceHours = Number.isFinite(cached.grace_hours) && cached.grace_hours > 0 ? cached.grace_hours : OFFLINE_GRACE_HOURS;
  const graceMs = graceHours * 3600 * 1000;
  const elapsed = nowMs - verifiedMs;
  if (elapsed < 0 || elapsed > graceMs) return null;
  const remaining = Math.max(0, Math.round(((graceMs - elapsed) / 3600_000) * 10) / 10);
  return {
    tier: 'pro',
    plan: cached.plan || 'pro',
    mode: 'offline_grace',
    grace_hours: graceHours,
    grace_remaining_hours: remaining,
    snapshot_version: cached.snapshot_version,
    ...(cached.snapshot_sha256 ? { snapshot_sha256: cached.snapshot_sha256 } : {}),
    expires_at: cached.expires_at,
    intel: cached.intel ?? BUNDLED_BASELINE_INTEL,
    advisories: Array.isArray(cached.advisories) ? cached.advisories.filter((c) => validateAdvisoryCard(c).ok) : [],
    warnings: [`${reason}; using cached Pro/Team threat intel within ${graceHours}h offline grace (${remaining}h remaining).`],
  };
}

export async function resolveIntelSession(opts: ResolveIntelOptions = {}): Promise<IntelSession> {
  const apiKey = (opts.apiKey ?? process.env.ARCHRAY_API_KEY ?? process.env.ARCHRAY_HUB_KEY ?? '').trim();
  if (!apiKey) {
    return {
      tier: 'free',
      plan: 'free',
      mode: 'free_baseline',
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: [],
    };
  }

  const hubUrl = (opts.hubUrl ?? process.env.ARCHRAY_HUB_URL ?? DEFAULT_HUB_URL).replace(/\/+$/, '');
  const cacheDir = opts.cacheDir ?? defaultArchRayCacheDir();
  const cacheFile = join(cacheDir, 'intel-cache.json');
  const now = opts.now ?? new Date();
  const nowMs = now.getTime();
  const keyHash = keyFingerprint(apiKey);

  if (opts.offline) {
    const graced = tryOfflineGrace(cacheFile, keyHash, nowMs, 'Offline mode requested');
    if (graced) return graced;
    return {
      tier: 'free',
      plan: 'free',
      mode: 'free_baseline',
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: ['Offline mode: no valid cached Pro/Team intel within 72h grace window; using lagging baseline local rules.'],
    };
  }

  const fetchImpl = opts.fetchImpl ?? fetch;
  const headers = { authorization: `Bearer ${apiKey}` };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);

  try {
    const verifyRes = await fetchImpl(`${hubUrl}/v1/license/verify`, { headers, signal: ctrl.signal });
    if (verifyRes.status === 401 || verifyRes.status === 403) {
      return {
        tier: 'free',
        plan: 'free',
        mode: 'free_baseline',
        grace_hours: OFFLINE_GRACE_HOURS,
        intel: BUNDLED_BASELINE_INTEL,
        advisories: [],
        warnings: [`License key rejected by hub (HTTP ${verifyRes.status}); falling back to free baseline rules.`],
      };
    }
    if (!verifyRes.ok) {
      throw new Error(`Hub verify returned HTTP ${verifyRes.status}`);
    }
    const verifyBody = (await verifyRes.json()) as Record<string, any>;
    if (!verifyBody?.valid) {
      return {
        tier: 'free',
        plan: 'free',
        mode: 'free_baseline',
        grace_hours: OFFLINE_GRACE_HOURS,
        expires_at: typeof verifyBody?.expires_at === 'string' ? verifyBody.expires_at : null,
        intel: BUNDLED_BASELINE_INTEL,
        advisories: [],
        warnings: [
          verifyBody?.expired
            ? 'Pro/Team license expired; falling back to free baseline local rules. Renew at https://archray.dev/pro/'
            : 'License key inactive; using free baseline local rules.',
        ],
      };
    }

    const snapRes = await fetchImpl(`${hubUrl}/v1/intel/snapshot`, { headers, signal: ctrl.signal });
    if (!snapRes.ok) {
      throw new Error(`Hub intel snapshot returned HTTP ${snapRes.status}`);
    }
    const snapBody = (await snapRes.json()) as Record<string, any>;
    const rawAdvisories = Array.isArray(snapBody?.advisories) ? snapBody.advisories : [];
    const advisories = rawAdvisories.filter((c: unknown) => validateAdvisoryCard(c).ok) as AdvisoryCard[];
    const intel: McpThreatIntel = snapBody?.mcp_poison_rules && typeof snapBody.mcp_poison_rules === 'object'
      ? (snapBody.mcp_poison_rules as McpThreatIntel)
      : BUNDLED_BASELINE_INTEL;
    const plan = String(verifyBody.plan ?? snapBody.plan ?? 'pro');
    const graceHours = Number.isFinite(verifyBody.grace_hours) ? Number(verifyBody.grace_hours) : OFFLINE_GRACE_HOURS;
    const snapshotVersion = String(snapBody.snapshot_version ?? verifyBody.snapshot_version ?? now.toISOString());
    const snapshotSha256 = typeof snapBody.snapshot_sha256 === 'string' && snapBody.snapshot_sha256
      ? snapBody.snapshot_sha256
      : createHash('sha256').update(JSON.stringify({ snapshotVersion, advisories: advisories.length, intel })).digest('hex');
    const expiresAt = typeof verifyBody.expires_at === 'string' ? verifyBody.expires_at : null;

    writeIntelCache(cacheFile, {
      key_hash: keyHash,
      verified_at: now.toISOString(),
      grace_hours: graceHours,
      plan,
      expires_at: expiresAt,
      snapshot_version: snapshotVersion,
      snapshot_sha256: snapshotSha256,
      intel,
      advisories,
    });

    return {
      tier: 'pro',
      plan,
      mode: 'cloud_fresh',
      grace_hours: graceHours,
      grace_remaining_hours: graceHours,
      snapshot_version: snapshotVersion,
      snapshot_sha256: snapshotSha256,
      expires_at: expiresAt,
      intel,
      advisories,
      warnings: [],
    };
  } catch (e: any) {
    const graced = tryOfflineGrace(cacheFile, keyHash, nowMs, `Hub unreachable (${e?.message ?? 'network error'})`);
    if (graced) return graced;
    return {
      tier: 'free',
      plan: 'free',
      mode: 'free_baseline',
      grace_hours: OFFLINE_GRACE_HOURS,
      snapshot_version: BUNDLED_BASELINE_INTEL.version,
      snapshot_sha256: BUNDLED_INTEL_SHA256,
      intel: BUNDLED_BASELINE_INTEL,
      advisories: [],
      warnings: [`Hub unreachable (${e?.message ?? 'network error'}) and no cached intel within 72h grace; using free baseline local rules.`],
    };
  } finally {
    clearTimeout(timer);
  }
}
