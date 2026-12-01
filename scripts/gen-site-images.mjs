#!/usr/bin/env node
/**
 * Publish optimized WebP screenshots and SVG diagrams into site/images/.
 * Run: node scripts/gen-site-images.mjs
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_ASSETS = path.join(ROOT, 'docs', 'assets', 'readme');
const SRC_SHOTS = path.join(SRC_ASSETS, 'screenshots');
const OUT_DIR = path.join(ROOT, 'site', 'images');

const SHOTS = [
  'demo-3d-en',
  'demo-3d-zh',
  'demo-2d-en',
  'demo-2d-zh',
  'demo-health-en',
  'demo-health-zh',
  'demo-replace-en',
  'demo-replace-zh'
];

const SVGS = [
  'pipeline-en-light.svg',
  'pipeline-zh-light.svg',
  'layers-en-light.svg',
  'layers-zh-light.svg'
];

function findCwebp() {
  for (const candidate of ['/opt/homebrew/bin/cwebp', '/usr/local/bin/cwebp', 'cwebp']) {
    try {
      execFileSync(candidate, ['-version'], { stdio: 'ignore' });
      return candidate;
    } catch {
      // try next
    }
  }
  return null;
}

mkdirSync(OUT_DIR, { recursive: true });
const cwebp = findCwebp();
let converted = 0;
let skipped = 0;

for (const name of SHOTS) {
  const src = path.join(SRC_SHOTS, `${name}.png`);
  const dst = path.join(OUT_DIR, `${name}.webp`);
  if (!existsSync(src)) {
    throw new Error(`Missing source screenshot: ${src}`);
  }
  if (!cwebp) {
    if (existsSync(dst)) {
      skipped += 1;
      continue;
    }
    throw new Error(`cwebp not found on PATH and ${dst} does not exist`);
  }
  execFileSync(cwebp, ['-quiet', '-q', '82', src, '-o', dst], { stdio: 'inherit' });
  const bytes = statSync(dst).size;
  console.log(`gen-site-images: ${name}.webp (${(bytes / 1024).toFixed(1)} KB)`);
  converted += 1;
}

for (const svg of SVGS) {
  const src = path.join(SRC_ASSETS, svg);
  const dst = path.join(OUT_DIR, svg);
  if (!existsSync(src)) {
    throw new Error(`Missing source SVG: ${src}`);
  }
  copyFileSync(src, dst);
  const bytes = statSync(dst).size;
  console.log(`gen-site-images: ${svg} (${(bytes / 1024).toFixed(1)} KB)`);
}

console.log(`gen-site-images: OK (${converted} WebP converted, ${skipped} skipped, ${SVGS.length} SVGs copied)`);
