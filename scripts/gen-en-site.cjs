#!/usr/bin/env node
/*
 * Generate the crawlable English home page at site/index.html.
 *
 * The Chinese source page lives at site/zh/index.html. English is the default
 * language, so this script renders the source with ?lang=en and makes the
 * result self-canonical for /. Regenerate after changing site/zh/index.html or
 * site/app.js:
 *
 *   PLAYWRIGHT_PATH=/path/to/playwright CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/gen-en-site.cjs
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', 'site');
const OUT = path.join(ROOT, 'index.html');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      try {
        let pathname = decodeURIComponent((req.url || '/').split('?')[0]);
        if (pathname.endsWith('/')) pathname += 'index.html';
        const file = path.join(ROOT, pathname);
        if (!file.startsWith(ROOT + path.sep) && file !== ROOT) {
          res.writeHead(403); res.end('forbidden'); return;
        }
        fs.readFile(file, (err, data) => {
          if (err) { res.writeHead(404); res.end('not found'); return; }
          res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
          res.end(data);
        });
      } catch {
        res.writeHead(400); res.end('bad request');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  const { buildHomeGraph, TODAY } = await import('./seo-schema.mjs');
  let chromium;
  try {
    ({ chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright'));
  } catch {
    console.error('Playwright is required. Set PLAYWRIGHT_PATH to the module directory.');
    process.exit(1);
  }

  const server = await startServer();
  const port = server.address().port;
  let browser;
  try {
    const launchOpts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
    browser = await chromium.launch(launchOpts);
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce'
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${port}/zh/?lang=en`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1200);
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(500);

    const faqItems = await page.$$eval('.faq-item', (items) => items.map((item) => ({
      q: (item.querySelector('summary')?.textContent || '').trim(),
      a: (item.querySelector('p')?.textContent || '').trim()
    })));
    if (faqItems.length !== 10) throw new Error(`expected 10 FAQ items, got ${faqItems.length}`);

    let html = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML);
    // Keep the font stylesheet non-render-blocking (media="print" flipped by onload)
    // regardless of whether the CDN responded during headless rendering.
    html = html.replace(/(<link[^>]*fonts\.googleapis\.com[^>]*?) media="all"/, '$1 media="print"');
    // Strip the heavy CJK Google Font request on the English page to improve LCP/FCP.
    html = html.replace(/&amp;family=Noto\+Sans\+SC:wght@300;400;500;600/g, '');
    html = html.replace(/&family=Noto\+Sans\+SC:wght@300;400;500;600/g, '');
    // Keep assets root-relative and canonical demo/feed links clean on EN.
    html = html.replace(/(href|src)="\.\/([^"]*)"/g, '$1="/$2"');
    html = html.replaceAll('/demo?locale=zh-CN', '/demo');
    html = html.replace(
      /<link rel="alternate" type="application\/atom\+xml"[^>]*>/i,
      '<link rel="alternate" type="application/atom+xml" href="https://archray.dev/feed.xml" title="ArchRay Guides &amp; Releases">'
    );
    html = html.replace(
      'title="ArchRay 中文 LLM 完整文档"',
      'title="ArchRay Full LLM Context (ZH)"'
    );

    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!match) throw new Error('JSON-LD block not found');
    const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim();
    const description = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '').trim();
    const data = buildHomeGraph({
      lang: 'en',
      url: 'https://archray.dev/',
      title,
      description,
      imageUrl: 'https://archray.dev/share-en.png',
      dateModified: TODAY,
      faqs: faqItems
    });
    const serialized = JSON.stringify(data, null, 2);
    html = html.replace(match[0], `<script type="application/ld+json">\n${serialized}\n  </script>`);
    html = html.replace('<!doctype html>', '<!doctype html>\n<!-- Generated from site/zh/index.html by scripts/gen-en-site.cjs. Do not edit directly. -->');

    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, html);
    console.log(`wrote ${path.relative(process.cwd(), OUT)} (${Buffer.byteLength(html)} bytes, ${faqItems.length} FAQs)`);
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
