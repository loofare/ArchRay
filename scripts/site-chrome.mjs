/**
 * Shared ArchRay site chrome for v076 Warm Paper Print Studio.
 * Keep ASSET_VER in sync with scripts/gen-guides.mjs so one cache-busting
 * version invalidates every generated surface.
 */
export const ORIGIN = 'https://archray.dev';
export const ASSET_VER = '079';
export const PERSON_ID = 'https://davidyin.dev/#person';
export const PERSON_NODE = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'David Yin',
  url: 'https://davidyin.dev',
  sameAs: ['https://github.com/loofare'],
};
export const RELATED_SOFTWARE = [
  {
    '@type': 'SoftwareApplication',
    name: 'InitArch',
    url: 'https://initarch.com/',
    applicationCategory: 'DeveloperApplication',
    description: 'Day 0 pre-build software architecture advisor and maintainability Cookbook MCP before AI writes code.',
  },
  {
    '@type': 'WebApplication',
    name: 'LLMWorth',
    url: 'https://llmworth.com/',
    applicationCategory: 'DeveloperApplication',
    description: 'Day 1 LLM API pricing comparison, token cost calculator, and coding model benchmarks.',
  },
];

export const STRIPE_PORTAL = 'https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00';

export const LANGS = {
  en: {
    key: 'en', code: 'en', prefix: '', label: 'English', short: 'EN', og: 'en_US',
    nav: { home: 'Home', guides: 'Guides', advisories: 'Advisories', pro: 'Pro', demo: 'Live Sandbox' },
    homeAria: 'ArchRay home', themeAria: 'Switch color theme', crumbAria: 'Breadcrumb', copy: 'Copy',
    themeDark: 'Dark', themeLight: 'Light', share: 'Share', menu: 'Open navigation', language: 'Language',
    skip: 'Skip to content',
    footer: 'MIT Open-Source · 3D/2D Architecture Maps, Health Scores & Security Guard',
    footerSub: 'Local CLI & viewer run 100% offline · Cloud Guard & Playbooks via Pro',
    ecoPrefix: 'Ecosystem: ',
    ecoInitArch: ' (Day 0 pre-build architecture)',
    ecoLLMWorth: ' (Day 1 LLM API pricing &amp; benchmarks)',
    madeBy: 'Made by',
    feed: 'Feed', homeLabel: 'Home', guidesLabel: 'Guides', compareLabel: 'Compare', changelogLabel: 'Changelog',
    advisoriesLabel: 'Advisories', proLabel: 'Pro', demoLabel: 'Live Demo',
    termsLabel: 'Terms', privacyLabel: 'Privacy', refundLabel: 'Refunds', billingLabel: 'Manage Billing',
  },
  zh: {
    key: 'zh', code: 'zh-CN', prefix: '/zh', label: '简体中文', short: '简体中文', og: 'zh_CN',
    nav: { home: '首页', guides: '指南', advisories: '安全情报', pro: '商用方案', demo: '实机沙盒' },
    homeAria: 'ArchRay 首页', themeAria: '切换深浅主题', crumbAria: '面包屑导航', copy: '复制',
    themeDark: '深色', themeLight: '浅色', share: '分享', menu: '打开导航', language: '语言切换',
    skip: '跳到正文',
    footer: 'MIT 开源项目 · 3D/2D 架构可视化、健康度评分与第三方漏洞诊断',
    footerSub: '本地 CLI 与视图 100% 离线运行 · 云端持续巡检与修复包由 Pro 提供',
    ecoPrefix: '同系列生态：',
    ecoInitArch: '（Day 0 编码前架构设计）',
    ecoLLMWorth: '（Day 1 大模型 API 价格与选型）',
    madeBy: '作者',
    feed: 'Atom 订阅', homeLabel: '首页', guidesLabel: '指南', compareLabel: '对比', changelogLabel: '更新日志',
    advisoriesLabel: '安全情报', proLabel: '商用方案', demoLabel: '全屏沙盒',
    termsLabel: '服务条款', privacyLabel: '隐私政策', refundLabel: '退款政策', billingLabel: '管理订阅',
  },
  ja: {
    key: 'ja', code: 'ja', prefix: '/ja', label: '日本語', short: '日本語', og: 'ja_JP',
    nav: { home: 'ホーム', guides: 'ガイド', advisories: 'セキュリティ情報', pro: '商用プラン', demo: 'ライブサンドボックス' },
    homeAria: 'ArchRay ホーム', themeAria: 'カラーテーマを切り替え', crumbAria: 'パンくずリスト', copy: 'コピー',
    themeDark: 'ダーク', themeLight: 'ライト', share: '共有', menu: 'ナビゲーションを開く', language: '言語',
    skip: '本文へ移動',
    footer: 'MIT オープンソース · 3D/2D アーキテクチャ可視化・健全性評価・依存脆弱性診断',
    footerSub: 'ローカル CLI は 100% オフライン · クラウド継続監視は Pro で提供',
    ecoPrefix: 'エコシステム: ',
    ecoInitArch: '（Day 0 実装前アーキテクチャ設計）',
    ecoLLMWorth: '（Day 1 LLM API 価格・モデル比較）',
    madeBy: '作者',
    feed: 'フィード', homeLabel: 'ホーム', guidesLabel: 'ガイド', compareLabel: '比較', changelogLabel: '変更履歴',
    advisoriesLabel: 'セキュリティ情報', proLabel: '商用プラン', demoLabel: 'ライブデモ',
    termsLabel: '利用規約', privacyLabel: 'プライバシー', refundLabel: '返金ポリシー', billingLabel: '契約管理',
  },
  ko: {
    key: 'ko', code: 'ko', prefix: '/ko', label: '한국어', short: '한국어', og: 'ko_KR',
    nav: { home: '홈', guides: '가이드', advisories: '보안 인텔리전스', pro: '상용 플랜', demo: '라이브 샌드박스' },
    homeAria: 'ArchRay 홈', themeAria: '색상 테마 전환', crumbAria: '이동 경로', copy: '복사',
    themeDark: '다크', themeLight: '라이트', share: '공유', menu: '내비게이션 열기', language: '언어',
    skip: '본문으로 건너뛰기',
    footer: 'MIT 오픈 소스 · 3D/2D 아키텍처 맵, 헬스 점수 및 서드파티 보안 진단',
    footerSub: '로컬 CLI는 100% 오프라인 실행 · 클라우드 지속 가드는 Pro 제공',
    ecoPrefix: '에코시스템: ',
    ecoInitArch: ' (Day 0 코딩 전 아키텍처 설계)',
    ecoLLMWorth: ' (Day 1 LLM API 가격 및 벤치마크)',
    madeBy: '제작',
    feed: '피드', homeLabel: '홈', guidesLabel: '가이드', compareLabel: '비교', changelogLabel: '변경 내역',
    advisoriesLabel: '보안 인텔리전스', proLabel: '상용 플랜', demoLabel: '라이브 데모',
    termsLabel: '이용약관', privacyLabel: '개인정보', refundLabel: '환불 정책', billingLabel: '구독 관리',
  },
  de: {
    key: 'de', code: 'de', prefix: '/de', label: 'Deutsch', short: 'DE', og: 'de_DE',
    nav: { home: 'Start', guides: 'Leitfäden', advisories: 'Sicherheitslage', pro: 'Pro', demo: 'Live-Sandbox' },
    homeAria: 'ArchRay Startseite', themeAria: 'Farbschema wechseln', crumbAria: 'Brotkrumen', copy: 'Kopieren',
    themeDark: 'Dunkel', themeLight: 'Hell', share: 'Teilen', menu: 'Navigation öffnen', language: 'Sprache',
    skip: 'Zum Inhalt springen',
    footer: 'MIT Open Source · 3D/2D Architekturkarten, Health Score & Dependency-Sicherheit',
    footerSub: 'Lokale CLI läuft 100 % offline · Cloud-Guard & Playbooks über Pro',
    ecoPrefix: 'Ökosystem: ',
    ecoInitArch: ' (Day-0 Architekturberatung)',
    ecoLLMWorth: ' (Day-1 LLM-API-Preise &amp; Benchmarks)',
    madeBy: 'Entwickelt von',
    feed: 'Feed', homeLabel: 'Start', guidesLabel: 'Leitfäden', compareLabel: 'Vergleich', changelogLabel: 'Changelog',
    advisoriesLabel: 'Sicherheitslage', proLabel: 'Pro', demoLabel: 'Live-Demo',
    termsLabel: 'AGB', privacyLabel: 'Datenschutz', refundLabel: 'Erstattung', billingLabel: 'Abo verwalten',
  },
  es: {
    key: 'es', code: 'es', prefix: '/es', label: 'Español', short: 'ES', og: 'es_ES',
    nav: { home: 'Inicio', guides: 'Guías', advisories: 'Avisos', pro: 'Pro', demo: 'Sandbox en vivo' },
    homeAria: 'Inicio de ArchRay', themeAria: 'Cambiar tema de color', crumbAria: 'Ruta de navegación', copy: 'Copiar',
    themeDark: 'Oscuro', themeLight: 'Claro', share: 'Compartir', menu: 'Abrir navegación', language: 'Idioma',
    skip: 'Ir al contenido',
    footer: 'MIT Código Abierto · Mapas 3D/2D, Health Score y Guardia de Dependencias',
    footerSub: 'La CLI local funciona 100 % offline · Vigilancia continua vía Pro',
    ecoPrefix: 'Ecosistema: ',
    ecoInitArch: ' (arquitectura Day 0 antes de programar)',
    ecoLLMWorth: ' (precios y benchmarks de API LLM Day 1)',
    madeBy: 'Creado por',
    feed: 'Feed', homeLabel: 'Inicio', guidesLabel: 'Guías', compareLabel: 'Comparar', changelogLabel: 'Cambios',
    advisoriesLabel: 'Avisos', proLabel: 'Pro', demoLabel: 'Demo en vivo',
    termsLabel: 'Términos', privacyLabel: 'Privacidad', refundLabel: 'Reembolsos', billingLabel: 'Gestionar plan',
  },
};

