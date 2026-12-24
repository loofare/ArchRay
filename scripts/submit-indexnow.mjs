#!/usr/bin/env node
/**
 * Submit updated or added archray.dev URLs to IndexNow (incremental by default).
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs --urls https://archray.dev/,https://archray.dev/pro/ [--dry-run]
 *   node scripts/submit-indexnow.mjs --diff-sitemap /tmp/old-sitemap.xml [--dry-run]
 *   node scripts/submit-indexnow.mjs --all [--dry-run]
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const HOST = 'archray.dev';
const ORIGIN = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const argv = process.argv.slice(2);
const dryRun = argv.includes('--dry-run');
const submitAll = argv.includes('--all');

function flagValue(name) {
  const idx = argv.indexOf(name);
  if (idx === -1) return null;
  const val = argv[idx + 1];
  if (!val || val.startsWith('--')) {
    throw new Error(`${name} requires a value`);
  }
  return val;
}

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
  return { key: stem, keyLocation: `${ORIGIN}/${filename}` };
}

/** Parse `<loc>` -> `<lastmod>` map from a sitemap.xml string. */
function parseSitemapEntries(xml) {
  const entries = new Map();
  for (const match of xml.matchAll(/<url>\s*([\s\S]*?)<\/url>/g)) {
    const block = match[1];
    const locMatch = block.match(/<loc>\s*(https:\/\/archray\.dev[^<\s]*)\s*<\/loc>/);
    if (!locMatch) continue;
    const loc = locMatch[1].trim();
    const lastmodMatch = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/);
    entries.set(loc, lastmodMatch ? lastmodMatch[1].trim() : '');
  }
  return entries;
}

function normalizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const full = trimmed.startsWith('/') ? `${ORIGIN}${trimmed}` : trimmed;
  let parsed;
  try {
    parsed = new URL(full);
  } catch {
    throw new Error(`Invalid URL: ${trimmed}`);
  }
  if (parsed.protocol !== 'https:' || parsed.host !== HOST) {
    throw new Error(`IndexNow URL must belong to ${ORIGIN}: ${trimmed}`);
  }
  return parsed.toString();
}

function resolveTargetUrls() {
  const urlsArg = flagValue('--urls');
  const diffArg = flagValue('--diff-sitemap');

  if (!urlsArg && !diffArg && !submitAll) {
    throw new Error(
      'Refusing unparameterized full-site IndexNow blast. Pass --urls <u1,u2,...>, --diff-sitemap <old-sitemap.xml>, or explicit --all.',
    );
  }

  const selected = new Set();

  if (urlsArg) {
    for (const part of urlsArg.split(',')) {
      const normalized = normalizeUrl(part);
      if (normalized) selected.add(normalized);
    }
  }

  if (diffArg) {
    const oldXml = readFileSync(path.resolve(diffArg), 'utf8');
    const newXml = readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8');
    const oldMap = parseSitemapEntries(oldXml);
    const newMap = parseSitemapEntries(newXml);
    for (const [loc, lastmod] of newMap.entries()) {
      if (!oldMap.has(loc) || (lastmod && oldMap.get(loc) !== lastmod)) {
        selected.add(loc);
      }
    }
  }

  if (submitAll) {
    const newXml = readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8');
    for (const loc of parseSitemapEntries(newXml).keys()) {
      selected.add(loc);
    }
  }

  return [...selected];
}

async function main() {
  const { key, keyLocation } = loadIndexNowKey();
  const urlList = resolveTargetUrls();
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

  if (!urlList.length) {
    console.log('IndexNow: 0 changed URLs to submit.');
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
