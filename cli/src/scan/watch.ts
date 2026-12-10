/**
 * `archray watch` / CI SBOM sync.
 *
 * Scan locally, strip every path and private package with sanitizeForHub(),
 * then send only the whitelisted component list to the hub guard API.
 */
import { basename, resolve } from 'node:path';
import { sanitizeForHub, type ScannedComponent } from '../../../core/src/advisory';
import type { ArchGraph } from '../../../core/src/schema';
import { scanDependencies } from './lockfiles';
import { scanMiddleware } from './middleware';
import { loadProjectGraph, mapScan } from './mapper';

export interface WatchWebhook { type: 'slack' | 'feishu' | 'dingtalk' | 'generic'; url: string }

export interface WatchOptions {
  hubUrl?: string;
  apiKey?: string;
  name?: string;
  projectId?: string;
  privacyMode?: 'standard' | 'strict';
  emails?: string[];
  webhooks?: WatchWebhook[];
  p0Instant?: boolean;
  p1Weekly?: boolean;
  monthlyCleanReport?: boolean;
  dryRun?: boolean;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export interface WatchPayload {
  project_id?: string;
  name: string;
  privacy_mode: 'standard' | 'strict';
  components: ReturnType<typeof sanitizeForHub>;
  notify: {
    emails: string[];
    webhooks?: WatchWebhook[];
    p0_instant: boolean;
    p1_weekly: boolean;
    monthly_clean_report: boolean;
  };
}

export interface WatchResult {
  payload: WatchPayload;
  dryRun: boolean;
  hubUrl?: string;
  status?: number;
  projectId?: string;
  components: number;
  middleware: number;
  warnings: string[];
  graphSource: 'existing' | 'skeleton';
}

function middlewareComponents(scan: Awaited<ReturnType<typeof scanDependencies>>, graph: ArchGraph): ScannedComponent[] {
  const out: ScannedComponent[] = [];
  for (const mw of scan.middleware) {
    if (!mw.pinned || !mw.version) continue;
    const id = mw.tech_id ?? mw.name;
    out.push({
      ecosystem: 'Docker',
      name: id,
      version: mw.version,
      scope: 'production',
      direct: true,
      sourceFile: mw.sourceFile,
      moduleIds: [],
      layerCategories: mw.layer ? [mw.layer] : [],
      attribution: 'middleware',
    });
  }
  return out;
}

export async function watchProject(projectPath: string, opts: WatchOptions = {}): Promise<WatchResult> {
  const root = resolve(projectPath);
  const privacyMode = opts.privacyMode === 'strict' ? 'strict' : 'standard';
  const scan = await scanDependencies(root);
  scan.middleware = scanMiddleware(root);
  const loaded = loadProjectGraph(root, scan);
  const mapped = mapScan(loaded.graph, scan, root);
  const merged = [...mapped.components, ...middlewareComponents(scan, loaded.graph)];
  const components = sanitizeForHub(merged, loaded.graph, privacyMode);
  const payload: WatchPayload = {
    ...(opts.projectId ? { project_id: opts.projectId } : {}),
    name: opts.name ?? basename(root),
    privacy_mode: privacyMode,
    components,
    notify: {
      emails: opts.emails ?? [],
      ...(opts.webhooks?.length ? { webhooks: opts.webhooks } : {}),
      p0_instant: Boolean(opts.p0Instant),
      p1_weekly: Boolean(opts.p1Weekly ?? true),
      monthly_clean_report: Boolean(opts.monthlyCleanReport ?? true),
    },
  };
  const warnings = [...scan.warnings];
  if (opts.dryRun) {
    return {
      payload, dryRun: true, components: components.length, middleware: scan.middleware.length,
      warnings, graphSource: loaded.source,
    };
  }
  const hubUrl = (opts.hubUrl ?? process.env.ARCHRAY_HUB_URL ?? '').replace(/\/+$/, '');
  const apiKey = opts.apiKey ?? process.env.ARCHRAY_API_KEY;
  if (!hubUrl) throw new Error('watch needs --hub <url> or ARCHRAY_HUB_URL (use --dry-run to inspect locally)');
  if (!apiKey) throw new Error('watch needs --api-key <key> or ARCHRAY_API_KEY');
  const fetchImpl = opts.fetchImpl ?? fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(1000, opts.timeoutMs ?? 20_000));
  try {
    const res = await fetchImpl(`${hubUrl}/v1/guard/projects`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Hub sync failed: HTTP ${res.status} ${text.slice(0, 400)}`);
    let projectId: string | undefined;
    try {
      const body = JSON.parse(text) as { project?: { project_id?: string } };
      projectId = body.project?.project_id;
    } catch { /* response body is optional for id */ }
    return {
      payload, dryRun: false, hubUrl, status: res.status, ...(projectId ? { projectId } : {}),
      components: components.length, middleware: scan.middleware.length, warnings, graphSource: loaded.source,
    };
  } finally { clearTimeout(timer); }
}
