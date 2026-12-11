#!/usr/bin/env node
/**
 * Comprehensive SEO + GEO integrity check across site/ and worker.mjs.
 * Run: node scripts/check-seo.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const ORIGIN = 'https://archray.dev';
const failures = [];

function fail(msg) {
  failures.push(msg);
}

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function urlForFile(filePath) {
  const rel = path.relative(SITE, filePath).replaceAll(path.sep, '/');
  if (rel === 'index.html') return `${ORIGIN}/`;
  if (rel === 'demo.html') return `${ORIGIN}/demo`;
  if (rel.endsWith('/index.html')) return `${ORIGIN}/${rel.slice(0, -'index.html'.length)}`;
  return `${ORIGIN}/${rel}`;
}

function unescapeAttr(s) {
  return s
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

function parseTagAttributes(tag) {
  const attrs = {};
  for (const m of tag.matchAll(/\b([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)) {
    const k = m[1].toLowerCase();
    const v = m[2] ?? m[3] ?? '';
    attrs[k] = unescapeAttr(v.trim());
  }
  return attrs;
}

function resolveInternalTarget(rawRef) {
  const clean = unescapeAttr(rawRef.split('#')[0].split('?')[0]);
  if (!clean.startsWith('/')) return true;
  if (clean === '/') return existsSync(path.join(SITE, 'index.html'));
  if (clean === '/demo') return existsSync(path.join(SITE, 'demo.html'));
  const rel = clean.slice(1);
  if (clean.endsWith('/')) return existsSync(path.join(SITE, rel, 'index.html'));
  return existsSync(path.join(SITE, rel)) || existsSync(path.join(SITE, `${rel}.html`)) || existsSync(path.join(SITE, rel, 'index.html'));
}

function checkDanglingIds(doc, rel) {
  const nodes = Array.isArray(doc['@graph']) ? doc['@graph'] : [doc];
  const defined = new Set();
  const referenced = new Set();
  function walk(val) {
    if (Array.isArray(val)) {
      for (const item of val) walk(item);
      return;
    }
    if (!val || typeof val !== 'object') return;
    const keys = Object.keys(val);
    if (keys.length === 1 && keys[0] === '@id') {
      referenced.add(val['@id']);
      return;
    }
    if (typeof val['@id'] === 'string') defined.add(val['@id']);
    for (const [k, v] of Object.entries(val)) {
      if (k !== '@id') walk(v);
    }
  }
  for (const node of nodes) walk(node);
  for (const id of referenced) {
    if (!defined.has(id)) fail(`${rel}: JSON-LD dangling @id reference "${id}"`);
  }
}

// 1. Check required GEO, feed, image & technical SEO files
const REQUIRED_FILES = [
  'robots.txt',
  'sitemap.xml',
  'feed.xml',
  'zh/feed.xml',
  'llms.txt',
  'llms-full.txt',
  'llms-zh.txt',
  '_headers',
  '_redirects',
  'manifest.webmanifest',
  '404.html',
  'baidu_verify_codeva-h6EAOgEYFS.html',
  'share.png',
  'share-en.png',
  'favicon.svg',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'schema/v2/graph.json',
  'schema/v2/view.json',
  'images/demo-3d-en.webp',
  'images/demo-3d-zh.webp',
  'images/demo-2d-en.webp',
  'images/demo-2d-zh.webp',
  'images/demo-health-en.webp',
  'images/demo-health-zh.webp',
  'images/demo-replace-en.webp',
  'images/demo-replace-zh.webp',
  'images/pipeline-en-light.svg',
  'images/pipeline-zh-light.svg',
  'images/layers-en-light.svg',
  'images/layers-zh-light.svg'
];
for (const reqFile of REQUIRED_FILES) {
  if (!existsSync(path.join(SITE, reqFile))) fail(`Missing required site file: site/${reqFile}`);
}

// Published schema documents must stay in sync with the generated sources.
for (const [src, pub] of [['graph.schema.json', 'schema/v2/graph.json'], ['view.schema.json', 'schema/v2/view.json']]) {
  const srcPath = path.join(ROOT, 'schema', src);
  const pubPath = path.join(SITE, pub);
  if (existsSync(srcPath) && existsSync(pubPath)) {
    const a = JSON.parse(readFileSync(srcPath, 'utf8'));
    const b = JSON.parse(readFileSync(pubPath, 'utf8'));
    if (JSON.stringify(a) !== JSON.stringify(b)) fail(`site/${pub} is stale — run \`npm run gen:site-schema\``);
    if (b.$id !== `${ORIGIN}/${pub}`) fail(`site/${pub}: $id "${b.$id}" does not match its published URL`);
  }
}

if (existsSync(path.join(SITE, 'en', 'index.html'))) {
  fail('Deprecated site/en/index.html still exists — remove it so /en/ uses HTTP 301 _redirects.');
}

const redirects = existsSync(path.join(SITE, '_redirects')) ? readFileSync(path.join(SITE, '_redirects'), 'utf8') : '';
if (!/\/en\s+\/\s+301/.test(redirects) || !/\/en\/\s+\/\s+301/.test(redirects)) {
  fail('site/_redirects missing 301 rules for /en and /en/.');
}

const headersTxt = existsSync(path.join(SITE, '_headers')) ? readFileSync(path.join(SITE, '_headers'), 'utf8') : '';
if (!/Strict-Transport-Security:\s*max-age=\d+/i.test(headersTxt)) {
  fail('site/_headers missing Strict-Transport-Security (HSTS) for https canonicalisation.');
}
if (!/^\/assets\/\*/m.test(headersTxt) || !/immutable/.test(headersTxt)) {
  fail('site/_headers missing immutable cache policy for /assets/*.');
}
for (const hdrSection of ['/images/*', '/feed.xml', '/zh/feed.xml', '/changelog/*', '/zh/changelog/*']) {
  if (!headersTxt.includes(hdrSection)) fail(`site/_headers missing section for ${hdrSection}`);
}