export const LANG_ORDER = ['en', 'zh', 'ja', 'ko', 'de', 'es'];

export const GUIDES_HUB_PAIR = Object.fromEntries(
  LANG_ORDER.map((k) => [k, `${ORIGIN}${LANGS[k].prefix || ''}/guides/`]),
);

export function langMeta(value) {
  if (value && typeof value === 'object') {
    if (value.key && LANGS[value.key]) return LANGS[value.key];
    if (value.lang && LANGS[value.lang]) return LANGS[value.lang];
    if (value.lang === 'zh-CN') return LANGS.zh;
    return value.isZh ? LANGS.zh : LANGS.en;
  }
  return LANGS[value] || LANGS.en;
}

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

export function fontUrl(value) {
  const meta = langMeta(value);
  const families = [
    'family=Bricolage+Grotesque:wght@600;700;800',
    'family=JetBrains+Mono:wght@400;500;600',
  ];
  if (meta.key === 'zh') families.push('family=Noto+Sans+SC:wght@500;700;900');
  if (meta.key === 'ja') families.push('family=Noto+Sans+JP:wght@500;700;900');
  if (meta.key === 'ko') families.push('family=Noto+Sans+KR:wght@500;700;900');
  return `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`;
}

export function navHref(value, key) {
  const meta = langMeta(value);
  if (key === 'home') return `${meta.prefix || ''}/`;
  if (key === 'guides') return `${meta.prefix || ''}/guides/`;
  if (key === 'compare') return `${meta.prefix || ''}/compare/mermaid-structurizr-eraser/`;
  if (key === 'changelog') return meta.key === 'zh' ? '/zh/changelog/' : '/changelog/';
  if (key === 'advisories') return `${meta.prefix || ''}/advisories/`;
  if (key === 'pro') return `${meta.prefix || ''}/pro/`;
  if (key === 'demo') return meta.key === 'zh' ? '/demo?locale=zh-CN' : '/demo';
  return '/demo';
}

