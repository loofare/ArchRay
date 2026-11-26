#!/usr/bin/env node
/**
 * Publish the generated JSON Schema documents at the URLs their `$id` claims.
 *
 * `npm run gen:schema` writes `schema/graph.schema.json` and `schema/view.schema.json`
 * at the repo root. Both declare `$id: https://archray.dev/schema/v2/*.json`, and the
 * published demo bundle links to those URLs, so they have to be served from the site
 * (and validated by scripts/check-seo.mjs) instead of 404ing.
 *
 * Run: node scripts/publish-schema.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'site', 'schema', 'v2');
const SOURCES = [
  ['graph.schema.json', 'graph.json'],
  ['view.schema.json', 'view.json']
];

mkdirSync(OUT_DIR, { recursive: true });

for (const [source, target] of SOURCES) {
  const raw = readFileSync(path.join(ROOT, 'schema', source), 'utf8');
  const doc = JSON.parse(raw);
  const expectedId = `https://archray.dev/schema/v2/${target}`;
  if (doc.$id !== expectedId) {
    throw new Error(`schema/${source}: $id is "${doc.$id}", expected "${expectedId}"`);
  }
  // Re-serialise so the published copy stays stable regardless of generator formatting.
  writeFileSync(path.join(OUT_DIR, target), `${JSON.stringify(doc, null, 2)}\n`);
  console.log(`publish-schema: schema/${source} → site/schema/v2/${target} (${(raw.length / 1024).toFixed(1)} KB)`);
}