// Scheme/host/alias canonicalisation, 307->301 upgrade, and preview noindex live in worker.mjs.
const wranglerCfg = readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8');
if (!/"binding"\s*:\s*"ASSETS"/.test(wranglerCfg)) fail('wrangler.jsonc missing the ASSETS binding required by worker.mjs.');
if (!/"run_worker_first"\s*:\s*true/.test(wranglerCfg)) fail('wrangler.jsonc must set run_worker_first so http→https and www→apex redirects run.');
const workerSrc = existsSync(path.join(ROOT, 'worker.mjs')) ? readFileSync(path.join(ROOT, 'worker.mjs'), 'utf8') : '';
if (!workerSrc) {
  fail('worker.mjs missing — http/http-www requests would be served as duplicate 200s.');
} else {
  const mod = await import(path.join(ROOT, 'worker.mjs'));
  for (const [input, expected] of [
    ['http://archray.dev/zh/?a=1', 'https://archray.dev/zh/?a=1'],
    ['http://www.archray.dev/demo', 'https://archray.dev/demo'],
    ['https://www.archray.dev/x?y=2', 'https://archray.dev/x?y=2'],
    ['https://archray.dev/index.html', 'https://archray.dev/'],
    ['https://archray.dev/zh/index.html', 'https://archray.dev/zh/'],
    ['https://archray.dev/demo.html', 'https://archray.dev/demo'],
    ['https://archray.dev/demo/', 'https://archray.dev/demo'],
    ['https://archray.dev/en/', 'https://archray.dev/'],
    ['https://archray.dev/compare', 'https://archray.dev/compare/mermaid-structurizr-eraser/'],
    ['https://archray.dev/ja', 'https://archray.dev/ja/'],
    ['https://archray.dev/ko/pro', 'https://archray.dev/ko/pro/'],
    ['https://archray.dev/de/advisories', 'https://archray.dev/de/advisories/'],
    ['https://archray.dev/es/', null],
    ['http://www.archray.dev/zh/demo', 'https://archray.dev/demo?locale=zh-CN'],
    ['https://archray.dev/', null],
    ['https://staging.archray.dev/demo', null],
    ['https://archray-web.preview.workers.dev/', null]
  ]) {
    const got = mod.canonicalLocation(new URL(input));
    if (got !== expected) fail(`worker.mjs canonicalLocation(${input}) = ${got}, expected ${expected}`);
  }

  const mockEnv = {
    ASSETS: {
      fetch: async (req) => {
        const p = new URL(req.url).pathname;
        if (p === '/guides') return new Response(null, { status: 307, headers: { location: '/guides/' } });
        return new Response('ok', { status: 200, headers: { 'content-type': 'text/html' } });
      }
    }
  };
  const r301 = await mod.default.fetch(new Request('https://archray.dev/guides'), mockEnv);
  if (r301.status !== 301 || r301.headers.get('location') !== 'https://archray.dev/guides/') {
    fail(`worker.mjs did not upgrade asset 307 /guides -> 301 https://archray.dev/guides/ (got ${r301.status} ${r301.headers.get('location')})`);
  }
  const rPrev = await mod.default.fetch(new Request('https://archray-web.preview.workers.dev/'), mockEnv);
  if (rPrev.headers.get('x-robots-tag') !== 'noindex, nofollow') {
    fail('worker.mjs must emit X-Robots-Tag: noindex, nofollow on *.workers.dev preview hosts');
  }
  const rProd = await mod.default.fetch(new Request('https://archray.dev/'), mockEnv);
  if (rProd.headers.get('x-robots-tag')) {
    fail('worker.mjs unexpectedly emitted X-Robots-Tag on production host');
  }
  const r405 = await mod.default.fetch(new Request('https://archray.dev/', { method: 'POST' }), mockEnv);
  if (r405.status !== 405) fail(`worker.mjs expected 405 on POST, got ${r405.status}`);
}

