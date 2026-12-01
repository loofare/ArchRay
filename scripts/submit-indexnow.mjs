#!/usr/bin/env node
/**
 * Submit all sitemap.xml URLs for archray.dev to IndexNow.
 * Usage: node scripts/submit-indexnow.mjs [--dry-run]
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const HOST = 'archray.dev';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const dryRun = process.argv.includes('--dry-run');

/** Locate and validate the single 32-hex IndexNow verification key file in site/. */
function loadIndexNowKey() {
  const matches = readdirSync(SITE).filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 IndexNow key file (<32-hex>.txt) in site/, found ${matches.length}: ${matches.join(', ')}`);
  }
  const filename = matches[0];
  const stem = filename.slice(0, -4);
  const content = readFileSync(path.join(SITE, filename), 'utf8').trim();
  if (content !== stem) {
    throw new Error(`IndexNow key file content mismatch in ${filename}: expected "${stem}", got "${content}"`);
  }
  return { key: stem, keyLocation: `https://${HOST}/${filename}` };
}

/** Extract unique canonical URLs from site/sitemap.xml. */
function loadSitemapUrls() {
  const xml = readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8');
  const seen = new Set();
  for (const match of xml.matchAll(/<loc>\s*(https:\/\/archray\.dev[^<\s]*)\s*<\/loc>/g)) {
    seen.add(match[1].trim());
  }
  const urls = [...seen];
  if (!urls.length) {
    throw new Error('No https://archray.dev URLs found in site/sitemap.xml');
  }
  return urls;
}

async function main() {
  const { key, keyLocation } = loadIndexNowKey();
  const urlList = loadSitemapUrls();
  const payload = {
    host: HOST,
    key,
    keyLocation,
    urlList,
  };

  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const body = (await res.text()).trim();
  console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs)${body ? ` — ${body}` : ''}`);
  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`submit-indexnow failed: ${err.message}`);
  process.exit(1);
});
