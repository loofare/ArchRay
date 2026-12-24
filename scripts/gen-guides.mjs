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
import { header as chromeHeader, footer as chromeFooter, fontUrl as chromeFontUrl, GUIDES_HUB_PAIR, LANGS, LANG_ORDER } from './site-chrome.mjs';
import { EXTRA_HUBS, HUB_UI } from './guides-hub-i18n.mjs';
import { COMPARE_I18N_UI, EXTRA_COMPARE_PAGES } from './compare-i18n.mjs';
import { BRAND_ICON_COUNT, buildGuideGraph, FIRST_PUBLISHED, ORIGIN, plainText, TECH_HINT_COUNT, VERSION } from './seo-schema.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const ASSET_VER = '079';
const COMPARE_PAIR = Object.fromEntries(
  LANG_ORDER.map((k) => [k, `${ORIGIN}${LANGS[k].prefix || ''}/compare/mermaid-structurizr-eraser/`]),
);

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

function codeBlock(label, code, langKeyOrZh) {
  const copyLabel = typeof langKeyOrZh === 'string' && LANGS[langKeyOrZh]
    ? LANGS[langKeyOrZh].copy
    : langKeyOrZh ? '复制' : 'Copy';
  return `<div class="code-block">
  <div class="code-head"><span>${esc(label)}</span><button type="button" class="code-copy-btn" data-copy-code>${esc(copyLabel)}</button></div>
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

function faqSection(items, langKeyOrZh) {
  if (!items || !items.length) return '';
  const ui = typeof langKeyOrZh === 'string' && COMPARE_I18N_UI[langKeyOrZh]
    ? COMPARE_I18N_UI[langKeyOrZh]
    : langKeyOrZh ? COMPARE_I18N_UI.zh : COMPARE_I18N_UI.en;
  const heading = ui.faqHeading;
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
    parts.push(b.heading, ...(b.paragraphs || []), ...(b.bullets || []), ...(b.steps || []));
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
  const isExtraPage = Boolean(page.langKey && page.rel);
  const pair = isExtraPage ? null : PAIR_BY_KEY[page.pairKey];
  const langKey = page.langKey || (page.lang === 'zh-CN' ? 'zh' : 'en');
  const isZh = langKey === 'zh';
  const isHub = page.kind === 'hub';
  const isSixCompare = page.pairKey === 'compare';
  const isSixLocale = isHub || isSixCompare;
  const relPath = isExtraPage ? page.rel : (isZh ? pair.zh : pair.en);
  const canonicalUrl = `${ORIGIN}${relPath}`;
  const enUrl = isHub ? GUIDES_HUB_PAIR.en : isSixCompare ? COMPARE_PAIR.en : `${ORIGIN}${pair.en}`;
  const zhUrl = isHub ? GUIDES_HUB_PAIR.zh : isSixCompare ? COMPARE_PAIR.zh : `${ORIGIN}${pair.zh}`;
  const sixPair = isHub ? GUIDES_HUB_PAIR : isSixCompare ? COMPARE_PAIR : null;
  const headerPair = sixPair || { en: enUrl, zh: zhUrl };
  const hubUi = HUB_UI[langKey] || HUB_UI.en;
  const artUi = COMPARE_I18N_UI[langKey] || COMPARE_I18N_UI.en;
  const prefix = LANGS[langKey]?.prefix || '';
  const ogImage = isZh ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`;
  const ogAlt = isZh
    ? 'ArchRay 分享卡：给代码库拍张立体架构透视图'
    : 'ArchRay share card: a 3D architecture X-ray of your codebase';

  const fontUrl = chromeFontUrl(langKey);

  const installHref = `${prefix || ''}/#how`;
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
    ? `<p style="margin-top: 16px; font-size: 0.9rem; color: var(--ink-muted);">${esc(hubUi.direct)}${page.extraLinks.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' · ')}</p>`
    : '';

  if (isHub) {
    const sectionFilter = (sec) => sec.cat || (/安全|Security|MCP|守护|Guard|セキュリティ|보안|Seguridad/.test(sec.heading) ? 'security' : /对比|Comparison|比較|비교|Vergleich|Comparativa/.test(sec.heading) ? 'comparison' : /规范|Schema|Release|更新|日志|仕様|스펙|Spezifikation|Especificaciones/.test(sec.heading) ? 'release' : 'core');
    const enBadge = isExtraPage ? '<span class="lang-tag-pill">EN</span>' : '';
    const sectionsHtml = page.sections.map((sec) => {
      const cat = sectionFilter(sec);
      const rows = sec.rows.map((r) => `<li class="hub-row" data-category="${cat}">
  <a class="hub-row-link" href="${esc(r.href)}">
    <div>
      <span class="hub-row-title">${esc(r.title)}${r.isNative ? '' : enBadge}</span>
      <span class="hub-row-desc">${inlineMarkup(r.desc)}</span>
      <span class="hub-row-meta"><span>${esc(r.category || hubUi.catLabels[cat] || hubUi.catLabels.core)}</span><span>${esc(r.date || dateModified)}</span></span>
    </div>
    <span class="hub-row-arrow" aria-hidden="true">${esc(hubUi.read)}</span>
  </a>
</li>`).join('\n');
      return `<section class="hub-section" data-category="${cat}">
  <h2>${esc(sec.heading)}</h2>
  <ul class="hub-list" style="list-style:none;margin:0;padding:0;">
    ${rows}
  </ul>
</section>`;
    }).join('\n');
    const filtersHtml = `<div class="hub-filters" role="group" aria-label="${esc(hubUi.all)}">
  <button type="button" class="hub-filter is-active" data-filter="all">${esc(hubUi.all)}</button>
  <button type="button" class="hub-filter" data-filter="core">${esc(hubUi.core)}</button>
  <button type="button" class="hub-filter" data-filter="security">${esc(hubUi.security)}</button>
  <button type="button" class="hub-filter" data-filter="comparison">${esc(hubUi.comparison)}</button>
  <button type="button" class="hub-filter" data-filter="release">${esc(hubUi.release)}</button>
</div>`;

    bodyInner = `<div class="guide-shell is-hub">
  <article class="guide-article">
    <span class="eyebrow">${esc(hubUi.eyebrow)}</span>
    <h1>${esc(page.h1)}</h1>
    <p class="guide-lead">${inlineMarkup(page.lead)}</p>
    <div class="guide-meta">
      <span>ArchRay v${VERSION}</span>
      <span><a href="https://davidyin.dev" target="_blank" rel="author nofollow noopener noreferrer">${esc(hubUi.by)}</a></span>
      <span><time datetime="${dateModified}">${esc(hubUi.updated)} ${dateModified}</time></span>
      <span><a href="${esc(demoHref)}">${esc(hubUi.sandbox)}</a></span>
    </div>
    <section class="answer-box" aria-label="${esc(hubUi.summaryLabel)}">
      <div class="answer-box-label">${esc(hubUi.summaryLabel)}</div>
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
      tocItems.push(`<li><a href="#faq">${esc(artUi.faqLabel)}</a></li>`);
    }
    tocHtml = `<aside class="guide-toc" aria-label="${esc(artUi.toc)}">
  <div class="guide-toc-title">${esc(artUi.toc)}</div>
  <ul>${tocItems.join('')}</ul>
</aside>`;

    const blocksHtml = page.blocks.map((b) => {
      const ps = (b.paragraphs || []).map((p) => `<p>${inlineMarkup(p)}</p>`).join('\n');
      const ul = b.bullets
        ? `<ul>${b.bullets.map((li) => `<li>${inlineMarkup(li)}</li>`).join('')}</ul>`
        : '';
      const ol = b.steps
        ? `<ol class="guide-steps">${b.steps.map((li) => `<li>${inlineMarkup(li)}</li>`).join('')}</ol>`
        : '';
      const fig = b.figure ? figureBlock(b.figure) : '';
      const tbl = b.table ? tableBlock(b.table.headers, b.table.rows, b.table.caption) : '';
      const cd = b.code ? codeBlock(b.code.label, b.code.body, langKey) : '';
      return `<section id="${esc(b.id)}">
  <h2>${inlineMarkup(b.heading)}</h2>
  ${ps}
  ${ul}
  ${ol}
  ${fig}
  ${tbl}
  ${cd}
</section>`;
    }).join('\n');

    const relatedRows = Array.isArray(page.relatedLinks)
      ? page.relatedLinks.map((rl) => `<a class="related-link" href="${esc(rl.href)}">
  <span>${esc(rl.label)}</span>
  <span>${esc(artUi.readGuide)}</span>
</a>`).join('\n')
      : (page.related || []).map((rk) => {
        const target = PAGE_INDEX[`${rk}:${page.lang}`];
        if (!target) return '';
        const targetPath = isZh ? PAIR_BY_KEY[rk].zh : PAIR_BY_KEY[rk].en;
        return `<a class="related-link" href="${esc(targetPath)}">
  <span>${esc(target.h1)}</span>
  <span>${esc(artUi.readGuide)}</span>
</a>`;
      }).join('\n');

    const ctaHtml = `<div class="guide-cta-band">
  <div>
    <h2>${esc(artUi.ctaTitle)}</h2>
    <p>${esc(artUi.ctaDesc)}</p>
  </div>
  <div class="guide-cta-actions">
    <a class="btn-ink" href="${esc(installHref)}">${esc(artUi.ctaInstall)} <span class="arrow-amber" aria-hidden="true">→</span></a>
    <a class="btn-outline" href="${esc(demoHref)}">${esc(artUi.ctaDemo)}</a>
  </div>
</div>`;

    const relatedHtml = relatedRows
      ? `<section style="margin-top: 44px;">
  <h2>${esc(artUi.relatedHeading)}</h2>
  <div class="related-list">${relatedRows}</div>
</section>`
      : '';

    const showTopQuickCta = Boolean(
      page.topQuickCta ||
      (page.pairKey && (page.pairKey.startsWith('compare') || /security|rls|sbom|mcp-setup|guardrails/.test(page.pairKey)))
    );
    const proHref = `${LANGS[langKey].prefix || ''}/pro/`;
    const topQuickLabels = {
      en: { pro: 'Enable PR Gate ($19/mo) →', tag: '0-upload local check:' },
      zh: { pro: '开启 PR 自动门禁 ($19/月) →', tag: '零上传本地秒查：' },
      ja: { pro: 'PR 自動ゲート ($19/月) →', tag: 'ローカル即時検査:' },
      ko: { pro: 'PR 자동 게이트 ($19/월) →', tag: '로컬 즉시 검사:' },
      de: { pro: 'PR-Gate aktivieren ($19/Mo) →', tag: 'Lokaler Check:' },
      es: { pro: 'Activar Puerta PR ($19/mes) →', tag: 'Chequeo local:' },
    }[langKey] || { pro: 'Enable PR Gate ($19/mo) →', tag: '0-upload local check:' };
    const topQuickCtaHtml = showTopQuickCta
      ? `<div class="top-quick-cta">
  <div class="top-quick-cmd"><span>${esc(topQuickLabels.tag)}</span><code>npx -y @archray/cli check --fail-on p0</code></div>
  <div class="top-quick-actions"><a class="btn-solid" href="${esc(proHref)}">${esc(topQuickLabels.pro)}</a></div>
</div>`
      : '';

    bodyInner = `<div class="guide-shell">
  <article class="guide-article">
    <h1>${esc(page.h1)}</h1>
    <p class="guide-lead">${inlineMarkup(page.lead)}</p>
    <div class="guide-meta">
      <span>ArchRay v${VERSION}</span>
      <span><a href="https://davidyin.dev" target="_blank" rel="author nofollow noopener noreferrer">${esc(artUi.by)}</a></span>
      <span><time datetime="${dateModified}">${esc(artUi.updated)} ${dateModified}</time></span>
      <span>MIT Open Source</span>
    </div>
    <section class="answer-box" aria-label="${esc(artUi.answerLabel)}">
      <div class="answer-box-label">${esc(artUi.answerLabel)}</div>
      <p>${inlineMarkup(page.tldr)}</p>
    </section>
    ${topQuickCtaHtml}
    ${extraLinksHtml}
    ${blocksHtml}
    ${faqSection(page.faqs, langKey)}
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
  <meta name="theme-color" content="#FBF6EC" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:type" content="${page.kind === 'hub' ? 'website' : 'article'}" />${articleOgMeta}
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:site_name" content="ArchRay" />
  <meta property="og:locale" content="${LANGS[langKey].og}" />
${(isSixLocale ? LANG_ORDER.filter((k) => k !== langKey) : [isZh ? 'en' : 'zh']).map((k) => `  <meta property="og:locale:alternate" content="${LANGS[k].og}" />`).join('\n')}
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
  ${sixPair ? LANG_ORDER.map((k) => `<link rel="alternate" hreflang="${LANGS[k].code}" href="${esc(sixPair[k])}" />`).join('\n  ') : `<link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />`}
  <link rel="alternate" hreflang="x-default" href="${enUrl}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="alternate" type="application/atom+xml" href="${feedHref}" title="${isZh ? 'ArchRay 中文指南与更新' : 'ArchRay Guides & Releases'}" />
  <link rel="describedby" type="text/plain" href="${ORIGIN}/llms.txt" />
  <link rel="alternate" type="text/markdown" href="${canonicalUrl}index.md" title="${esc(page.title)} (Markdown)" />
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
${chromeHeader({ lang: langKey, active: 'guides', pair: headerPair })}

  <main id="main" class="wrap guide-main">
    <nav class="guide-crumb" aria-label="${esc(LANGS[langKey].crumbAria)}">${crumbHtml}</nav>
    ${bodyInner}
  </main>

${chromeFooter({ lang: langKey })}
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
    if (p.key === 'guides-hub' || p.key === 'compare') {
      const sixPair = p.key === 'guides-hub' ? GUIDES_HUB_PAIR : COMPARE_PAIR;
      const suffix = p.key === 'guides-hub' ? '/guides/' : '/compare/mermaid-structurizr-eraser/';
      for (const langKey of LANG_ORDER) {
        const prefix = LANGS[langKey].prefix || '';
        entries.push({
          loc: `${ORIGIN}${prefix}${suffix}`,
          priority: p.priority,
          changefreq: 'weekly',
          lastmod: p.lastmod || LASTMOD,
          sixPair,
          images: [{
            loc: langKey === 'zh' ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`,
            title: p.key === 'guides-hub' ? 'ArchRay Guides' : 'ArchRay vs Mermaid, Structurizr & Eraser'
          }]
        });
      }
      continue;
    }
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
    const alts = e.sixPair
      ? `\n    ${LANG_ORDER.map((k) => `<xhtml:link rel="alternate" hreflang="${LANGS[k].code}" href="${esc(e.sixPair[k])}"/>`).join('\n    ')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(e.sixPair.en)}"/>`
      : e.pair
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
  const latestDate = items.reduce((mx, p) => ((p.dateModified || LASTMOD) > mx ? (p.dateModified || LASTMOD) : mx), LASTMOD);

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
  <subtitle>${isZh ? '零源码上传的 AI 代码、MCP 供应链与架构安全门禁，附离线 3D/2D 空间架构图。' : 'Zero-upload AI code, MCP supply-chain &amp; architecture security gate with offline 3D and 2D maps.'}</subtitle>
  <link href="${feedUrl}" rel="self" type="application/atom+xml"/>
  <link href="${siteUrl}" rel="alternate" type="text/html"/>
  <id>${feedUrl}</id>
  <updated>${latestDate}T00:00:00Z</updated>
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

> ArchRay is an open-source (MIT) zero-upload AI code, MCP supply-chain & architecture security gate and 3D/2D architecture visualiser. Run \`npx -y @archray/cli check --fail-on p0 --format sarif\` in local terminals or CI to catch exposed Supabase RLS, leaked secrets, poisoned \`SKILL.md\`/\`.mcp.json\` plugins, and reachable CVEs (cutting 66% dependency noise), or run \`/archray\` inside an AI coding assistant to render an offline single-file 3D Spatial Atrium and 2D Bento architecture map with \`file:line\` evidence.

## Core Pages

- [Homepage (English, default)](${ORIGIN}/): Overview, PR security gate, 18 AI/MCP/RLS rules, transparent pricing ($0 MIT / $19 Pro / $39 Team), and 3D sandbox.
- [Homepage (简体中文)](${ORIGIN}/zh/): 中文主站，包含零上传 PR 安全门禁、18 条 AI/MCP/RLS 规则、透明价格对比与交互沙盒。
- [Live 3D Sandbox (FreshMart Commerce)](${ORIGIN}/demo): Interactive FreshMart single-file demo (5 layers, 16 modules, 19 edges, Checkout flow, Passport -> Clerk replaceability scenario).

## Guides, Comparisons & Releases

${guideLines}

## Machine-Readable Schemas & Feeds

- [Graph v2 JSON Schema](${ORIGIN}/schema/v2/graph.json)
- [View v1 JSON Schema](${ORIGIN}/schema/v2/view.json)
- [English Atom Feed](${ORIGIN}/feed.xml) | [中文 Atom 订阅](${ORIGIN}/zh/feed.xml)

## Key Facts (v${VERSION})

- **Creator**: David Yin ([davidyin.dev](https://davidyin.dev))
- **Developer Ecosystem (Day 0 -> Day 1 -> Day 2)**: [InitArch](https://initarch.com/) (Day 0 pre-build software architecture advisor & maintainability Cookbook MCP before AI writes code) · [LLMWorth](https://llmworth.com/) (Day 1 LLM API pricing comparison, token cost calculator & coding model benchmarks) · ArchRay (Day 2 zero-upload AI code/MCP/RLS security gate via \`npx -y @archray/cli check\`, local 3D/2D maps, and MCP tools via \`npx -y @archray/mcp\`)
- **Repository**: [github.com/loofare/ArchRay](https://github.com/loofare/ArchRay)
- **License**: MIT (free local CLI, 18 deterministic AI/MCP/RLS rules with unredacted \`file:line\`, SARIF 2.1.0, 3D/2D viewer, zero telemetry, zero cookies); optional Pro ($19/mo or $149/yr, up to 5 repos) and Team ($39/mo or $299/yr, up to 25 repos flat) cloud threat intel & PR blocking
- **Requirements**: Node.js 20+, \`curl\`, \`tar\` (Git Bash / WSL supported on Windows)
- **Supported AI Coding Hosts & CI**: Claude Code (\`/archray\`), Cursor (\`/archray\`), Antigravity (\`/archray\` / Skill), Pi (\`/archray\`, \`/skill:archray\`), Codex (\`$archray\` / \`/skills\`), and GitHub Actions (\`loofare/ArchRay@v${VERSION}\`)
- **Outputs**: Deterministic PR security gate (\`--format text|json|sarif\`, \`--save-baseline\` / \`--baseline\`, \`--report archray-report.html\`), \`.archray/graph.json\` (schema v2), and offline self-contained \`.archray/index.html\` with ${BRAND_ICON_COUNT} embedded vector logos and ${TECH_HINT_COUNT} technology hints
- **Honest Boundaries**: Not runtime APM monitoring, not an auto-committing bot; all 18 security rules and lockfile triage run 100% locally with zero LLM API key and zero source upload

## Quick Install & CI Gate

\`\`\`sh
npx -y @archray/cli check --fail-on p0 --format sarif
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

ArchRay (${ORIGIN}/) is an open-source (MIT) zero-upload AI code, MCP supply-chain & architecture security gate and 3D/2D software architecture visualiser created by David Yin (https://davidyin.dev). Run \`npx -y @archray/cli check --fail-on p0 --format sarif\` locally or in CI (zero LLM API key, zero source upload) to block exposed Supabase RLS, leaked keys, poisoned \`SKILL.md\`/\`.mcp.json\` plugins, and reachable CVEs (cutting 66% dependency noise), or use \`/archray\` inside an AI coding assistant to render a zero-dependency offline single-file \`.archray/index.html\` supporting 3D Spatial Atrium, Isometric Flat, and 2D Bento views.

---

## 1. Canonical Entity Facts

- **Name**: ArchRay
- **Current Release**: v${VERSION}
- **License & Plans**: MIT Open Source ($0 forever for unredacted \`file:line\` CLI check across 18 baseline rules, SARIF 2.1.0, local Stdio MCP, and offline 3D/2D maps); optional cancel-anytime Stripe subscriptions for Pro ($19/mo or $149/yr, up to 5 repos) and Team ($39/mo or $299/yr, up to 25 repos flat) adding live cloud threat intel, PR merge blocking, \`--baseline\` debt freezes, 72h offline CI grace, and signed HTML/PDF audit reports
- **Author**: David Yin (\`hello@archray.dev\`, \`pro@archray.dev\`, \`https://davidyin.dev\`)
- **Developer Ecosystem (Day 0 -> Day 1 -> Day 2)**: [InitArch](https://initarch.com/) (Day 0 pre-build software architecture advisor & maintainability Cookbook MCP before AI writes code) · [LLMWorth](https://llmworth.com/) (Day 1 LLM API pricing comparison, token cost calculator & coding model benchmarks) · ArchRay (Day 2 zero-upload AI code/MCP/RLS security gate via \`npx -y @archray/cli check\`, local 3D/2D maps, and MCP tools via \`npx -y @archray/mcp\`).
- **Official Website**: ${ORIGIN}/ (English default) · ${ORIGIN}/zh/ (Simplified Chinese)
- **Live Sandbox**: ${ORIGIN}/demo
- **Published JSON Schemas**: ${ORIGIN}/schema/v2/graph.json · ${ORIGIN}/schema/v2/view.json
- **GitHub Repository**: https://github.com/loofare/ArchRay
- **Latest Release**: https://github.com/loofare/ArchRay/releases/latest
- **Runtime Requirement**: Node.js 20+ (\`curl\` and \`tar\` for bootstrap; Windows supported via Git Bash/WSL and emits \`.archray\\archray.cmd\`)
- **Input File**: \`.archray/graph.json\` (Graph Schema v2, semantic facts only, UTF-8 without BOM)
- **Output Artifact**: \`.archray/index.html\` (100% offline single-file HTML working over \`file://\`)

---

## 2. How ArchRay Differs From Snyk, Dependabot, Semgrep, Mermaid, Structurizr & IcePanel

Unlike noisy cloud CVE scanners or generic AI diagram prompts, ArchRay combines **18 deterministic AI/MCP/RLS pre-ship security rules** with **deterministic ELK codebase topology** in one zero-upload local tool.

| Capability | ArchRay (v${VERSION}) | Mermaid | Structurizr DSL | PlantUML / D2 | Eraser / IcePanel |
|---|---|---|---|---|---|
| **Source Evidence** | Required \`sourcePaths\` & \`file:line\` context | None / prose only | Manual C4 DSL | Manual \`.puml\` / \`.d2\` | Prompt heuristics / manual links |
| **AI/MCP/RLS Gate** | 18 deterministic rules + 66% CVE noise cut | None | None | None | None |
| **Scale Stability (>15 nodes)** | ELK deterministic routing + 4-quadrant 3D + \`+N\` child collapse | Flat DAG tangles quickly | Auto-layout + manual | dot / ELK / TALA | Cloud engine / manual canvas |
| **Layer Filtering** | Interactive L0-L9 slices & comma combos w/ 1-hop context | Separate code blocks | DSL view definitions | Separate files / DSL layers | Separate boards / C4 zoom |
| **Embedded Icons** | ${BRAND_ICON_COUNT} offline vector brand logos + 3D shapes | Flat boxes | Custom icon themes | Built-in / icon packs | Cloud icon library |
| **Diagnostics** | Health hotspots, measured vs \`≈\` provenance, replaceability prompts | None | None | None | Status tags only |
| **Offline Privacy** | 100% local single-file HTML (\`file://\`) | Markdown / CLI | Requires local server or Cloud | Java/Graphviz or Go CLI | Cloud SaaS server |

**When NOT to choose ArchRay**:
- Quick 5-step sequence diagrams embedded inline inside PR comments -> use Mermaid.
- Hand-authored specification diagrams in UML or D2 docs pipelines -> use PlantUML or D2.
- Strict manual enterprise C4 governance or multi-user SaaS C4 modeling -> use Structurizr DSL or IcePanel.
- Enterprise-wide multi-language custom AST SAST rule authoring -> pair Semgrep alongside ArchRay.
- Live runtime telemetry / distributed request tracing -> use OpenTelemetry, Prometheus, Datadog, or Grafana.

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

---

## 5. Verified Engineering & Security Benchmarks

- **19 Public AI / MCP / Vibe-Coding Repos Audited Offline** (\`archray check --offline --only-ai\`, zero LLM key): \`supabase-community/supabase-mcp\` 100/100 (A), \`cline/cline\` 100/100 (A), \`microsoft/playwright-mcp\` 97/100 (A), \`github/github-mcp-server\` 97/100 (A), \`upstash/context7\` 97/100 (A); caught real P0/P1 blockers in \`vercel/ai-chatbot\` (57/100 F, 5 \`public.*\` tables missing Supabase RLS), \`firecrawl/firecrawl-mcp-server\` (59/100 F, wildcard CORS \`*\` + \`credentials: true\`), \`stackblitz-labs/bolt.diy\` (49/100 F, tracked \`.env.production\` secret + unauthenticated LLM endpoints), and \`modelcontextprotocol/servers\` (75/100 C, 4 unpinned \`*\` MCP dependencies).
- **calcom/cal.com** (commit \`ae027bb\`): \`7,712\` tracked files mapped into \`33\` modules, \`75\` edges, \`3\` flows, and \`7\` layers in \`196ms\` ELK layout; 66% CVE noise cut (5,025 deps -> 710 raw OSV -> 9 reachable P0).
- **FreshMart Commerce** (\`examples/freshmart.graph.json\`, powering ${ORIGIN}/demo): \`16\` modules, \`19\` edges, \`5\` layers, \`order.service.ts\` 6,200 LOC hotspot, and \`1\` Passport -> Clerk replaceability scenario.

---

## 6. CLI Security Gate Reference & v${VERSION} Capabilities

\`\`\`sh
npx -y @archray/cli check --fail-on p0 --format sarif
npx -y @archray/cli check --save-baseline
npx -y @archray/cli check --baseline --report archray-report.html
./.archray/archray doctor
./.archray/archray validate .archray/graph.json
./.archray/archray build .archray/graph.json --layers frontend,data --style blueprint --force --no-open
./.archray/archray update
\`\`\`

**v${VERSION} Key Capabilities**:
- **Zero-Upload PR & CI Security Gate (\`@archray/cli\` + \`loofare/ArchRay@v${VERSION}\`)**: 18 deterministic AI & Vibe-Coding security rules (\`ARC-AI-001..018\` covering Supabase RLS, leaked keys, \`SKILL.md\`/\`.mcp.json\` poisoning, and blast radius) with SARIF 2.1.0, \`--baseline\` legacy-debt freeze, and signed HTML/PDF reports.
- **Local + Remote MCP Parity (\`@archray/mcp\` + \`https://mcp.archray.dev/mcp\`)**: 6 read-only local tools (including \`audit_ai_security\`) paired with optional Pro/Team live threat intel feeds and 72h offline CI grace.
- **Strict UTF-8 without BOM & Smooth 3D/2D Routing**: Retains v0.7.1 Windows CJK \`???\` corruption guards and unclipped world-bounds PNG export.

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

ArchRay（[${ORIGIN}/zh/](${ORIGIN}/zh/)）是一款 MIT 开源的**零源码上传 AI 代码、MCP 供应链与架构安全门禁及 3D/2D 架构可视化工具**，由独立开发者与架构师 David Yin（[https://davidyin.dev](https://davidyin.dev)）创建。一行 \`npx -y @archray/cli check --fail-on p0 --format sarif\` 即可在本地终端或 CI（无需任何大模型 API Key）拦截 Supabase RLS 裸奔、泄露密钥、投毒 \`SKILL.md\`/\`.mcp.json\` 插件并基于真实暴露拓扑过滤 66% 依赖假警报；同时可在 AI 编程助手中将真实源码构建为离线单文件交互式 3D 与 2D Bento 架构图（\`.archray/index.html\`）。

---

## 1. 核心身份与基础事实（v${VERSION}）

- **产品名称**：ArchRay
- **当前最新版本**：v${VERSION}
- **开源协议与方案**：MIT License（本地 CLI 18 条安全规则完整行号不打码、SARIF 2.1.0、本地 3D/2D 视图与 Stdio MCP 永久 $0、零遥测、零 Cookie）；可选 Pro（$19/月或 $149/年，5 仓）与 Team（$39/月或 $299/年，25 仓扁平配额）解锁实时云端威胁情报、PR 自动阻断、\`--baseline\` 老债冻结与签名级 HTML/PDF 审计报告
- **作者**：David Yin（联系邮箱：\`hello@archray.dev\` / \`pro@archray.dev\`）
- **同系列开发工具生态（Day 0 → Day 1 → Day 2 闭环）**：[InitArch](https://initarch.com/)（Day 0 编码前软件架构顾问与可维护性守则 MCP）· [LLMWorth](https://llmworth.com/)（Day 1 大模型 API 价格对比、Token 成本核算与编程模型评测）· ArchRay（Day 2 零源码上传 AI 代码/MCP 安全门禁 \`npx -y @archray/cli check\`、本地 3D/2D 架构图与安全 MCP \`npx -y @archray/mcp\`）
- **官方网站**：[${ORIGIN}/zh/](${ORIGIN}/zh/)（中文） · [${ORIGIN}/](${ORIGIN}/)（英文主站）
- **在线实机 3D 沙盒**：${ORIGIN}/demo?locale=zh-CN
- **已发布 JSON Schema**：${ORIGIN}/schema/v2/graph.json · ${ORIGIN}/schema/v2/view.json
- **GitHub 开源仓库**：https://github.com/loofare/ArchRay
- **环境依赖**：Node.js 20+、\`curl\`、\`tar\`（Windows 可在 Git Bash / WSL 运行安装脚本，生成 \`.archray\\archray.cmd\`）

---

## 2. ArchRay 与 Snyk、Dependabot、Semgrep、Mermaid、Structurizr 的本质区别

| 能力维度 | ArchRay (v${VERSION}) | Mermaid | Structurizr DSL | PlantUML / D2 | Eraser / IcePanel |
|---|---|---|---|---|---|
| **源码证据绑定** | 强制记录 \`sourcePaths\` 与文件行号依据 | 无源码校验 | 需人工维护 DSL | 需人工写超链接 | 依赖云端推断 / 手动链接 |
| **AI/MCP/RLS 门禁** | 18 条确定性安全规则 + 66% 依赖误报降噪 | 无 | 无 | 无 | 无 |
| **复杂仓库不乱线** | ELK 端口确定性路由 + 三维四象限 + 子模块 \`+N\` 折叠 | 超过 15 节点极易十字乱线 | 自动排版或手调 | dot / ELK / TALA | 云端引擎 / 手工画布 |
| **分层切片组合** | 支持 L0–L9 单层与逗号组合，保留一跳上下文 | 需维护多份文本 | 需编写多个 View | 需多文件或 DSL 层 | 需多画板 / C4 缩放 |
| **技术栈识图** | 离线内嵌 ${BRAND_ICON_COUNT} 枚矢量徽标 + 3D 语义体块 | 单调白框 | 需另配主题图标 | 内置 / 图标包 | 依赖在线图标库 |
| **离线安全交付** | 100% 本地构建单文件 HTML（\`file://\` 打开） | 依赖预览器或 CLI | 依赖本地容器或云服务 | Java/Graphviz 或 Go CLI | 需传数据到云端 SaaS |

---

## 3. 19 个知名开源 AI / MCP 仓库实测基准与大仓性能

- **19 个公开 AI / MCP 仓库离线实测**（\`archray check --offline --only-ai\`，零大模型 Key）：\`supabase-community/supabase-mcp\` 100/100 (A)、\`cline/cline\` 100/100 (A)、\`microsoft/playwright-mcp\` 97/100 (A)、\`github/github-mcp-server\` 97/100 (A)、\`upstash/context7\` 97/100 (A)；真实捕获 \`vercel/ai-chatbot\`（57/100 F，5 张 \`public.*\` 表漏开 RLS）、\`firecrawl-mcp-server\`（59/100 F，\`CORS *\` + \`credentials: true\`）、\`bolt.diy\`（49/100 F，跟踪 \`.env.production\` 密钥与未鉴权 LLM 路由）、\`modelcontextprotocol/servers\`（75/100 C，4 处未锁 \`*\` 依赖）。
- **calcom/cal.com**（commit \`ae027bb\`）：\`7,712\` 个跟踪文件收敛为 \`33\` 个模块、\`75\` 条边与 \`7\` 个架构层，ELK 布局仅 \`196ms\`，按架构暴露面过滤 66% 依赖假警报（5,025 依赖 -> 710 OSV -> 9 条公网可达 P0）。

---

## 4. CLI 安全门禁命令与 v${VERSION} 核心升级

\`\`\`sh
npx -y @archray/cli check --fail-on p0 --format sarif
npx -y @archray/cli check --save-baseline
npx -y @archray/cli check --baseline --report archray-report.html
./.archray/archray doctor
./.archray/archray validate .archray/graph.json
./.archray/archray build .archray/graph.json --layers 前端,数据 --style blueprint --force --no-open
./.archray/archray update
\`\`\`

---

## 5. 全站中文链接目录与订阅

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

for (const hub of EXTRA_HUBS) {
  const outPath = path.join(SITE, hub.rel.replace(/^\//, ''), 'index.html');
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, renderHtml({
    kind: 'hub',
    pairKey: 'guides-hub',
    ...hub,
  }), 'utf8');
}

for (const cmp of EXTRA_COMPARE_PAGES) {
  const outPath = path.join(SITE, cmp.rel.replace(/^\//, ''), 'index.html');
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, renderHtml(cmp), 'utf8');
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

console.log(`gen-guides: generated ${PAGES.length + EXTRA_HUBS.length + EXTRA_COMPARE_PAGES.length} pages, sitemap.xml (${3 + PAIRS.length * 2 + EXTRA_HUBS.length + EXTRA_COMPARE_PAGES.length} URLs), Atom feeds (EN/ZH), and llms*.txt.`);