// 2. Parse sitemap.xml
const sitemapXml = readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8');
const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()));

// 3. Audit every HTML file in site/
const htmlFiles = walkHtml(SITE).sort();
const seenTitles = new Map();
const seenDescs = new Map();
const altGroups = new Map();
const indexableUrls = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(SITE, file).replaceAll(path.sep, '/');
  if (/^(?:baidu_verify_[^/]+\.html|google[0-9a-f]+\.html)$/i.test(rel)) continue;
  const html = readFileSync(file, 'utf8');

  // Non-render-blocking Google Fonts, deferred local scripts, and no duplicate HTML attributes.
  for (const m of html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').matchAll(/<[a-zA-Z][a-zA-Z0-9-]*\b[^>]*>/g)) {
    const seenAttrs = new Set();
    for (const a of m[0].matchAll(/\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"[^"]*"|'[^']*'))?/g)) {
      const name = a[1].toLowerCase();
      if (seenAttrs.has(name)) {
        fail(`${rel}: duplicate HTML attribute "${name}" in ${m[0].slice(0, 100)}`);
      }
      seenAttrs.add(name);
    }
  }
  for (const m of html.matchAll(/<link\b[^>]*fonts\.googleapis\.com[^>]*>/gi)) {
    const insideNoscript = /<noscript>[\s\S]*$/i.test(html.slice(0, m.index)) && !/<\/noscript>/i.test(html.slice(html.lastIndexOf('<noscript>', m.index), m.index));
    if (insideNoscript) continue;
    const attrs = parseTagAttributes(m[0]);
    if ((attrs.rel || '').toLowerCase() !== 'stylesheet') continue;
    if (attrs.media !== 'print' && !/display=swap/.test(attrs.href || '')) {
      fail(`${rel}: Google Fonts stylesheet needs display=swap (or the legacy media=print pattern) to avoid blocking render`);
    }
  }
  for (const m of html.matchAll(/<script\b[^>]*\bsrc="(\/[^"]+)"[^>]*>/gi)) {
    const attrs = parseTagAttributes(m[0]);
    if (attrs.type !== 'module' && attrs.defer === undefined) {
      fail(`${rel}: local script ${attrs.src} must include defer`);
    }
  }

  if (rel === '404.html' || rel === 'pro/success/index.html') {
    if (!/<meta\s+name="robots"\s+content="noindex,\s*follow"/i.test(html)) {
      fail(`site/${rel} must contain <meta name="robots" content="noindex, follow">`);
    }
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) fail(`site/${rel} expected 1 <h1>, got ${h1Count}`);
    continue;
  }

  if (rel === 'index.html' || rel === 'zh/index.html') {
    if (!/<meta\s+name="msvalidate\.01"\s+content="FBCB6CBF6A95775EE745AB89B3ED4B77"/i.test(html)) {
      fail(`${rel}: missing Bing verification meta msvalidate.01`);
    }
  }

  // Googlebot stops fetching at 2 MB of decoded HTML; /demo must stay far below it and
  // keep its h1 / noscript summary inside the fetched prefix.
  if (rel === 'demo.html') {
    const bytes = Buffer.byteLength(html);
    if (bytes > 120 * 1024) fail(`site/demo.html is ${bytes} bytes — must stay under 120 KB (Googlebot 2 MB crawl limit)`);
    const h1At = html.indexOf('<h1');
    if (h1At === -1 || h1At > 32 * 1024) fail(`site/demo.html h1 sits at byte ${h1At} — expected within the first 32 KB`);
    if (/<script type="module"[^>]*>[\s\S]*?\S[\s\S]*?<\/script>/i.test(html)) {
      fail('site/demo.html must load its bundle from /assets/*.js, not inline it');
    }
  }

  const expectedUrl = urlForFile(file);
  indexableUrls.add(expectedUrl);

  const langMatch = html.match(/<html\b[^>]*\blang="([^"]+)"/i);
  const lang = langMatch?.[1] || '';

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = unescapeAttr((titleMatch?.[1] || '').trim());
  if (!title) fail(`${rel}: missing <title>`);
  else if (seenTitles.has(title)) fail(`${rel}: duplicate <title> with ${seenTitles.get(title)} ("${title}")`);
  else seenTitles.set(title, rel);

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = unescapeAttr((descMatch?.[1] || '').trim());
  const cjkLang = /^(?:zh|ja|ko)\b/i.test(lang);
  const minDescLen = cjkLang ? 40 : 70;
  if (!desc) fail(`${rel}: missing meta description`);
  else if (desc.length < minDescLen || desc.length > 170) fail(`${rel}: meta description length ${desc.length} outside [${minDescLen}, 170]`);
  else if (seenDescs.has(desc)) fail(`${rel}: duplicate meta description with ${seenDescs.get(desc)}`);
  else seenDescs.set(desc, rel);

  const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canMatch) fail(`${rel}: missing canonical link`);
  else if (canMatch[1] !== expectedUrl) fail(`${rel}: canonical "${canMatch[1]}" !== expected "${expectedUrl}"`);

  // Strip embedded <script> before counting <h1> and checking attributes on large bundled demo.html
  const headAndBodyNoScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const h1Count = (headAndBodyNoScripts.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) fail(`${rel}: expected 1 <h1>, got ${h1Count}`);

  // Check raw markdown backticks in guide text nodes (outside <pre>/<code>)
  if (rel.startsWith('guides/') || rel.startsWith('compare/') || rel.startsWith('changelog/') || rel.startsWith('zh/guides/') || rel.startsWith('zh/compare/') || rel.startsWith('zh/changelog/')) {
    const noPre = headAndBodyNoScripts.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '');
    if (/`/.test(noPre)) {
      fail(`${rel}: contains raw markdown backticks outside <pre>`);
    }
  }

  for (const tagCheck of [
    ['meta property="og:title"', /<meta\s+property="og:title"\s+content="[^"]+"/i],
    ['meta property="og:description"', /<meta\s+property="og:description"\s+content="[^"]+"/i],
    ['meta property="og:url"', /<meta\s+property="og:url"\s+content="[^"]+"/i],
    ['meta property="og:image"', /<meta\s+property="og:image"\s+content="https:\/\/archray\.dev\/share(?:-en)?\.png"/i],
    ['meta name="twitter:card"', /<meta\s+name="twitter:card"\s+content="summary_large_image"/i],
    ['meta name="twitter:image"', /<meta\s+name="twitter:image"\s+content="https:\/\/archray\.dev\/share(?:-en)?\.png"/i],
    ['meta name="twitter:image:alt"', /<meta\s+name="twitter:image:alt"\s+content="[^"]+"/i]
  ]) {
    if (!tagCheck[1].test(html)) fail(`${rel}: missing ${tagCheck[0]}`);
  }

  // Validate all JSON-LD blocks + zero dangling @id + FAQ alignment
  const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (!jsonLdBlocks.length) fail(`${rel}: missing JSON-LD structured data`);
  const faqSchemaQuestions = [];
  for (const [, raw] of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed['@context'] || !Array.isArray(parsed['@graph']) || !parsed['@graph'].length) {
        fail(`${rel}: JSON-LD missing @context or non-empty @graph`);
      } else {
        checkDanglingIds(parsed, rel);
        for (const node of parsed['@graph']) {
          if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
            for (const q of node.mainEntity) {
              if (q.name) faqSchemaQuestions.push(q.name.replace(/\s+/g, ' ').trim());
            }
          }
        }
      }
    } catch (e) {
      fail(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }
  const domFaqQuestions = [...headAndBodyNoScripts.matchAll(/<details\b[^>]*class="faq-item"[^>]*>[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>/gi)]
    .map((m) => unescapeAttr(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim());
  if (faqSchemaQuestions.length || domFaqQuestions.length) {
    if (faqSchemaQuestions.length !== domFaqQuestions.length) {
      fail(`${rel}: FAQPage schema has ${faqSchemaQuestions.length} questions, DOM has ${domFaqQuestions.length}`);
    } else {
      for (let i = 0; i < faqSchemaQuestions.length; i += 1) {
        if (faqSchemaQuestions[i] !== domFaqQuestions[i]) {
          fail(`${rel}: FAQ question #${i + 1} mismatch between schema ("${faqSchemaQuestions[i]}") and DOM ("${domFaqQuestions[i]}")`);
        }
      }
    }
  }

  // Check <link rel="alternate"> tags attribute-order-independently:
  // disallow hreflang on llms*.txt or feed.xml; disallow duplicate hreflang codes.
  const alts = {};
  const seenHreflang = new Set();
  for (const m of headAndBodyNoScripts.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = parseTagAttributes(m[0]);
    const relTokens = (attrs.rel || '').toLowerCase().split(/\s+/);
    if (!relTokens.includes('alternate') || !attrs.hreflang) continue;
    if (/llms.*\.txt|feed\.xml/i.test(attrs.href || '') || /text\/markdown|text\/plain|application\/atom\+xml/i.test(attrs.type || '')) {
      fail(`${rel}: non-HTML alternate "${attrs.href}" must not carry hreflang="${attrs.hreflang}"`);
      continue;
    }
    if (seenHreflang.has(attrs.hreflang)) {
      fail(`${rel}: duplicate hreflang="${attrs.hreflang}"`);
    }
    seenHreflang.add(attrs.hreflang);
    alts[attrs.hreflang] = attrs.href;
  }
  if (expectedUrl !== `${ORIGIN}/demo`) {
    const hasSix = ['ja', 'ko', 'de', 'es'].some((code) => Boolean(alts[code]));
    const required = hasSix ? ['en', 'zh-CN', 'ja', 'ko', 'de', 'es'] : ['en', 'zh-CN'];
    const missing = required.filter((code) => !alts[code]);
    if (missing.length || !alts['x-default']) {
      fail(`${rel}: missing hreflang codes (${missing.join(', ') || 'x-default'})`);
    } else if (alts['x-default'] !== alts.en) {
      fail(`${rel}: x-default "${alts['x-default']}" must equal the English URL "${alts.en}"`);
    } else {
      const key = [...required.map((code) => alts[code]), alts['x-default']].join('|');
      const group = altGroups.get(key) || { requiredCount: required.length, urls: new Set() };
      group.urls.add(expectedUrl);
      altGroups.set(key, group);
    }
  }

  // Check every <img> has width, height, alt, and resolves in site/
  for (const m of headAndBodyNoScripts.matchAll(/<img\b[^>]*>/gi)) {
    const attrs = parseTagAttributes(m[0]);
    if (!attrs.src) {
      fail(`${rel}: <img> missing src`);
      continue;
    }
    if (!attrs.width || !attrs.height) fail(`${rel}: <img> "${attrs.src}" missing explicit width/height`);
    if (attrs.alt === undefined || !attrs.alt.trim()) fail(`${rel}: <img> "${attrs.src}" missing non-empty alt`);
    if (attrs.src.startsWith('/') && !resolveInternalTarget(attrs.src)) {
      fail(`${rel}: <img> broken src "${attrs.src}"`);
    }
  }

  // Check internal links/assets in non-script markup + enforce canonical paths on <a>
  for (const m of headAndBodyNoScripts.matchAll(/\b(?:href|src)="(\/[^"]*)"/gi)) {
    const target = m[1];
    if (!resolveInternalTarget(target)) {
      fail(`${rel}: broken internal asset/link "${target}"`);
    }
  }
  for (const m of headAndBodyNoScripts.matchAll(/<a\b[^>]*>/gi)) {
    const attrs = parseTagAttributes(m[0]);
    const href = attrs.href || '';
    if (!href.startsWith('/') && !href.startsWith(ORIGIN)) continue;
    const localPath = href.startsWith(ORIGIN) ? href.slice(ORIGIN.length) || '/' : href;
    const [pathOnly, queryOnly = ''] = localPath.split('#')[0].split('?');
    if (/\.html$/i.test(pathOnly)) {
      fail(`${rel}: non-canonical .html internal link "${href}"`);
    }
    if (/^\/(?:zh|ja|ko|de|es|guides|compare|changelog|pro|advisories)$/.test(pathOnly)) {
      fail(`${rel}: unslashed directory link "${href}" (causes redirect)`);
    }
    if (!lang.startsWith('zh') && pathOnly === '/demo' && /(?:^|&)locale=en(?:&|$)/.test(queryOnly)) {
      fail(`${rel}: EN page links to non-canonical "${href}" instead of /demo`);
    }
  }

  if (!sitemapUrls.has(expectedUrl)) {
    fail(`${rel}: canonical URL ${expectedUrl} missing from sitemap.xml`);
  }
}