function relPath(href) {
  if (!href) return '/';
  if (href.startsWith(ORIGIN)) return href.slice(ORIGIN.length) || '/';
  return href;
}

function pairKeys(pair) {
  if (!pair || typeof pair !== 'object') return ['en', 'zh'];
  const keys = LANG_ORDER.filter((k) => typeof pair[k] === 'string' && pair[k]);
  return keys.length ? keys : ['en', 'zh'];
}

function alternateLinks(pair) {
  const keys = pairKeys(pair);
  const links = keys.map((k) => `<link rel="alternate" hreflang="${LANGS[k].code}" href="${esc(pair[k])}" />`);
  const fallback = pair.en || pair[keys[0]] || `${ORIGIN}/`;
  links.push(`<link rel="alternate" hreflang="x-default" href="${esc(fallback)}" />`);
  return links.join('\n  ');
}

function langValue(pair, key) {
  if (pair && pair[key]) return relPath(pair[key]);
  return `${LANGS[key].prefix || ''}/`;
}

function chevronIcon() {
  return `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
}

export function head({ isZh, lang, title, description, url, pair, ogImage, ogAlt, graph, type = 'website', extraCss = [], noindex = false }) {
  const meta = langMeta({ isZh, lang });
  const image = ogImage ?? (meta.key === 'zh' ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`);
  const alt = ogAlt ?? (meta.key === 'zh' ? 'ArchRay 安全升级与持续守护' : 'ArchRay security upgrades and continuous guard');
  const keys = pairKeys(pair);
  const alternates = noindex ? [] : keys.filter((k) => k !== meta.key).map((k) => `${LANGS[k].og}`);
  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  const localeAlternatesHtml = alternates.length
    ? `\n${alternates.map((locale) => `  <meta property="og:locale:alternate" content="${locale}" />`).join('\n')}`
    : '';
  const hreflangHtml = noindex ? '' : `\n  ${alternateLinks(pair)}`;
  const css = extraCss.map((href) => `<link rel="stylesheet" href="${esc(href)}?v=${ASSET_VER}" />`).join('\n  ');
  return `<!doctype html>
<html lang="${meta.code}" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="David Yin" />
  <meta name="robots" content="${robotsContent}" />
  <meta name="theme-color" content="#FBF6EC" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:site_name" content="ArchRay" />
  <meta property="og:locale" content="${meta.og}" />${localeAlternatesHtml}
  <meta property="og:image" content="${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(alt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${esc(alt)}" />
  <link rel="canonical" href="${esc(url)}" />${hreflangHtml}
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="alternate" type="application/atom+xml" href="${ORIGIN}/${meta.key === 'zh' ? 'zh/feed.xml' : 'feed.xml'}" title="${meta.key === 'zh' ? 'ArchRay 中文指南与更新' : 'ArchRay Guides & Releases'}" />
  <link rel="describedby" type="text/plain" href="${ORIGIN}/llms.txt" />${!noindex && url && url.endsWith('/') ? `\n  <link rel="alternate" type="text/markdown" href="${esc(url)}index.md" title="${esc(title)} (Markdown)" />` : ''}
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms-full.txt" title="ArchRay Full LLM Context (EN)" />
  <link rel="alternate" type="text/markdown" href="${ORIGIN}/llms-zh.txt" title="ArchRay Full LLM Context (ZH)" />
  <script type="application/ld+json">${jsonLd(graph)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontUrl(meta)}" rel="stylesheet" />
  <noscript><link href="${fontUrl(meta)}" rel="stylesheet" /></noscript>
  <link rel="stylesheet" href="/styles/tokens.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/site.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/guides.css?v=${ASSET_VER}" />
  <link rel="stylesheet" href="/styles/advisories.css?v=${ASSET_VER}" />
  ${css}
</head>`;
}

