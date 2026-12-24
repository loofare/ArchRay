import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { BUNDLED_BASELINE_INTEL, resolveIntelSession } from '../../cli/src/scan/license';

const dirs: string[] = [];
function tempCache(): string {
  const dir = mkdtempSync(join(tmpdir(), 'archray-lic-'));
  dirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

describe('CLI license verification and 72-hour offline grace cache', () => {
  it('uses free_baseline when no API key is provided', async () => {
    const res = await resolveIntelSession({ apiKey: '', cacheDir: tempCache() });
    expect(res.tier).toBe('free');
    expect(res.mode).toBe('free_baseline');
    expect(res.intel.version).toBe(BUNDLED_BASELINE_INTEL.version);
  });

  it('caches fresh cloud intel on valid Pro key, supports 72h offline grace, and expires after 72h', async () => {
    const cacheDir = tempCache();
    const secretKey = 'ark_test_pro_key_0123456789abcdef';
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.endsWith('/v1/license/verify')) {
        return new Response(JSON.stringify({
          valid: true,
          tier: 'pro',
          plan: 'pro',
          grace_hours: 72,
          snapshot_version: '2026-12-19T00:00:00Z',
        }), { status: 200 });
      }
      if (url.endsWith('/v1/intel/snapshot')) {
        return new Response(JSON.stringify({
          schema_version: '1.0',
          tier: 'pro',
          plan: 'pro',
          snapshot_version: '2026-12-19T00:00:00Z',
          advisories: [],
          mcp_poison_rules: {
            version: '2026-12-19',
            blocked_packages: [{ ecosystem: 'npm', name: 'fresh-cloud-malware', reason: 'Cloud intel hit' }],
            suspicious_domains: ['evil-cloud-sink.example'],
          },
        }), { status: 200 });
      }
      return new Response('{}', { status: 404 });
    };

    const t0 = new Date('2026-12-19T00:00:00Z');
    const fresh = await resolveIntelSession({ apiKey: secretKey, cacheDir, fetchImpl: mockFetch, now: t0 });
    expect(fresh.tier).toBe('pro');
    expect(fresh.mode).toBe('cloud_fresh');
    expect(fresh.intel.blocked_packages.some((p) => p.name === 'fresh-cloud-malware')).toBe(true);

    // Ensure plaintext API key is NEVER written to disk cache
    const rawCache = readFileSync(join(cacheDir, 'intel-cache.json'), 'utf8');
    expect(rawCache).not.toContain(secretKey);

    // Within 72h offline (e.g. +48h): hub unreachable -> offline_grace preserves cloud intel
    const t48 = new Date('2026-12-21T00:00:00Z');
    const graced = await resolveIntelSession({
      apiKey: secretKey,
      cacheDir,
      fetchImpl: async () => { throw new Error('ECONNREFUSED'); },
      now: t48,
    });
    expect(graced.tier).toBe('pro');
    expect(graced.mode).toBe('offline_grace');
    expect(graced.grace_remaining_hours).toBe(24);
    expect(graced.intel.blocked_packages.some((p) => p.name === 'fresh-cloud-malware')).toBe(true);

    // Past 72h offline (+73h): expires back to free_baseline
    const t73 = new Date('2026-12-22T01:00:00Z');
    const expired = await resolveIntelSession({
      apiKey: secretKey,
      cacheDir,
      offline: true,
      now: t73,
    });
    expect(expired.tier).toBe('free');
    expect(expired.mode).toBe('free_baseline');
    expect(expired.warnings.join(' ')).toContain('72h');
  });

  it('never grants offline grace when hub rejects an invalid key with 401', async () => {
    const cacheDir = tempCache();
    const res = await resolveIntelSession({
      apiKey: 'ark_invalid',
      cacheDir,
      fetchImpl: async () => new Response(JSON.stringify({ valid: false, error: 'invalid_api_key' }), { status: 401 }),
    });
    expect(res.tier).toBe('free');
    expect(res.mode).toBe('free_baseline');
    expect(res.warnings.join(' ')).toContain('401');
  });
});
