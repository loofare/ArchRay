#!/usr/bin/env node
/**
 * Generate clean, token-efficient Markdown (.md) twins (`index.md`) for every
 * indexable directory HTML page in `site/`, enabling high-signal LLM/agent
 * retrieval via RFC 8288 `Link: <.../index.md>; rel="alternate"; type="text/markdown"`
 * while keeping `X-Robots-Tag: noindex, nofollow` on `*.md` for zero GSC duplication.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');

function walkIndexHtml(dir, out = []) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkIndexHtml(full, out);
    else if (ent.name === 'index.html') out.push(full);
  }
  return out;
}

function unescapeHtml(str) {
  return String(str ?? '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&rarr;/gi, '→')
    .replace(/&larr;/gi, '←')
    .replace(/&middot;/gi, '·')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&#(\d+);/g, (_m, code) => String.fromCodePoint(Number(code)));
}

function inlineHtmlToMd(html) {
  let s = String(html ?? '');
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_m, inner) => `\`${unescapeHtml(inner.replace(/<[^>]+>/g, '')).trim()}\``);
  s = s.replace(/<strong\b[^>]*>([\s\S]*?)<\/strong>/gi, (_m, inner) => `**${unescapeHtml(inner.replace(/<[^>]+>/g, '')).trim()}**`);
  s = s.replace(/<b\b[^>]*>([\s\S]*?)<\/b>/gi, (_m, inner) => `**${unescapeHtml(inner.replace(/<[^>]+>/g, '')).trim()}**`);
  s = s.replace(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href, inner) => {
    const text = unescapeHtml(inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')).trim();
    if (!text) return '';
    const fullHref = href.startsWith('/') ? `https://archray.dev${href}` : href;
    return `[${text}](${fullHref})`;
  });
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/<[^>]+>/g, ' ');
  return unescapeHtml(s).replace(/[ \t]+/g, ' ').trim();
}

function tableHtmlToMd(tableHtml) {
  const rows = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((rm) =>
    [...rm[1].matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((cm) =>
      inlineHtmlToMd(cm[1]).replace(/\|/g, '\\|'),
    ),
  ).filter((r) => r.length > 0);
  if (!rows.length) return '';
  const colCount = Math.max(...rows.map((r) => r.length));
  const pad = (r) => [...r, ...Array(Math.max(0, colCount - r.length)).fill('')];
  const header = pad(rows[0]);
  const sep = header.map(() => '---');
  const body = rows.slice(1).map(pad);
  return [
    `| ${header.join(' | ')} |`,
    `| ${sep.join(' | ')} |`,
    ...body.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n');
}

function htmlToMarkdownTwin(html) {
  const title = unescapeHtml((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim());
  const desc = unescapeHtml((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '').trim());
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] ?? '').trim();

  let main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  main = main
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/<nav\b[^>]*class="guide-crumb"[^>]*>[\s\S]*?<\/nav>/gi, '')
    .replace(/<aside\b[^>]*class="guide-toc"[^>]*>[\s\S]*?<\/aside>/gi, '')
    .replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi, '');

  const tokens = [];
  const stash = (md) => {
    const id = `@@MD_BLOCK_${tokens.length}@@`;
    tokens.push(md);
    return `\n\n${id}\n\n`;
  };

  // Code blocks
  main = main.replace(/<pre\b[^>]*><code\b[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_m, code) =>
    stash(`\`\`\`sh\n${unescapeHtml(code).trim()}\n\`\`\``),
  );

  // Tables
  main = main.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tbl) => {
    const md = tableHtmlToMd(tbl);
    return md ? stash(md) : '';
  });

  // FAQ details
  main = main.replace(/<details\b[^>]*class="faq-item"[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi, (_m, q, a) => {
    const qText = inlineHtmlToMd(q);
    const aText = inlineHtmlToMd(a);
    return stash(`### ${qText}\n\n${aText}`);
  });

  // Ordered lists
  main = main.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (_m, inner) => {
    const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((m, idx) => `${idx + 1}. ${inlineHtmlToMd(m[1])}`)
      .filter((x) => x.length > 3);
    return items.length ? stash(items.join('\n')) : '';
  });

  // Unordered lists
  main = main.replace(/<ul\b[^>]*>([\s\S]*?)<\/ul>/gi, (_m, inner) => {
    const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((m) => `- ${inlineHtmlToMd(m[1])}`)
      .filter((x) => x.length > 2);
    return items.length ? stash(items.join('\n')) : '';
  });

  // Headings & paragraphs
  main = main.replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, (_m, inner) => stash(`# ${inlineHtmlToMd(inner)}`));
  main = main.replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, (_m, inner) => stash(`## ${inlineHtmlToMd(inner)}`));
  main = main.replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, (_m, inner) => stash(`### ${inlineHtmlToMd(inner)}`));
  main = main.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_m, inner) => {
    const txt = inlineHtmlToMd(inner);
    return txt ? stash(txt) : '';
  });

  const outBlocks = [];
  for (const part of main.split(/\n+/)) {
    const m = /^@@MD_BLOCK_(\d+)@@$/.exec(part.trim());
    if (m) {
      const blk = tokens[Number(m[1])];
      if (blk) outBlocks.push(blk);
    }
  }

  const headerLines = [];
  if (!outBlocks.some((b) => b.startsWith('# '))) {
    headerLines.push(`# ${title}`);
  }
  const metaLine = [
    canonical ? `- **Canonical URL**: ${canonical}` : '',
    desc ? `- **Summary**: ${desc}` : '',
    `- **Quick Check**: \`npx -y @archray/cli check --fail-on p0 --format sarif\``,
    `- **Full Index**: https://archray.dev/llms.txt`,
  ].filter(Boolean).join('\n');

  const firstH1Idx = outBlocks.findIndex((b) => b.startsWith('# '));
  if (firstH1Idx !== -1) {
    outBlocks.splice(firstH1Idx + 1, 0, metaLine);
  } else {
    headerLines.push(metaLine);
  }

  return `${[...headerLines, ...outBlocks].join('\n\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

const files = walkIndexHtml(SITE).sort();
let written = 0;

for (const file of files) {
  const rel = path.relative(SITE, file).replaceAll(path.sep, '/');
  const html = readFileSync(file, 'utf8');
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
  const md = htmlToMarkdownTwin(html);
  const outFile = path.join(path.dirname(file), 'index.md');
  writeFileSync(outFile, md, 'utf8');
  written += 1;
}

console.log(`gen-markdown-twins: wrote ${written} index.md Markdown twins across site/.`);