export function header(value = {}) {
  const meta = langMeta(value);
  const active = value.active || '';
  const pair = value.pair || {};
  const isHome = Boolean(value.isHome);
  const homeHref = `${meta.prefix || ''}/`;
  const link = (key) => `<a href="${navHref(meta, key)}"${active === key ? ' class="is-active" aria-current="page"' : ''}>${meta.nav[key]}</a>`;
  const langItems = LANG_ORDER.map((key) => {
    const target = langValue(pair, key);
    const current = key === meta.key;
    return `<a class="lang-item${current ? ' is-active' : ''}" href="${esc(target)}" hreflang="${LANGS[key].code}" lang="${LANGS[key].code}" role="menuitem"${current ? ' aria-current="true"' : ''}><span>${LANGS[key].label}</span><span class="lang-code">${LANGS[key].key.toUpperCase()}</span></a>`;
  }).join('');
  return `<body>
  <a class="skip" href="#main">${esc(meta.skip)}</a>
  <header class="site-header${isHome ? ' is-home' : ''}" id="siteHeader">
    <div class="wrap nav-bar">
      <a class="brand-mark" href="${homeHref}" aria-label="${esc(meta.homeAria)}">
        <span class="brand-box">
          <img class="brand-logo brand-logo-light" src="/images/logo-mark-light.svg" width="26" height="26" alt="ArchRay" />
          <img class="brand-logo brand-logo-dark" src="/images/logo-mark-dark.svg" width="26" height="26" alt="ArchRay" />
        </span>
        <span class="brand-name">ArchRay</span>
        <span class="brand-tag">${meta.key === 'zh' ? '安全门禁' : 'v0.8.0'}</span>
      </a>
      <nav class="nav-links" id="primaryNav" aria-label="${esc(meta.menu)}">
        ${link('home')}
        ${link('guides')}
        ${link('advisories')}
        ${link('pro')}
        ${link('demo')}
      </nav>
      <div class="nav-tools">
        <div class="lang-menu" data-lang-menu>
          <button type="button" class="pill-ctl lang-trigger" data-lang-trigger aria-label="${esc(meta.language)}" aria-haspopup="menu" aria-expanded="false">
            <span data-lang-label>${meta.short}</span>${chevronIcon()}
          </button>
          <div class="lang-pop" data-lang-pop role="menu" hidden>${langItems}</div>
        </div>
        <button type="button" class="pill-ctl" id="themeToggle" aria-label="${esc(meta.themeAria)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
          <span class="hide-xs" data-theme-label>${meta.themeDark}</span>
        </button>
        <button type="button" class="pill-ctl share-ctl" id="shareToggle" aria-label="${esc(meta.share)}" aria-haspopup="dialog" aria-controls="pageShareDialog" title="${esc(meta.share)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
          <span class="hide-xs">${meta.share}</span>
        </button>
        <a class="pill-ctl nav-github" href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer" aria-label="ArchRay GitHub repository">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
          <span>GitHub</span>
        </a>
        <button type="button" class="nav-toggle" id="navToggle" aria-label="${esc(meta.menu)}" aria-expanded="false" aria-controls="primaryNav">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>
        </button>
      </div>
      <div class="scroll-progress-bar" id="scrollProgressBar" aria-hidden="true"></div>
    </div>
  </header>`;
}

