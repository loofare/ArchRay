#!/usr/bin/env node
/**
 * Generate all 22 bilingual SEO/GEO guide, comparison & changelog pages,
 * plus synced sitemap.xml (with image tags), Atom feeds, and llms*.txt.
 * Run: node scripts/gen-guides.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMO_LASTMOD, INSTALL_CMD_BASE, LASTMOD, PAIR_BY_KEY, PAIRS, PAGES } from './guides-data.mjs';
import { BRAND_ICON_COUNT, buildGuideGraph, FIRST_PUBLISHED, ORIGIN, plainText, TECH_HINT_COUNT, VERSION } from './seo-schema.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const ASSET_VER = '073';

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function inlineMarkup(value) {
  return esc(value).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function codeBlock(label, code, isZh) {
  return `<div class="code-block">
  <div class="code-head"><span>${esc(label)}</span><button type="button" class="code-copy-btn" data-copy-code>${isZh ? '复制' : 'Copy'}</button></div>
  <pre><code>${esc(code)}</code></pre>
</div>`;
}

function figureBlock(fig) {
  if (!fig) return '';
  return `<figure class="guide-figure">
  <img src="${esc(fig.src)}" width="${fig.width}" height="${fig.height}" loading="lazy" decoding="async" alt="${esc(fig.alt)}" />
  <figcaption>${inlineMarkup(fig.caption)}</figcaption>
</figure>`;
}

function tableBlock(headers, rows, caption) {
  const cap = caption ? `<caption>${inlineMarkup(caption)}</caption>\n    ` : '';
  const th = headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('');
  const body = rows.map((row) => {
    const cells = row.map((cell, i) => {
      if (i === 0) return `<th scope="row">${inlineMarkup(cell)}</th>`;
      const isStrong = typeof cell === 'object' && cell.strong;
      const text = typeof cell === 'object' ? cell.text : cell;
      return `<td${isStrong ? ' class="is-strong"' : ''}>${inlineMarkup(text)}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('\n      ');
  return `<div class="table-scroll">
  <table class="spec-table">
    ${cap}<thead><tr>${th}</tr></thead>
    <tbody>
      ${body}
    </tbody>
  </table>
</div>`;
}

function faqSection(items, isZh) {
  if (!items || !items.length) return '';
  const heading = isZh ? '常见问题' : 'Frequently Asked Questions';
  const rows = items.map((item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
  <summary>${inlineMarkup(item.q)}</summary>
  <p>${inlineMarkup(item.a)}</p>
</details>`).join('\n');
  return `<section id="faq">
  <h2>${heading}</h2>
  <div class="guide-faq">
    ${rows}
  </div>
</section>`;
}

function estimateWordCount(page) {
  const parts = [page.h1, page.lead, page.tldr];
  for (const b of page.blocks || []) {
    parts.push(b.heading, ...(b.paragraphs || []), ...(b.bullets || []));
    if (b.table) {
      for (const row of b.table.rows) {
        for (const cell of row) parts.push(typeof cell === 'object' ? cell.text : cell);
      }
    }
  }
  for (const f of page.faqs || []) parts.push(f.q, f.a);
  const text = plainText(parts.filter(Boolean).join(' '));
  if (page.lang === 'zh-CN') {
    const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const latin = text.replace(/[\u4e00-\u9fff]+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    return cjk + latin;
  }
  return text.split(/\s+/).filter(Boolean).length;
}

const PAGE_INDEX = Object.fromEntries(PAGES.map((p) => [`${p.pairKey}:${p.lang}`, p]));

function renderHtml(page) {
  const pair = PAIR_BY_KEY[page.pairKey];
  const isZh = page.lang === 'zh-CN';
  const relPath = isZh ? pair.zh : pair.en;
  const canonicalUrl = `${ORIGIN}${relPath}`;
  const enUrl = `${ORIGIN}${pair.en}`;
  const zhUrl = `${ORIGIN}${pair.zh}`;
  const ogImage = isZh ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`;
  const ogAlt = isZh
    ? 'ArchRay 分享卡：给代码库拍张立体架构透视图'
    : 'ArchRay share card: a 3D architecture X-ray of your codebase';

  const fontUrl = isZh
    ? 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap';

  const homeHref = isZh ? '/zh/' : '/';
  const guidesHref = isZh ? '/zh/guides/' : '/guides/';
  const compareHref = isZh ? '/zh/compare/mermaid-structurizr-eraser/' : '/compare/mermaid-structurizr-eraser/';
  const changelogHref = isZh ? '/zh/changelog/' : '/changelog/';
  const installHref = isZh ? '/zh/#install' : '/#install';
  const advisoriesHref = isZh ? '/zh/advisories/' : '/advisories/';
  const proHref = isZh ? '/zh/pro/' : '/pro/';
  const demoHref = isZh ? '/demo?locale=zh-CN' : '/demo';
  const feedHref = isZh ? `${ORIGIN}/zh/feed.xml` : `${ORIGIN}/feed.xml`;
  const datePublished = page.datePublished || FIRST_PUBLISHED;
  const dateModified = page.dateModified || LASTMOD;

  const crumbHtml = page.crumbs.map((c, idx) => {
    const item = c.href ? `<a href="${esc(c.href)}">${esc(c.label)}</a>` : `<span aria-current="page">${esc(c.label)}</span>`;
    return idx === 0 ? item : `<span class="guide-crumb-sep" aria-hidden="true">/</span>${item}`;
  }).join('');

  const figureImages = (page.blocks || [])
    .map((b) => b.figure)
    .filter(Boolean);

  const hubItems = page.kind === 'hub'
    ? (page.sections || []).flatMap((sec) => sec.rows)
    : [];

  const jsonLdObj = buildGuideGraph({
    page,
    canonicalUrl,
    crumbs: page.crumbs,
    imageUrl: ogImage,
    figureImages,
    wordCount: estimateWordCount(page),
    datePublished,
    dateModified,
    itemList: hubItems
  });

  let bodyInner = '';
  let tocHtml = '';

  const extraLinksHtml = (page.extraLinks && page.extraLinks.length)
    ? `<p style="margin-top: 16px; font-size: 0.9rem; color: var(--ink-muted);">${isZh ? '直达资源：' : 'Direct resources: '}${page.extraLinks.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' · ')}</p>`
    : '';

  if (page.kind === 'hub') {
    const sectionFilter = (heading) => /安全|Security|MCP|守护|Guard/.test(heading) ? 'security' : /对比|Comparison/.test(heading) ? 'comparison' : /规范|Schema|Release|更新|日志/.test(heading) ? 'release' : 'core';
    const sectionsHtml = page.sections.map((sec) => {
      const cat = sectionFilter(sec.heading);
      const rows = sec.rows.map((r) => `<li class="hub-row" data-category="${cat}">
  <a class="hub-row-link" href="${esc(r.href)}">
    <div>
      <span class="hub-row-title">${esc(r.title)}</span>
      <span class="hub-row-desc">${inlineMarkup(r.desc)}</span>
      <span class="hub-row-meta"><span>${esc(r.category || (cat === 'security' ? (isZh ? '安全升级' : 'Security') : cat === 'comparison' ? (isZh ? '工具对比' : 'Comparison') : cat === 'release' ? (isZh ? '规范与版本' : 'Specs & releases') : (isZh ? '核心架构' : 'Core architecture')))}</span><span>${esc(r.date || dateModified)}</span></span>
    </div>
    <span class="hub-row-arrow" aria-hidden="true">${isZh ? '阅读 →' : 'Read →'}</span>
  </a>
</li>`).join('\n');
      return `<section class="hub-section" data-category="${cat}">
  <h2>${esc(sec.heading)}</h2>
  <ul class="hub-list" style="list-style:none;margin:0;padding:0;">
    ${rows}
  </ul>
</section>`;
    }).join('\n');
    const filtersHtml = `<div class="hub-filters" role="group" aria-label="${isZh ? '筛选指南' : 'Filter guides'}">
  <button type="button" class="hub-filter is-active" data-filter="all">${isZh ? '全部' : 'All'}</button>
  <button type="button" class="hub-filter" data-filter="core">${isZh ? '核心架构与 AI 宿主' : 'Core & AI hosts'}</button>
  <button type="button" class="hub-filter" data-filter="security">${isZh ? '安全升级与持续守护' : 'Security & guard'}</button>
  <button type="button" class="hub-filter" data-filter="comparison">${isZh ? '工具对比' : 'Comparisons'}</button>
  <button type="button" class="hub-filter" data-filter="release">${isZh ? '规范与版本' : 'Specs & releases'}</button>
</div>`;

    bodyInner = `<div class="guide-shell is-hub">
  <article class="guide-article">
    <h1>${esc(page.h1)}</h1>
    <p class="guide-lead">${inlineMarkup(page.lead)}</p>
    <div class="guide-meta">
      <span>ArchRay v${VERSION}</span>
      <span><a href="https://davidyin.dev" target="_blank" rel="author noopener noreferrer">${isZh ? '作者：David Yin' : 'By David Yin'}</a></span>
      <span><time datetime="${dateModified}">${isZh ? `更新于 ${dateModified}` : `Updated ${dateModified}`}</time></span>
      <span><a href="${esc(demoHref)}">${isZh ? '打开 3D 沙盒 ↗' : 'Open 3D Sandbox ↗'}</a></span>
    </div>
    <section class="answer-box" aria-label="${isZh ? '核心概要' : 'Summary'}">
      <div class="answer-box-label">${isZh ? '核心概要 · 速览' : 'Direct Summary · Key Takeaway'}</div>
      <p>${inlineMarkup(page.tldr)}</p>
    </section>
    ${extraLinksHtml}
    ${filtersHtml}
    ${sectionsHtml}
    <script>
    (function(){var b=document.querySelectorAll('.hub-filter'),s=document.querySelectorAll('.hub-section');b.forEach(function(x){x.addEventListener('click',function(){var f=x.getAttribute('data-filter');b.forEach(function(y){y.classList.toggle('is-active',y===x)});s.forEach(function(sec){sec.hidden=f!=='all'&&sec.getAttribute('data-category')!==f});});});})();
    </script>
  </article>
</div>`;
  } else {
    const tocItems = page.blocks.map((b) => `<li><a href="#${esc(b.id)}">${esc(plainText(b.heading))}</a></li>`);
    if (page.faqs && page.faqs.length) {
      tocItems.push(`<li><a href="#faq">${isZh ? '常见问题' : 'FAQ'}</a></li>`);
    }
    tocHtml = `<aside class="guide-toc" aria-label="${isZh ? '本文目录' : 'On this page'}">
  <div class="guide-toc-title">${isZh ? '本页目录' : 'On this page'}</div>
  <ul>${tocItems.join('')}</ul>
</aside>`;

    const blocksHtml = page.blocks.map((b) => {
      const ps = (b.paragraphs || []).map((p) => `<p>${inlineMarkup(p)}</p>`).join('\n');
      const ul = b.bullets
        ? `<ul>${b.bullets.map((li) => `<li>${inlineMarkup(li)}</li>`).join('')}</ul>`
        : '';
      const fig = b.figure ? figureBlock(b.figure) : '';
      const tbl = b.table ? tableBlock(b.table.headers, b.table.rows, b.table.caption) : '';
      const cd = b.code ? codeBlock(b.code.label, b.code.body, isZh) : '';
      return `<section id="${esc(b.id)}">
  <h2>${inlineMarkup(b.heading)}</h2>
  ${ps}
  ${ul}
  ${fig}
  ${tbl}
  ${cd}
</section>`;
    }).join('\n');

    const relatedRows = (page.related || []).map((rk) => {
      const target = PAGE_INDEX[`${rk}:${page.lang}`];
      if (!target) return '';
      const targetPath = isZh ? PAIR_BY_KEY[rk].zh : PAIR_BY_KEY[rk].en;
      return `<a class="related-link" href="${esc(targetPath)}">
  <span>${esc(target.h1)}</span>
  <span>${isZh ? '查看详情 →' : 'Read guide →'}</span>
</a>`;
    }).join('\n');

    const ctaHtml = `<div class="guide-cta-band">
  <div>
    <h2>${isZh ? '30 秒装入你的仓库实测' : 'Try ArchRay on your repository in 30 seconds'}</h2>
    <p>${isZh ? '纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。' : '100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.'}</p>
  </div>
  <div class="guide-cta-actions">
    <a class="btn-ink" href="${esc(installHref)}">${isZh ? '获取安装命令' : 'Install ArchRay'} <span class="arrow-amber" aria-hidden="true">→</span></a>
    <a class="btn-outline" href="${esc(demoHref)}">${isZh ? '体验 3D 沙盒' : 'Open Live Sandbox'}</a>
  </div>
</div>`;

    const relatedHtml = relatedRows
      ? `<section style="margin-top: 44px;">
  <h2>${isZh ? '继续阅读相关指南' : 'Related Guides & Reference'}</h2>
  <div class="related-list">${relatedRows}</div>
</section>`
      : '';

    bodyInner = `<div class="guide-shell">
  <article class="guide-article">
    <h1>${esc(page.h1)}</h1>
    <p class="guide-lead">${inlineMarkup(page.lead)}</p>
    <div class="guide-meta">
      <span>ArchRay v${VERSION}</span>
      <span><a href="https://davidyin.dev" target="_blank" rel="author noopener noreferrer">${isZh ? '作者：David Yin' : 'By David Yin'}</a></span>
      <span><time datetime="${dateModified}">${isZh ? `更新于 ${dateModified}` : `Updated ${dateModified}`}</time></span>
      <span>MIT Open Source</span>
    </div>
    <section class="answer-box" aria-label="${isZh ? '核心结论' : 'Direct answer'}">
      <div class="answer-box-label">${isZh ? '核心结论 · 速览' : 'Direct Answer · Key Takeaway'}</div>
      <p>${inlineMarkup(page.tldr)}</p>
    </section>
    ${extraLinksHtml}
    ${blocksHtml}
    ${faqSection(page.faqs, isZh)}
    ${ctaHtml}
    ${relatedHtml}
  </article>
  ${tocHtml}
</div>`;
  }

  const articleOgMeta = page.kind === 'article'
    ? `\n  <meta property="article:published_time" content="${datePublished}" />\n  <meta property="article:modified_time" content="${dateModified}" />\n  <meta property="article:author" content="David Yin" />\n  <meta property="article:section" content="${esc(page.section || '')}" />`
    : '';

  return `<!doctype html>
<html lang="${page.lang}" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}" />
  <meta name="keywords" content="${esc(page.keywords || '')}" />
  <meta name="author" content="David Yin" />
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
  <meta name="theme-color" content="#f9fafb" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:type" content="${page.kind === 'hub' ? 'website' : 'article'}" />${articleOgMeta}
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:site_name" content="ArchRay" />
  <meta property="og:locale" content="${isZh ? 'zh_CN' : 'en_US'}" />
  <meta property="og:locale:alternate" content="${isZh ? 'en_US' : 'zh_CN'}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(ogAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(page.title)}" />
  <meta name="twitter:description" content="${esc(page.description)}" />
  <meta name="twitter:image" content="${ogImage}" />
  <meta name="twitter:image:alt" content="${esc(ogAlt)}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />
  <link rel="alternate" hreflang="x-default" href="${enUrl}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="alternate" type="application/atom+xml" href="${feedHref}" title="${isZh ? 'ArchRay 中文指南与更新' : 'ArchRay Guides & Releases'}" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms.txt" title="ArchRay LLM Summary (EN)" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms-full.txt" title="ArchRay Full LLM Context (EN)" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms-zh.txt" title="${isZh ? 'ArchRay 中文 LLM 完整文档' : 'ArchRay Full LLM Context (ZH)'}" />
  <script type="application/ld+json">${JSON.stringify(jsonLdObj, null, 2)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontUrl}" rel="stylesheet" />
  <noscript><link href="${fontUrl}" rel="stylesheet" /></noscript>
  <link rel="stylesheet" href="/styles/tokens.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/site.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/guides.css?v=${ASSET_VER}" />
</head>
<body>
  <header class="site-header">
    <div class="wrap nav-bar">
      <a class="brand-mark" href="${homeHref}" aria-label="${isZh ? 'ArchRay 首页' : 'ArchRay home'}">
        <span class="brand-glyph" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
            <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
            <polyline points="3 7 12 12 21 7" />
            <line x1="12" y1="12" x2="12" y2="22" />
          </svg>
        </span>
        <span class="brand-name">ArchRay</span>
      </a>

      <nav class="nav-links" id="primaryNav" aria-label="${isZh ? '主导航' : 'Primary navigation'}">
        <a href="${homeHref}">${isZh ? '首页' : 'Home'}</a>
        <a href="${guidesHref}" class="is-active" aria-current="page">${isZh ? '指南' : 'Guides'}</a>
        <a href="${advisoriesHref}">${isZh ? '安全情报' : 'Advisories'}</a>
        <a href="${proHref}">${isZh ? 'Pro 方案' : 'Pro'}</a>
        <a href="${demoHref}">${isZh ? '实机沙盒' : 'Live Sandbox'}</a>
      </nav>

      <div class="nav-tools">
        <div class="lang-switch" role="group" aria-label="${isZh ? '语言切换' : 'Language'}">
          <a href="${pair.en}" class="lang-option${isZh ? '' : ' is-active'}"${isZh ? '' : ' aria-current="page"'} hreflang="en" lang="en">EN</a>
          <a href="${pair.zh}" class="lang-option${isZh ? ' is-active' : ''}"${isZh ? ' aria-current="page"' : ''} hreflang="zh-CN" lang="zh-CN">中文</a>
        </div>
        <button type="button" class="pill-ctl" id="themeToggle" aria-label="${isZh ? '切换深浅主题' : 'Switch color theme'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
          <span class="hide-xs" data-theme-label>${isZh ? '深色' : 'Dark'}</span>
        </button>
        <button type="button" class="pill-ctl share-ctl" id="shareToggle" aria-label="${isZh ? '分享' : 'Share'}" aria-haspopup="dialog" aria-controls="pageShareDialog" title="${isZh ? '分享' : 'Share'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          <span class="hide-xs">${isZh ? '分享' : 'Share'}</span>
        </button>
        <a class="pill-ctl nav-github" href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer" aria-label="ArchRay GitHub repository">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
          <span>GitHub</span>
          <span class="star-glyph" aria-hidden="true">★</span>
        </a>
        <button type="button" class="nav-toggle" id="navToggle" aria-label="${isZh ? '打开导航' : 'Open navigation'}" aria-expanded="false" aria-controls="primaryNav">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>
    </div>
    <div class="scroll-progress-bar" id="scrollProgressBar" aria-hidden="true"></div>
  </header>

  <main class="wrap guide-main">
    <nav class="guide-crumb" aria-label="${isZh ? '面包屑导航' : 'Breadcrumb'}">${crumbHtml}</nav>
    ${bodyInner}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-row">
      <p style="font-size: 0.88rem;">
        <strong style="color: var(--ink-strong);">ArchRay</strong> · ${isZh ? 'MIT 开源项目 · AI 优先的空间架构可视化工具' : 'MIT Open-Source Project · AI-First Spatial Architecture Visualizer'}
      </p>
      <div class="footer-links">
        <a href="${homeHref}">${isZh ? '首页' : 'Home'}</a>
        <a href="${guidesHref}">${isZh ? '指南' : 'Guides'}</a>
        <a href="${compareHref}">${isZh ? '工具对比' : 'Compare'}</a>
        <a href="${changelogHref}">${isZh ? '更新日志' : 'Changelog'}</a>
        <a href="${advisoriesHref}">${isZh ? '安全情报' : 'Advisories'}</a>
        <a href="${proHref}">${isZh ? 'Pro 方案' : 'Pro'}</a>
        <a href="${demoHref}">${isZh ? '全屏沙盒' : 'Live Demo'}</a>
        <a href="${isZh ? '/llms-zh.txt' : '/llms.txt'}">${isZh ? 'llms-zh.txt' : 'llms.txt'}</a>
        <a href="${isZh ? '/zh/feed.xml' : '/feed.xml'}">${isZh ? 'Atom 订阅' : 'Feed'}</a>
        <a href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:hello@archray.dev">hello@archray.dev</a>
      </div>
    </div>
  </footer>

  <script src="/guides.js?v=${ASSET_VER}" defer></script>
</body>
</html>
`;
}

function buildSitemap() {
  const entries = [
    {
      loc: `${ORIGIN}/`,
      priority: '1.0',
      changefreq: 'weekly',
      lastmod: LASTMOD,
      pair: { en: '/', zh: '/zh/' },
      images: [
        { loc: `${ORIGIN}/share-en.png`, title: 'ArchRay — 3D Architecture Maps from Real Source Code' },
        { loc: `${ORIGIN}/images/demo-3d-en.webp`, title: 'ArchRay 3D Spatial Atrium Preview' }
      ]
    },
    {
      loc: `${ORIGIN}/zh/`,
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: LASTMOD,
      pair: { en: '/', zh: '/zh/' },
      images: [
        { loc: `${ORIGIN}/share.png`, title: 'ArchRay — 从真实仓库源码生成可交互的 3D 架构图' },
        { loc: `${ORIGIN}/images/demo-3d-zh.webp`, title: 'ArchRay 3D 空间全景预览' }
      ]
    },
    {
      loc: `${ORIGIN}/demo`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: DEMO_LASTMOD,
      pair: null,
      images: [
        { loc: `${ORIGIN}/share-en.png`, title: 'ArchRay Live 3D Sandbox — FreshMart Commerce' }
      ]
    }
  ];

  for (const p of PAIRS) {
    for (const [langCode, relPath] of [['en', p.en], ['zh-CN', p.zh]]) {
      const page = PAGE_INDEX[`${p.key}:${langCode}`];
      const imgs = [
        {
          loc: langCode === 'zh-CN' ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`,
          title: plainText(page?.h1 || 'ArchRay')
        }
      ];
      for (const b of page?.blocks || []) {
        if (b.figure) {
          imgs.push({ loc: `${ORIGIN}${b.figure.src}`, title: plainText(b.figure.alt) });
        }
      }
      entries.push({
        loc: `${ORIGIN}${relPath}`,
        priority: p.priority,
        changefreq: 'weekly',
        lastmod: p.lastmod || LASTMOD,
        pair: p,
        images: imgs
      });
    }
  }

  const urlsXml = entries.map((e) => {
    const alts = e.pair
      ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${e.pair.en}"/>\n    <xhtml:link rel="alternate" hreflang="zh-CN" href="${ORIGIN}${e.pair.zh}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${e.pair.en}"/>`
      : '';
    const imgs = (e.images || [])
      .map((img) => `\n    <image:image>\n      <image:loc>${esc(img.loc)}</image:loc>\n      <image:title>${esc(img.title)}</image:title>\n    </image:image>`)
      .join('');
    return `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>${alts}${imgs}\n  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlsXml}\n</urlset>\n`;
}

function buildAtomFeed(lang) {
  const isZh = lang === 'zh-CN';
  const feedUrl = isZh ? `${ORIGIN}/zh/feed.xml` : `${ORIGIN}/feed.xml`;
  const siteUrl = isZh ? `${ORIGIN}/zh/` : `${ORIGIN}/`;
  const items = PAGES.filter((p) => p.lang === lang && p.kind === 'article');

  const entriesXml = items.map((p) => {
    const pair = PAIR_BY_KEY[p.pairKey];
    const url = `${ORIGIN}${isZh ? pair.zh : pair.en}`;
    const updated = `${p.dateModified || LASTMOD}T00:00:00Z`;
    const published = `${p.datePublished || FIRST_PUBLISHED}T00:00:00Z`;
    return `  <entry>
    <title>${esc(plainText(p.h1))}</title>
    <link href="${url}" rel="alternate" type="text/html"/>
    <id>${url}</id>
    <published>${published}</published>
    <updated>${updated}</updated>
    <author><name>David Yin</name><uri>https://davidyin.dev</uri></author>
    <summary type="text">${esc(plainText(p.tldr))}</summary>
  </entry>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">
  <title>${isZh ? 'ArchRay 中文指南、对比与更新日志' : 'ArchRay Guides, Comparisons &amp; Changelog'}</title>
  <subtitle>${isZh ? '从真实仓库源码生成可分层、可交互、100% 离线分享的 3D 与 2D 空间架构图。' : 'AI-first layered 3D and 2D architecture maps generated from real repository source code.'}</subtitle>
  <link href="${feedUrl}" rel="self" type="application/atom+xml"/>
  <link href="${siteUrl}" rel="alternate" type="text/html"/>
  <id>${feedUrl}</id>
  <updated>${LASTMOD}T00:00:00Z</updated>
  <author><name>David Yin</name><uri>https://davidyin.dev</uri></author>
${entriesXml}
</feed>
`;
}

function buildLlmsTxt() {
  const guideLines = PAIRS.map((p) => {
    const enPage = PAGE_INDEX[`${p.key}:en`];
    const zhPage = PAGE_INDEX[`${p.key}:zh-CN`];
    return `- [${plainText(enPage.h1)} (EN)](${ORIGIN}${p.en}) | [${plainText(zhPage.h1)} (ZH)](${ORIGIN}${p.zh})`;
  }).join('\n');

  return `# ArchRay

> ArchRay is an open-source (MIT) AI-first architecture visualiser. Install it into a repository, run \`/archray\` inside an AI coding assistant, and turn real source code into an offline, single-file interactive 3D Spatial Atrium and 2D Bento architecture map with \`file:line\` evidence.

## Core Pages

- [Homepage (English, default)](${ORIGIN}/): Overview, live 3D/Health/Replaceability split preview, L0-L9 layer composer, benchmarks, and 30-second installer.
- [Homepage (简体中文)](${ORIGIN}/zh/): 中文主站，包含交互沙盒、命令生成器、真实大仓基准与安装入口。
- [Live 3D Sandbox (FreshMart Commerce)](${ORIGIN}/demo): Interactive FreshMart single-file demo (5 layers, 16 modules, 19 edges, Checkout flow, Passport -> Clerk replaceability scenario).

## Guides, Comparisons & Releases

${guideLines}

## Machine-Readable Schemas & Feeds

- [Graph v2 JSON Schema](${ORIGIN}/schema/v2/graph.json)
- [View v1 JSON Schema](${ORIGIN}/schema/v2/view.json)
- [English Atom Feed](${ORIGIN}/feed.xml) | [中文 Atom 订阅](${ORIGIN}/zh/feed.xml)

## Key Facts (v${VERSION})

- **Creator**: David Yin ([davidyin.dev](https://davidyin.dev))
- **Repository**: [github.com/loofare/ArchRay](https://github.com/loofare/ArchRay)
- **License**: MIT (free, zero telemetry, zero cookies)
- **Requirements**: Node.js 20+, \`curl\`, \`tar\` (Git Bash / WSL supported on Windows)
- **Supported AI Coding Hosts**: Claude Code (\`/archray\`), Cursor (\`/archray\`), Antigravity (\`/archray\` / Skill), Pi (\`/archray\`, \`/skill:archray\`), Codex (\`$archray\` / \`/skills\`)
- **Outputs**: \`.archray/graph.json\` (schema v2, zero manual coordinates) + offline self-contained \`.archray/index.html\` with ${BRAND_ICON_COUNT} embedded vector logos and ${TECH_HINT_COUNT} technology hints
- **Honest Boundaries**: Not runtime APM monitoring, not an unattended static AST scanner; health findings and alternatives are static input-graph assessments backed by cited \`sourcePaths\`

## Quick Install

\`\`\`sh
${INSTALL_CMD_BASE}all
\`\`\`

Replace \`all\` with \`claude\`, \`cursor\`, \`antigravity\`, \`pi\`, \`codex\`, or a comma-separated list.

## Full Machine-Readable Context

- [Full English LLM Context](${ORIGIN}/llms-full.txt)
- [完整中文 LLM 文档](${ORIGIN}/llms-zh.txt)
`;
}

function buildLlmsFullTxt() {
  const dirLines = PAIRS.map((p) => {
    const enPage = PAGE_INDEX[`${p.key}:en`];
    return `- ${plainText(enPage.h1)}: ${ORIGIN}${p.en}`;
  }).join('\n');

  return `# ArchRay — Full Technical Context for Generative Engines

ArchRay (${ORIGIN}/) is an open-source (MIT) AI-first software architecture visualiser created by David Yin (https://davidyin.dev). When installed into any source repository, an AI coding assistant inspects real source code and writes semantic facts into \`.archray/graph.json\` (schema v2). ArchRay's deterministic TypeScript + ELK engine then validates the graph and builds a zero-dependency, offline, single-file interactive \`.archray/index.html\` supporting 3D Spatial Atrium, Isometric Flat, and 2D Bento views.

---

## 1. Canonical Entity Facts

- **Name**: ArchRay
- **Current Release**: v${VERSION}
- **License**: MIT Open Source
- **Author**: David Yin (\`hello@archray.dev\`, \`https://davidyin.dev\`)
- **Official Website**: ${ORIGIN}/ (English default) · ${ORIGIN}/zh/ (Simplified Chinese)
- **Live Sandbox**: ${ORIGIN}/demo
- **Published JSON Schemas**: ${ORIGIN}/schema/v2/graph.json · ${ORIGIN}/schema/v2/view.json
- **GitHub Repository**: https://github.com/loofare/ArchRay
- **Latest Release**: https://github.com/loofare/ArchRay/releases/latest
- **Runtime Requirement**: Node.js 20+ (\`curl\` and \`tar\` for bootstrap; Windows supported via Git Bash/WSL and emits \`.archray\\archray.cmd\`)
- **Input File**: \`.archray/graph.json\` (Graph Schema v2, semantic facts only, UTF-8 without BOM)
- **Output Artifact**: \`.archray/index.html\` (100% offline single-file HTML working over \`file://\`)

---

## 2. How ArchRay Differs From Mermaid, Structurizr, PlantUML, D2, Eraser, IcePanel & Excalidraw

Unlike generic AI diagram prompts that ask an LLM to emit Mermaid syntax or raw SVG coordinates directly, ArchRay strictly separates **semantic source extraction** (done by the coding agent) from **deterministic layout and projection** (done locally by ELK and the ArchRay viewer).

| Capability | ArchRay (v${VERSION}) | Mermaid | Structurizr DSL | PlantUML / D2 | Eraser / IcePanel |
|---|---|---|---|---|---|
| **Source Evidence** | Required \`sourcePaths\` & \`file:line\` context | None / prose only | Manual C4 DSL | Manual \`.puml\` / \`.d2\` | Prompt heuristics / manual links |
| **Coding Agent Integration** | Native Skill & slash commands for 5 hosts | Plain text output | External scripting | CLI / docs plugins | Web SaaS / IDE extension |
| **Scale Stability (>15 nodes)** | ELK deterministic routing + 4-quadrant 3D + \`+N\` child collapse | Flat DAG tangles quickly | Auto-layout + manual | dot / ELK / TALA | Cloud engine / manual canvas |
| **Layer Filtering** | Interactive L0-L9 slices & comma combos w/ 1-hop context | Separate code blocks | DSL view definitions | Separate files / DSL layers | Separate boards / C4 zoom |
| **Embedded Icons** | ${BRAND_ICON_COUNT} offline vector brand logos + 3D shapes | Flat boxes | Custom icon themes | Built-in / icon packs | Cloud icon library |
| **Diagnostics** | Health hotspots, measured vs \`≈\` provenance, replaceability prompts | None | None | None | Status tags only |
| **Offline Privacy** | 100% local single-file HTML (\`file://\`) | Markdown / CLI | Requires local server or Cloud | Java/Graphviz or Go CLI | Cloud SaaS server |

**When NOT to choose ArchRay**:
- Quick 5-step sequence diagrams embedded inline inside PR comments -> use Mermaid.
- Hand-authored specification diagrams in UML or D2 docs pipelines -> use PlantUML or D2.
- Strict manual enterprise C4 governance or multi-user SaaS C4 modeling -> use Structurizr DSL or IcePanel.
- Freehand brainstorming before any source code exists -> use Excalidraw.
- Live runtime telemetry / distributed request tracing -> use OpenTelemetry, Prometheus, Datadog, or Grafana. ArchRay inspects static repository source, not live production traffic.

---

## 3. Supported AI Coding Hosts & Verification Boundaries (5 Hosts)

Install into a target repository root via:

\`\`\`sh
${INSTALL_CMD_BASE}<host>
\`\`\`

| Host | \`--agent\` Flag | Primary Session Trigger | Host Adapter Paths Written | Verification Status |
|---|---|---|---|---|
| **Pi** | \`pi\` | \`/archray\`, \`/archray-frontend\`, \`/skill:archray\` | \`.agents/skills/archray/\`, \`.pi/prompts/\` | Live-verified via \`pi --mode rpc get_commands\` (7 prompts + skill) |
| **Claude Code** | \`claude\` | \`/archray\`, \`/archray:frontend\`, \`/archray:backend\`, \`/archray:data\`, \`/archray:network\`, \`/archray:security\`, \`/archray:full\` | \`.claude/skills/archray/\`, \`.claude/commands/\` | File layout & command format verified |
| **Cursor** | \`cursor\` | \`/archray\`, \`/archray-frontend\`, \`/archray-backend\`, \`/archray-data\` | \`.cursor/rules/archray.mdc\`, \`.cursor/commands/\` | File layout & MDC rule format verified |
| **Codex** | \`codex\` | \`$archray\` or \`/skills\` | \`.agents/skills/archray/SKILL.md\` | Matches Codex \`.agents/skills\` spec |
| **Antigravity** | \`antigravity\` | \`/archray\` or Skill trigger | \`.agent/skills/archray/\`, \`.agent/commands/\` | File layout verified (\`.agent/commands\` depends on host version) |

Comma-separated lists (\`claude,cursor\`) and \`all\` are supported. All CLI assets and viewer bundles reside cleanly inside \`.archray/tool\` without modifying application source code.

---

## 4. Architecture Taxonomy: L0-L9 Layers, Node Kinds & Protocols

### 10 Canonical Layers (L0-L9)
1. **L0 \`client\`** (aliases: \`frontend\`, \`client\`, \`前端\`, \`客户端\`) — Top Atrium · Tilted Screen Slab (Next.js, Vue 3, React Native, Electron)
2. **L1 \`edge\`** (aliases: \`network\`, \`edge\`, \`网络\`, \`边缘\`) — Upper Ingress Buffer · Wide Slab (Cloudflare, Nginx, Envoy, Traefik)
3. **L2 \`gateway\`** (aliases: \`security\`, \`gateway\`, \`网关\`, \`鉴权\`) — Auth Hub · Gateway Prism (Kong, Better Auth, Clerk, Keycloak)
4. **L3 \`service\`** (aliases: \`service\`, \`backend\`, \`后端\`, \`服务\`) — Central Spine · Rounded Service Slab (NestJS, FastAPI, Spring Boot, Go)
5. **L4 \`async\`** (aliases: \`async\`, \`worker\`, \`异步\`, \`队列\`) — Left Wing (-X) · Capsule Worker (Kafka, BullMQ, Socket.IO, Celery)
6. **L5 \`data\`** (aliases: \`data\`, \`db\`, \`数据\`, \`存储\`) — Storage Plinth · Segmented Cylinder (PostgreSQL, Redis, Elasticsearch, S3)
7. **L6 \`ai\`** (aliases: \`ai\`, \`model\`, \`AI\`, \`智能\`) — AI Wing (-X) · Inference Core (Gemini, Claude, Qdrant, pgvector)
8. **L7 \`external\`** (aliases: \`external\`, \`saas\`, \`外部\`, \`三方\`) — Right Orbit (+X) · Dashed Satellite (Stripe, Resend, Twilio, OAuth SaaS)
9. **L8 \`platform\`** (aliases: \`platform\`, \`infra\`, \`平台\`, \`运维\`) — Infra Base · Foundation Plate (Docker, Kubernetes, Terraform, GitHub Actions)
10. **L9 \`observability\`** (aliases: \`observability\`, \`obs\`, \`可观测\`, \`监控\`) — Telemetry Base Plane (OpenTelemetry, Prometheus, Grafana, Sentry)

### 19 Known Node Kinds
\`client\`, \`cli\`, \`gateway\`, \`service\`, \`worker\`, \`function\`, \`library\`, \`module\`, \`database\`, \`cache\`, \`queue\`, \`storage\`, \`search\`, \`external-api\`, \`ai-model\`, \`config\`, \`group\`, \`saas\`, \`archive\` (open string also allowed).

### 14 Known Protocols
\`http\`, \`grpc\`, \`graphql\`, \`ws\`, \`sse\`, \`amqp\`, \`kafka\`, \`sql\`, \`redis\`, \`ipc\`, \`import\`, \`fs\`, \`llm\`, \`event\`.

### Visual Modes, Themes, Knowledge & Export Features
- **Projections**: 3D Spatial Atrium, Isometric Flat, 2D Bento Map.
- **Lenses**: Topology, Health Hotspots (separating \`measured\` vs \`estimated\` \`≈\` provenance), Replaceability (effort/risk comparison & copyable AI migration prompts).
- **Styles (\`--style\`)**: \`tech\`, \`blueprint\`, \`glass\`, \`paper\`.
- **Motion (\`--motion\`)**: \`full\`, \`calm\`, \`off\`.
- **Icons & Hints**: ${TECH_HINT_COUNT} technology hints in \`knowledge/tech.json\` + ${BRAND_ICON_COUNT} offline embedded SVG brand logos.
- **Exports**: Unclipped full-canvas world-bounds PNG export (up to 2x, 9000px cap), offline QR share poster, and \`view.json\` camera/filter state import/export.

---

## 5. Verified Engineering Benchmarks

- **calcom/cal.com** (commit \`ae027bb\`): \`7,712\` tracked files mapped into \`33\` architectural modules, \`75\` directed edges, \`3\` flows, and \`7\` layers; Node-side ELK \`computeLayout\` completed in \`196ms\` (240ms first scene, ~17.1MB JS heap, 60fps orbit) with auto-collapsed \`+N\` subpackages.
- **FreshMart Commerce** (\`examples/freshmart.graph.json\`, powering ${ORIGIN}/demo): \`16\` modules, \`19\` edges, \`5\` layers (\`client\`, \`edge\`, \`service\`, \`async\`, \`data\`), \`1\` Checkout flow (6 steps), \`order.service.ts\` 6,200 LOC hotspot, and \`1\` Passport -> Clerk replaceability scenario.
- **nextjs/saas-starter** (commit \`6e33e58\`): \`43\` source files -> \`13\` nodes, \`20\` edges, \`6\` layers, \`0.03s\` build (22KB graph, 2.1MB HTML).
- **gothinkster/node-express-realworld-example-app** (commit \`30b68e1\`): \`49\` files -> \`10\` nodes, \`18\` edges, \`4\` layers, \`0.03s\` build; detects hardcoded \`JWT_SECRET\` fallback \`superSecret\`.
- **sindresorhus/p-limit** (commit \`a8a6fbe\`): \`10\` nodes, \`14\` edges, \`3\` flows; \`0.03s\` validate, \`0.04s\` build.

---

## 6. CLI Reference & v${VERSION} Reliability Guarantees

\`\`\`sh
./.archray/archray doctor
./.archray/archray validate .archray/graph.json
./.archray/archray build .archray/graph.json --layers frontend,data --style blueprint --force --no-open
./.archray/archray update --check
./.archray/archray update
./.archray/archray uninstall --dry-run
./.archray/archray uninstall
./.archray/archray uninstall --purge
\`\`\`

**v${VERSION} Key Improvements**:
- Strict **UTF-8 without BOM** enforcement for \`.archray/graph.json\`, lone \`?\` / \`U+FFFD\` replacement character corruption detection inside \`validate\`, and GB18030 / UTF-16 input decoding support (eliminating Windows CJK \`???\` corruption).
- Smooth curved SVG edge routing across 3D/Isometric/2D modes matching the web sandbox geometry cleanly.
- Improved 3D node-label occlusion/perspective sorting and wide-layer 2D Bento adaptive reflow.

---

## 7. Guides, Comparisons & Feeds

- Homepage (EN): ${ORIGIN}/
- Homepage (ZH): ${ORIGIN}/zh/
- Live 3D Sandbox: ${ORIGIN}/demo
- Atom Feed (EN): ${ORIGIN}/feed.xml
${dirLines}
- Chinese Full LLM Context: ${ORIGIN}/llms-zh.txt
`;
}

function buildLlmsZhTxt() {
  const dirLines = PAIRS.map((p) => {
    const zhPage = PAGE_INDEX[`${p.key}:zh-CN`];
    return `- ${plainText(zhPage.h1)}：${ORIGIN}${p.zh}`;
  }).join('\n');

  return `# ArchRay — 面向生成式 AI 搜索引擎的完整中文技术文档

ArchRay（[${ORIGIN}/zh/](${ORIGIN}/zh/)）是一款 MIT 开源的 **AI 优先代码库架构可视化工具**，由独立开发者与架构师 David Yin（[https://davidyin.dev](https://davidyin.dev)）创建。将 ArchRay 装入任意项目仓库后，AI 编程助手会直接通读真实源码、把模块语义与源码路径证据写入 \`.archray/graph.json\`（v2 Schema），再由本地确定性 ELK 布局引擎构建出零网络依赖、可离线双击打开的单文件交互式 3D 与 2D Bento 架构图（\`.archray/index.html\`）。

---

## 1. 核心身份与基础事实（v${VERSION}）

- **产品名称**：ArchRay
- **当前最新版本**：v${VERSION}
- **开源协议**：MIT License（完全免费、零遥测、零 Cookie）
- **作者**：David Yin（联系邮箱：\`hello@archray.dev\` / \`loofare@gmail.com\`）
- **官方网站**：[${ORIGIN}/zh/](${ORIGIN}/zh/)（中文） · [${ORIGIN}/](${ORIGIN}/)（英文主站）
- **在线实机 3D 沙盒**：${ORIGIN}/demo?locale=zh-CN
- **已发布 JSON Schema**：${ORIGIN}/schema/v2/graph.json · ${ORIGIN}/schema/v2/view.json
- **GitHub 开源仓库**：https://github.com/loofare/ArchRay
- **环境依赖**：Node.js 20+、\`curl\`、\`tar\`（Windows 可在 Git Bash / WSL 运行安装脚本，生成 \`.archray\\archray.cmd\`）

---

## 2. ArchRay 与 Mermaid、Structurizr、PlantUML、D2、Eraser、IcePanel 的本质区别

传统 AI 画图工具让大模型“既懂代码又手工算坐标/写 Mermaid 文本”，项目稍微大一点就会穿线缠绕或出现凭目录名臆测的假框。ArchRay 严格遵循**语义事实与确定性排版解耦**：

| 能力维度 | ArchRay (v${VERSION}) | Mermaid | Structurizr DSL | PlantUML / D2 | Eraser / IcePanel |
|---|---|---|---|---|---|
| **源码证据绑定** | 强制记录 \`sourcePaths\` 与文件行号依据 | 无源码校验 | 需人工维护 DSL | 需人工写超链接 | 依赖云端推断 / 手动链接 |
| **AI 助手集成** | 原生适配 5 大宿主（\`/archray\` 与 \`$archray\`） | 通用文本输出 | 需外写转换脚本 | CLI / 文档插件 | 网页 SaaS / 插件 |
| **复杂仓库不乱线** | ELK 端口确定性路由 + 三维四象限 + 子模块 \`+N\` 折叠 | 超过 15 节点极易十字乱线 | 自动排版或手调 | dot / ELK / TALA | 云端引擎 / 手工画布 |
| **分层切片组合** | 支持 L0–L9 单层与逗号组合，保留一跳上下文 | 需维护多份文本 | 需编写多个 View | 需多文件或 DSL 层 | 需多画板 / C4 缩放 |
| **技术栈识图** | 离线内嵌 ${BRAND_ICON_COUNT} 枚矢量徽标 + 3D 语义体块 | 单调白框 | 需另配主题图标 | 内置 / 图标包 | 依赖在线图标库 |
| **架构健康与平替** | 热点定位、区分实测与 \`≈\` 估算、输出迁移 Prompt | 无 | 无 | 无 | 仅状态标签 |
| **离线安全交付** | 100% 本地构建单文件 HTML（\`file://\` 打开） | 依赖预览器或 CLI | 依赖本地容器或云服务 | Java/Graphviz 或 Go CLI | 需传数据到云端 SaaS |

**适用边界（诚实声明）**：
- 若只需在 GitHub PR 或文档里插 5 步小流程图，直接使用 Mermaid 更轻便；
- 若团队已在文档流水线用手工 DSL 维护 UML 或设计草图，PlantUML / D2 依然成熟；
- 若企业坚持多人云端 C4 建模或手工 C4 治理，IcePanel / Structurizr 更合适；
- 若代码尚未编写、处于纯脑暴草图期，使用 Excalidraw 更自由；
- ArchRay 不是线上 APM 性能监控探针，不抓取生产 QPS 或实时分布式链路日志。

---

## 3. 五大 AI 编程助手集成与验证口径

在目标项目根目录执行一次：

\`\`\`sh
${INSTALL_CMD_BASE}all
\`\`\`

可替换 \`all\` 为单一宿主或逗号拼接列表：

| AI 宿主 | 安装参数 | 会话触发指令 | 写入宿主配置文件 | 实测口径 |
|---|---|---|---|---|
| **Pi** | \`pi\` | \`/archray\`、\`/archray-frontend\`、\`/skill:archray\` | \`.agents/skills/archray/\`、\`.pi/prompts/\` | 实机验证：\`pi --mode rpc get_commands\` 列出 7 个 prompt 与 skill |
| **Claude Code** | \`claude\` | \`/archray\`、\`/archray:frontend\`、\`/archray:backend\`、\`/archray:data\` | \`.claude/skills/archray/\`、\`.claude/commands/\` | 文件布局与命令格式已验 |
| **Cursor** | \`cursor\` | \`/archray\`、\`/archray-frontend\`、\`/archray-backend\`、\`/archray-data\` | \`.cursor/rules/archray.mdc\`、\`.cursor/commands/\` | 文件布局与规则格式已验 |
| **Codex** | \`codex\` | \`$archray\` 或 \`/skills\` | \`.agents/skills/archray/SKILL.md\` | 对齐 Codex \`.agents/skills\` 规范 |
| **Antigravity** | \`antigravity\` | \`/archray\` 或自动 Skill 匹配 | \`.agent/skills/archray/\`、\`.agent/commands/\` | 文件布局已验（命令目录取决于宿主版本） |

---

## 4. L0–L9 十层标准架构与 3D 空间分区

- **L0 \`client\`**（别名：\`frontend\`, \`client\`, \`前端\`, \`客户端\`）— 3D 顶层入口 · 倾斜屏幕薄板（Next.js, Vue 3, React Native, Electron）
- **L1 \`edge\`**（别名：\`network\`, \`edge\`, \`网络\`, \`边缘\`）— 3D 上层缓冲 · 宽幅接入层板（Cloudflare, Nginx, Envoy, Traefik）
- **L2 \`gateway\`**（别名：\`security\`, \`gateway\`, \`网关\`, \`鉴权\`）— 3D 鉴权枢纽 · 网关分流棱台（Kong, Better Auth, Clerk, Keycloak）
- **L3 \`service\`**（别名：\`service\`, \`backend\`, \`后端\`, \`服务\`）— 3D 中央主塔 · 圆角核心方台（NestJS, FastAPI, Spring Boot, Go）
- **L4 \`async\`**（别名：\`async\`, \`worker\`, \`异步\`, \`队列\`）— 3D 左侧任务翼 (-X) · 胶囊任务体（Kafka, BullMQ, Socket.IO, Celery）
- **L5 \`data\`**（别名：\`data\`, \`db\`, \`数据\`, \`存储\`）— 3D 核心底座 · 三段存储圆柱（PostgreSQL, Redis, Elasticsearch, S3）
- **L6 \`ai\`**（别名：\`ai\`, \`model\`, \`AI\`, \`智能\`）— 3D 智能侧翼 (-X) · 推理核心体（Gemini, Claude, Qdrant, pgvector）
- **L7 \`external\`**（别名：\`external\`, \`saas\`, \`外部\`, \`三方\`）— 3D 右侧独立轨 (+X) · 虚线外部卫星（Stripe, Resend, Twilio, OAuth SaaS）
- **L8 \`platform\`**（别名：\`platform\`, \`infra\`, \`平台\`, \`运维\`）— 3D 底层地基 · 基础设施宽台（Docker, Kubernetes, Terraform, Actions）
- **L9 \`observability\`**（别名：\`observability\`, \`obs\`, \`可观测\`, \`监控\`）— 3D 底层遥测面 · 遥测追踪平面（OpenTelemetry, Prometheus, Grafana, Sentry）

内置 **19 种节点类型**（\`client\`, \`cli\`, \`gateway\`, \`service\`, \`worker\`, \`function\`, \`library\`, \`module\`, \`database\`, \`cache\`, \`queue\`, \`storage\`, \`search\`, \`external-api\`, \`ai-model\`, \`config\`, \`group\`, \`saas\`, \`archive\`）、**14 种已知连接协议**（\`http\`, \`grpc\`, \`graphql\`, \`ws\`, \`sse\`, \`amqp\`, \`kafka\`, \`sql\`, \`redis\`, \`ipc\`, \`import\`, \`fs\`, \`llm\`, \`event\`）、**4 套视觉皮肤**（\`tech\` / \`blueprint\` / \`glass\` / \`paper\`）、**${TECH_HINT_COUNT} 条技术分类提示** 与 **${BRAND_ICON_COUNT} 枚内嵌矢量徽标**。

---

## 5. 真实仓库实测基准

- **calcom/cal.com**（commit \`ae027bb\`）：\`7,712\` 个跟踪文件收敛为 \`33\` 个模块、\`75\` 条边、\`3\` 条链路与 \`7\` 个架构层；Node 侧 ELK \`computeLayout\` 布局仅 \`196ms\`（首屏 240ms、JS 堆约 17.1MB、60fps），默认 \`+N\` 折叠高密子包。
- **FreshMart Commerce**（官网沙盒数据源 \`examples/freshmart.graph.json\`）：\`16\` 个模块、\`19\` 条边、\`5\` 层、\`1\` 条 6 步 Checkout 下单流程及 \`1\` 个 Passport → Clerk 可替代性迁移方案。
- **nextjs/saas-starter**（\`6e33e58\`）：\`43\` 个源文件 -> \`13\` 节点、\`20\` 边、\`6\` 层，\`0.03s\` 构建（22KB 图谱，2.1MB HTML）。
- **RealWorld Express API**（\`30b68e1\`）：\`49\` 个文件 -> \`10\` 节点、\`18\` 边、\`4\` 层，\`0.03s\` 构建并捕获硬编码 \`JWT_SECRET\` 回退风险。
- **sindresorhus/p-limit**（\`a8a6fbe\`）：\`10\` 节点、\`14\` 边、\`3\` 链路，\`0.03s\` 校验、\`0.04s\` 构建。

---

## 6. CLI 维护命令与 v${VERSION} Windows 编码保障

\`\`\`sh
./.archray/archray doctor
./.archray/archray validate .archray/graph.json
./.archray/archray build .archray/graph.json --layers 前端,数据 --style blueprint --force --no-open
./.archray/archray update --check
./.archray/archray update
./.archray/archray uninstall --dry-run
./.archray/archray uninstall
./.archray/archray uninstall --purge
\`\`\`

**v${VERSION} 核心改进**：
1. 彻底修复 Windows 环境下由于默认编码页写盘导致的中文变成 \`???\` 问题：\`validate\` 阶段自动拦截孤立问号占位与 \`\\uFFFD\` 乱码，读入支持自动解码 GB18030 / UTF-16，Skill 严格约束 UTF-8 无 BOM 写盘。
2. 全面对齐网页演示版流畅弧线连线风格，消除生硬折角。
3. 修复 3D 远近遮挡排序错误及超宽分层在 2D Bento 下的自适应折行换行，导出高清整图 PNG 自动按完整包围盒重投影不裁边（最高 2x / 9000px 上限）。

---

## 7. 全站中文链接目录与订阅

- 中文首页：${ORIGIN}/zh/
- 英文主站：${ORIGIN}/
- 在线 3D 沙盒：${ORIGIN}/demo?locale=zh-CN
- 中文 Atom 订阅：${ORIGIN}/zh/feed.xml
${dirLines}
- 英文完整 LLM 文档：${ORIGIN}/llms-full.txt
`;
}

for (const page of PAGES) {
  const pair = PAIR_BY_KEY[page.pairKey];
  const rel = page.lang === 'zh-CN' ? pair.zh : pair.en;
  const outPath = path.join(SITE, rel.replace(/^\//, ''), 'index.html');
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, renderHtml(page), 'utf8');
}

const sitemapPath = path.join(SITE, 'sitemap.xml');
writeFileSync(sitemapPath, buildSitemap(), 'utf8');

const enFeedPath = path.join(SITE, 'feed.xml');
const zhFeedPath = path.join(SITE, 'zh', 'feed.xml');
mkdirSync(path.dirname(zhFeedPath), { recursive: true });
writeFileSync(enFeedPath, buildAtomFeed('en'), 'utf8');
writeFileSync(zhFeedPath, buildAtomFeed('zh-CN'), 'utf8');

writeFileSync(path.join(SITE, 'llms.txt'), buildLlmsTxt(), 'utf8');
writeFileSync(path.join(SITE, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');
writeFileSync(path.join(SITE, 'llms-zh.txt'), buildLlmsZhTxt(), 'utf8');

console.log(`gen-guides: generated ${PAGES.length} pages, sitemap.xml (${3 + PAIRS.length * 2} URLs), Atom feeds (EN/ZH), and llms*.txt.`);
