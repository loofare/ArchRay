/**
 * Shared ArchRay site chrome for generated commercial/advisory pages.
 * Mirrors scripts/gen-guides.mjs: tokens.css -> site.css -> guides.css -> advisories.css.
 * Keep ASSET_VER in sync with the guides generator so one cache-busting version
 * invalidates every generated surface.
 */
export const ORIGIN = 'https://archray.dev';
export const ASSET_VER = '073';

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function jsonLd(value) {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
}

export function fontUrl(isZh) {
  return isZh
    ? 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap';
}

function navHref(isZh, key) {
  const p = isZh ? '/zh' : '';
  if (key === 'home') return `${p || ''}/`;
  if (key === 'guides') return `${p}/guides/`;
  if (key === 'advisories') return `${p}/advisories/`;
  if (key === 'pro') return `${p}/pro/`;
  return '/demo';
}

export function head({ isZh, title, description, url, pair, ogImage, ogAlt, graph, type = 'website' }) {
  const image = ogImage ?? (isZh ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`);
  const alt = ogAlt ?? (isZh ? 'ArchRay 安全升级与持续守护' : 'ArchRay security upgrades and continuous guard');
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="David Yin" />
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
  <meta name="theme-color" content="#f9fafb" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:site_name" content="ArchRay" />
  <meta property="og:locale" content="${isZh ? 'zh_CN' : 'en_US'}" />
  <meta property="og:locale:alternate" content="${isZh ? 'en_US' : 'zh_CN'}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(alt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${esc(alt)}" />
  <link rel="canonical" href="${esc(url)}" />
  <link rel="alternate" hreflang="en" href="${esc(pair.en)}" />
  <link rel="alternate" hreflang="zh-CN" href="${esc(pair.zh)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(pair.en)}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="alternate" type="application/atom+xml" href="${ORIGIN}/${isZh ? 'zh/feed.xml' : 'feed.xml'}" title="${isZh ? 'ArchRay 中文指南与更新' : 'ArchRay Guides & Releases'}" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms.txt" title="ArchRay LLM Summary (EN)" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms-zh.txt" title="ArchRay Full LLM Context (ZH)" />
  <script type="application/ld+json">${jsonLd(graph)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontUrl(isZh)}" rel="stylesheet" />
  <noscript><link href="${fontUrl(isZh)}" rel="stylesheet" /></noscript>
  <link rel="stylesheet" href="/styles/tokens.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/site.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/guides.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/advisories.css?v=${ASSET_VER}" />
</head>`;
}

function relPath(href) {
  if (!href) return '/';
  if (href.startsWith(ORIGIN)) return href.slice(ORIGIN.length) || '/';
  return href;
}

export function header({ isZh, active, pair }) {
  const homeHref = isZh ? '/zh/' : '/';
  const enHref = relPath(pair.en);
  const zhHref = relPath(pair.zh);
  const link = (key, label) => `<a href="${navHref(isZh, key)}"${active === key ? ' class="is-active" aria-current="page"' : ''}>${label}</a>`;
  return `<body>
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
        ${link('home', isZh ? '首页' : 'Home')}
        ${link('guides', isZh ? '指南' : 'Guides')}
        ${link('advisories', isZh ? '安全情报' : 'Advisories')}
        ${link('pro', isZh ? 'Pro 方案' : 'Pro')}
        ${link('demo', isZh ? '实机沙盒' : 'Live Demo')}
      </nav>
      <div class="nav-tools">
        <div class="lang-switch" role="group" aria-label="${isZh ? '语言切换' : 'Language'}">
          <a href="${esc(enHref)}" class="lang-option${isZh ? '' : ' is-active'}"${isZh ? '' : ' aria-current="page"'} hreflang="en" lang="en">EN</a>
          <a href="${esc(zhHref)}" class="lang-option${isZh ? ' is-active' : ''}"${isZh ? ' aria-current="page"' : ''} hreflang="zh-CN" lang="zh-CN">中文</a>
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
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
          <span>GitHub</span><span class="star-glyph" aria-hidden="true">★</span>
        </a>
        <button type="button" class="nav-toggle" id="navToggle" aria-label="${isZh ? '打开导航' : 'Open navigation'}" aria-expanded="false" aria-controls="primaryNav">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>
        </button>
      </div>
    </div>
    <div class="scroll-progress-bar" id="scrollProgressBar" aria-hidden="true"></div>
  </header>`;
}

export function footer(isZh) {
  const p = isZh ? '/zh' : '';
  return `  <footer class="site-footer">
    <div class="wrap footer-row">
      <p style="font-size: 0.88rem;"><strong style="color: var(--ink-strong);">ArchRay</strong> · ${isZh ? 'MIT 开源项目 · AI 优先的空间架构可视化工具' : 'MIT Open-Source Project · AI-First Spatial Architecture Visualizer'}</p>
      <div class="footer-links">
        <a href="${p || ''}/">${isZh ? '首页' : 'Home'}</a>
        <a href="${p}/guides/">${isZh ? '指南' : 'Guides'}</a>
        <a href="${p}/advisories/">${isZh ? '安全情报' : 'Advisories'}</a>
        <a href="${p}/pro/">${isZh ? 'Pro 方案' : 'Pro'}</a>
        <a href="/demo">${isZh ? '全屏沙盒' : 'Live Demo'}</a>
        <a href="${isZh ? '/llms-zh.txt' : '/llms.txt'}">${isZh ? 'llms-zh.txt' : 'llms.txt'}</a>
        <a href="${isZh ? '/zh/feed.xml' : '/feed.xml'}">${isZh ? 'Atom 订阅' : 'Feed'}</a>
        <a href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:hello@archray.dev">hello@archray.dev</a>
      </div>
    </div>
  </footer>
  <script src="/guides.js?v=${ASSET_VER}" defer></script>
</body>
</html>`;
}

export function codeBlock(label, code, isZh) {
  return `<div class="code-block">
  <div class="code-head"><span>${esc(label)}</span><button type="button" class="code-copy-btn" data-copy-code>${isZh ? '复制' : 'Copy'}</button></div>
  <pre><code>${esc(code)}</code></pre>
</div>`;
}

export function breadcrumb(isZh, items) {
  const parts = items.map((item, i) => i === 0 ? item : `<span class="guide-crumb-sep" aria-hidden="true">/</span>${item}`);
  return `<nav class="guide-crumb" aria-label="${isZh ? '面包屑导航' : 'Breadcrumb'}">${parts.join('')}</nav>`;
}