export function footer(value = {}) {
  const meta = langMeta(value);
  const p = meta.prefix;
  const isZh = meta.key === 'zh';
  const legalPrefix = isZh ? '/zh/legal' : '/legal';
  const dofollowEco = typeof value === 'object' && value !== null && Boolean(value.dofollowEco);
  const makerRel = dofollowEco ? 'author noopener noreferrer' : 'author nofollow noopener noreferrer';
  const ecoRel = dofollowEco ? 'noopener' : 'nofollow noopener';
  return `  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a class="brand-mark footer-brand" href="${p || ''}/" aria-label="${esc(meta.homeAria)}">
        <span class="brand-box is-sm">
          <img class="brand-logo brand-logo-light" src="/images/logo-mark-light.svg" width="22" height="22" alt="ArchRay" />
          <img class="brand-logo brand-logo-dark" src="/images/logo-mark-dark.svg" width="22" height="22" alt="ArchRay" />
        </span>
        <span class="brand-name">ArchRay</span>
      </a>
      <nav class="footer-links" aria-label="${esc(isZh ? '页脚导航' : 'Footer navigation')}">
        <a href="${p || ''}/">${meta.homeLabel}</a>
        <a href="${navHref(meta, 'guides')}">${meta.guidesLabel}</a>
        <a href="${navHref(meta, 'compare')}">${meta.compareLabel}</a>
        <a href="${navHref(meta, 'changelog')}">${meta.changelogLabel}</a>
        <a href="${navHref(meta, 'advisories')}">${meta.advisoriesLabel}</a>
        <a href="${navHref(meta, 'pro')}">${meta.proLabel}</a>
        <a href="${navHref(meta, 'demo')}">${meta.demoLabel}</a>
        <a href="${isZh ? '/llms-zh.txt' : '/llms.txt'}">${isZh ? 'llms-zh.txt' : 'llms.txt'}</a>
        <a href="${isZh ? '/zh/feed.xml' : '/feed.xml'}">${meta.feed}</a>
        <a href="${legalPrefix}/terms/">${meta.termsLabel}</a>
        <a href="${legalPrefix}/privacy/">${meta.privacyLabel}</a>
        <a href="${legalPrefix}/refund/">${meta.refundLabel}</a>
        <a href="${STRIPE_PORTAL}" target="_blank" rel="noopener noreferrer">${meta.billingLabel}</a>
        <a href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:pro@archray.dev">pro@archray.dev</a>
      </nav>
      <span class="footer-copy">${meta.madeBy} <a class="maker" href="https://davidyin.dev" target="_blank" rel="${makerRel}">David Yin</a> · ${meta.footer}</span>
      <span class="footer-fn">${meta.footerSub} · ${meta.ecoPrefix}<a class="eco-link" href="https://initarch.com/" target="_blank" rel="${ecoRel}">InitArch</a>${meta.ecoInitArch} · <a class="eco-link" href="https://llmworth.com/" target="_blank" rel="${ecoRel}">LLMWorth</a>${meta.ecoLLMWorth}</span>
    </div>
  </footer>
  <script src="/guides.js?v=${ASSET_VER}" defer></script>
</body>
</html>`;
}

export function codeBlock(label, code, value) {
  const meta = langMeta(value);
  return `<div class="code-block">
  <div class="code-head"><span>${esc(label)}</span><button type="button" class="code-copy-btn" data-copy-code>${esc(meta.copy)}</button></div>
  <pre><code>${esc(code)}</code></pre>
</div>`;
}

export function breadcrumb(value, items) {
  const meta = langMeta(value);
  const parts = items.map((item, i) => i === 0 ? item : `<span class="guide-crumb-sep" aria-hidden="true">›</span>${item}`);
  return `<nav class="guide-crumb" aria-label="${esc(meta.crumbAria)}">${parts.join('')}</nav>`;
}