for (const u of sitemapUrls) {
  if (!indexableUrls.has(u)) {
    fail(`sitemap.xml contains URL with no matching indexable HTML file: ${u}`);
  }
}

for (const [key, group] of altGroups) {
  if (group.urls.size !== group.requiredCount) {
    fail(`hreflang group is not symmetric: ${group.urls.size}/${group.requiredCount} pages for ${[...group.urls].join(', ')}`);
  }
  const urls = key.split('|');
  for (const url of urls.slice(0, group.requiredCount)) {
    if (!indexableUrls.has(url)) fail(`hreflang group references missing page ${url}`);
  }
}

// 4. Verify llms*.txt & Atom feeds only reference valid public 200 routes
const publicRoutes = new Set(indexableUrls);
for (const extraPublic of [
  `${ORIGIN}/schema/v2/graph.json`,
  `${ORIGIN}/schema/v2/view.json`,
  `${ORIGIN}/feed.xml`,
  `${ORIGIN}/zh/feed.xml`,
  `${ORIGIN}/llms.txt`,
  `${ORIGIN}/llms-full.txt`,
  `${ORIGIN}/llms-zh.txt`
]) {
  publicRoutes.add(extraPublic);
}
for (const docFile of ['llms.txt', 'llms-full.txt', 'llms-zh.txt', 'feed.xml', 'zh/feed.xml']) {
  const content = readFileSync(path.join(SITE, docFile), 'utf8').trim();
  if (!content) {
    fail(`site/${docFile} is empty`);
    continue;
  }
  for (const m of content.matchAll(/https:\/\/archray\.dev(?:\/[A-Za-z0-9\-._~:/?#@!$&'*+,;=%]*)?/g)) {
    const rawUrl = m[0].replace(/[.,;:]+$/, '');
    const clean = rawUrl.split('#')[0].split('?')[0];
    if (!publicRoutes.has(clean)) {
      fail(`site/${docFile}: URL "${rawUrl}" does not match a public 200 route`);
    }
  }
}

if (failures.length) {
  console.error(`SEO/GEO check failed (${failures.length} issue${failures.length === 1 ? '' : 's'}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`check-seo: OK (${indexableUrls.size} indexable pages + 404.html, ${sitemapUrls.size} sitemap URLs, ${altGroups.size} symmetric locale groups)`);
