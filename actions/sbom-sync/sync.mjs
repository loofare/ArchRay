#!/usr/bin/env node
/**
 * Composite Action helper: invoke `archray watch --json` and expose outputs.
 * Zero dependencies; the repository CLI does the scan and sanitisation.
 */
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const cli = process.env.ARCHRAY_CLI_PATH
  ? resolve(process.env.ARCHRAY_CLI_PATH)
  : resolve(ROOT, 'cli/bin/archray.mjs');

const env = process.env;
const hub = env.ARCHRAY_ACTION_HUB_URL || 'https://mcp.archray.dev';
const apiKey = env.ARCHRAY_ACTION_API_KEY || '';
const projectPath = env.ARCHRAY_ACTION_PROJECT_PATH || '.';
const projectName = env.ARCHRAY_ACTION_PROJECT_NAME || env.GITHUB_REPOSITORY || 'project';
const privacy = env.ARCHRAY_ACTION_PRIVACY_MODE || 'standard';
const emails = env.ARCHRAY_ACTION_EMAILS || '';
const dryRun = String(env.ARCHRAY_ACTION_DRY_RUN || 'false').toLowerCase() === 'true';

if (!existsSync(cli)) {
  console.error(`archray CLI not found at ${cli}. Set ARCHRAY_CLI_PATH.`);
  process.exit(2);
}
if (!apiKey && !dryRun) {
  console.error('ARCHRAY_ACTION_API_KEY is required (use a repository secret).');
  process.exit(2);
}

const args = [cli, 'watch', projectPath, '--hub', hub, '--name', projectName, '--privacy', privacy, '--json'];
if (emails) args.push('--email', emails);
if (dryRun) args.push('--dry-run');

const result = spawnSync(process.execPath, args, {
  encoding: 'utf8',
  env: { ...env, ARCHRAY_HUB_URL: hub, ...(apiKey ? { ARCHRAY_API_KEY: apiKey } : {}) },
  timeout: 120_000,
});
if (result.stderr) process.stderr.write(result.stderr);
if (result.error) {
  console.error(`archray watch failed: ${result.error.message}`);
  process.exit(2);
}
if (result.status !== 0) {
  console.error(result.stdout?.trim() || `archray watch exited ${result.status}`);
  process.exit(result.status ?? 2);
}

let parsed;
try { parsed = JSON.parse(result.stdout); } catch {
  console.error('archray watch did not return JSON. Run with an up-to-date CLI.');
  process.exit(2);
}
const components = parsed.components ?? parsed.payload?.components?.length ?? 0;
const projectId = parsed.projectId ?? parsed.payload?.project_id ?? '';
console.log(`ArchRay SBOM sync: ${components} component(s)${dryRun ? ' (dry run)' : ''}`);
if (projectId) console.log(`project: ${projectId}`);
if (parsed.warnings?.length) console.log(`warnings: ${parsed.warnings.length}`);

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `components-synced=${components}\nproject-id=${projectId}\n`);
}
