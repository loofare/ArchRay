#!/usr/bin/env node
/**
 * Generate the six-language v074 homepages (en / zh-CN / ja / ko / de / es).
 * Static HTML first: title, description, canonical, 6-way hreflang and JSON-LD
 * are all server-rendered; home.js only wires the demo, film and copy controls.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, esc, footer, head, header, LANGS, LANG_ORDER, langMeta } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const DATA = path.join(ROOT, 'hub', 'data', 'advisories');
const I18N = JSON.parse(readFileSync(path.join(ROOT, 'scripts/home-i18n.json'), 'utf8'));
const TODAY = '2026-12-11';
const BING = 'FBCB6CBF6A95775EE745AB89B3ED4B77';

const TITLES = {
  en: 'ArchRay — Architecture Maps, Health Scores & Third-Party Security',
  zh: 'ArchRay — 架构图、健康度评分与第三方依赖安全',
  ja: 'ArchRay — アーキテクチャ可視化・健全性スコア・依存脆弱性診断',
  ko: 'ArchRay — 아키텍처 맵, 헬스 점수, 서드파티 보안',
  de: 'ArchRay — Architekturkarten, Health Score & Drittanbieter-Sicherheit',
  es: 'ArchRay — Mapas de arquitectura, Health Score y seguridad de dependencias',
};
const DESCRIPTIONS = {
  en: 'Free, zero-upload 3D/2D architecture maps, health scores and exposure-aware third-party vulnerability triage with guardrailed AI repair commands.',
  zh: '免费、零上传的 3D/2D 架构图、健康度评分与第三方依赖漏洞降噪，并生成带防越界护栏的 AI 修复命令。',
  ja: '無料・アップロード不要の3D/2Dアーキテクチャマップ、健全性スコア、依存関係脆弱性の診断とガードレール付きAI修復コマンド。',
  ko: '무료·업로드 없는 3D/2D 아키텍처 맵, 헬스 점수, 서드파티 취약점 진단과 가드레일이 적용된 AI 수정 명령을 제공합니다.',
  de: 'Kostenlose 3D/2D-Architekturkarten ohne Upload, Health Score und expositionsbewusste Schwachstellentriage mit abgesicherten KI-Reparaturbefehlen.',
  es: 'Mapas 3D/2D sin subida, Health Score y triaje de vulnerabilidades de terceros con comandos de reparación IA y barreras de seguridad.',
};
const COMMANDS = {
  mcp: 'npx -y @archray/mcp',
  cli: 'curl -fsSL https://archray.dev/install.sh | bash',
  action: `- uses: loofare/ArchRay@v0.7.1
  with:
    api-key: \${{ secrets.ARCHRAY_API_KEY }}
    project-name: \${{ github.repository }}`,
};

const cards = readdirSync(DATA)
  .filter((name) => /^ARC-\d{4}-\d{4,}\.json$/.test(name))
  .sort()
  .map((name) => JSON.parse(readFileSync(path.join(DATA, name), 'utf8')));

function homePath(lang) {
  return `${LANGS[lang].prefix || ''}/`;
}
function homeUrl(lang) {
  return `${ORIGIN}${homePath(lang)}`;
}
function pairFor() {
  return Object.fromEntries(LANG_ORDER.map((key) => [key, homeUrl(key)]));
}
function detailPath(card, lang) {
  const zh = lang === 'zh';
  return `${ORIGIN}${zh ? '/zh' : ''}/advisories/${card.component.tech_id}/${card.advisory_id.toLowerCase()}/`;
}
function pickCards() {
  const rank = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
  return [...cards].sort((a, b) => {
    const ap = a.urgent_pinned ? 1 : 0, bp = b.urgent_pinned ? 1 : 0;
    if (ap !== bp) return bp - ap;
    return (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9) || String(b.verified_at).localeCompare(String(a.verified_at));
  }).slice(0, 3);
}
function homeAdvCards(lang) {
  return pickCards().map((card) => {
    const summary = card.public_summary[lang === 'zh' ? 'zh-CN' : 'en'];
    const safe = card.version_guidance[0]?.minimal_safe_version ?? '—';
    return `<a class="home-adv-card" data-advisory="${esc(card.advisory_id)}" href="${esc(detailPath(card, lang))}"><span class="sev-badge ${card.urgency === 'P0_URGENT' ? 'is-p0' : card.urgency === 'P1_IMPORTANT' ? 'is-p1' : 'is-p2'}">${card.urgency === 'P0_URGENT' ? 'P0' : card.urgency === 'P1_IMPORTANT' ? 'P1' : 'P2'}</span><span class="eco-badge">${esc(card.component.ecosystem)}</span><strong>${esc(card.component.name)} · ${esc(card.advisory_id)}</strong><span class="home-adv-copy">${esc(summary)}</span><span class="ver-badge">→ ${esc(safe)}</span></a>`;
  }).join('');
}
function ledger(lang, t) {
  const wanted = ['jws', 'next', 'langchain-core'];
  const rows = wanted.map((name) => cards.find((c) => c.component.name === name)).filter(Boolean).slice(0, 3);
  return rows.map((card, i) => {
    const id = card.advisory_id;
    const text = i === 0 ? t.adv1 : i === 1 ? t.adv2 : t.adv3;
    const safe = i === 0 ? t.adv1Safe : i === 2 ? t.adv3Safe : '';
    return `<a class="ledger-row" href="${esc(detailPath(card, lang))}">
      <span class="ledger-eco code-face">${esc(card.component.ecosystem)}</span>
      <span class="ledger-name code-face">${esc(card.component.name)}</span>
      <span class="ledger-desc">${esc(text)}</span>
      <span class="ledger-safe code-face">${esc(safe || `→ ${card.version_guidance[0]?.minimal_safe_version || ''}`)}</span>
      <span class="ledger-id code-face">${esc(id)}</span>
    </a>`;
  }).join('');
}
function graph(lang) {
  const meta = langMeta(lang);
  const url = homeUrl(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: LANG_ORDER.map((k) => LANGS[k].code), publisher: { '@id': `${ORIGIN}/#person` } },
      { '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'David Yin', url: 'https://davidyin.dev', sameAs: ['https://github.com/loofare'] },
      { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name: 'ArchRay', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Linux, Windows', softwareVersion: '0.7.1', url: `${ORIGIN}/`, author: { '@id': `${ORIGIN}/#person` } },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: TITLES[lang], description: DESCRIPTIONS[lang], inLanguage: meta.code, dateModified: TODAY, isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#software` } },
    ],
  };
}

function page(lang) {
  const meta = langMeta(lang);
  const t = I18N[lang];
  const zh = lang === 'zh';
  const media = (name) => `/media/${name}${zh ? '' : '-en'}`;
  const demo = zh ? '/demo?locale=zh-CN' : '/demo';
  const demoEmbed = `/demo?locale=${zh ? 'zh-CN' : 'en'}&amp;projection=3d&amp;lens=topology`;
  const pair = pairFor();
  const url = homeUrl(lang);
  let html = head({
    lang, title: TITLES[lang], description: DESCRIPTIONS[lang], url, pair, graph: graph(lang),
    type: 'website', extraCss: ['/styles/home.css'],
  });
  if (lang === 'en' || lang === 'zh') {
    html = html.replace('  <meta name="author"', `  <meta name="msvalidate.01" content="${BING}" />\n  <meta name="author"`);
  }
  html += header({ lang, active: 'home', pair });
  html += `
  <main id="top">
    <section class="hero home-hero">
      <div class="wrap">
        <h1>${t.heroTitle}</h1>
        <p class="hero-lead">${t.heroLead}</p>
        <div class="hero-actions">
          <a class="btn-primary" href="#pricing">${t.ctaPrimary}</a>
          <a class="btn-ghost" href="${demo}">${t.ctaSandbox}</a>
          <button type="button" class="btn-link" data-open-film>${t.ctaFilm}</button>
        </div>
      </div>
      <div class="wrap pillars">
        <a class="pillar" href="#architecture"><strong>${t.p1Title}</strong><span>${t.scopeFree}</span><p>${t.p1Desc}</p></a>
        <a class="pillar" href="#architecture"><strong>${t.p2Title}</strong><span>${t.scopeFree}</span><p>${t.p2Desc}</p></a>
        <a class="pillar is-core" href="#security"><strong>${t.p3Title}</strong><span>${t.scopeCore}</span><p>${t.p3Desc}</p></a>
      </div>
    </section>

    <section class="stage-wrap wrap" id="liveSandbox">
      <div class="seg-tabs" role="tablist" aria-label="${esc(meta.nav.demo)}">
        <button type="button" class="is-active" data-lens="3d" role="tab" aria-selected="true">${t.lens3d}</button>
        <button type="button" data-lens="2d" role="tab" aria-selected="false">${t.lens2d}</button>
        <button type="button" data-lens="health" role="tab" aria-selected="false">${t.lensHealth}</button>
        <button type="button" data-lens="replace" role="tab" aria-selected="false">${t.lensReplace}</button>
      </div>
      <p class="stage-note">${t.stageNote}</p>
      <div class="stage-frame">
        <iframe id="demoFrame" src="${demoEmbed}" title="${esc(meta.nav.demo)}" loading="lazy" data-demo-base="/demo" data-locale="${zh ? 'zh-CN' : 'en'}"></iframe>
      </div>
    </section>

    <section class="chapter wrap" id="architecture">
      <div class="chapter-head">
        <h2>${t.c1Title}</h2>
        <p class="chapter-lead">${t.c1Lead}</p>
      </div>
      <div class="switch-bar" role="tablist">
        <button type="button" class="is-active" data-c1="arch">${t.c1TabArch}</button>
        <button type="button" data-c1="health">${t.c1TabHealth}</button>
      </div>
      <figure class="media-frame">
        <video id="c1Video" autoplay muted loop playsinline poster="${media('loop-1-arch')}.webp"><source id="c1Src" src="${media('loop-1-arch')}.mp4" type="video/mp4" /></video>
        <figcaption><span data-c1-cap data-arch="${esc(t.c1CapArch)}" data-health="${esc(t.c1CapHealth)}">${t.c1CapArch}</span><span class="code-face">${t.c1Stat}</span></figcaption>
      </figure>
    </section>

    <section class="chapter wrap" id="security">
      <div class="chapter-head">
        <h2>${t.c2Title}</h2>
        <p class="chapter-lead">${t.c2Lead}</p>
      </div>
      <div class="switch-bar" role="tablist">
        <button type="button" class="is-active" data-c2="triage">${t.c2TabTriage}</button>
        <button type="button" data-c2="fix">${t.c2TabFix}</button>
      </div>
      <figure class="media-frame">
        <video id="c2Video" autoplay muted loop playsinline poster="${media('loop-2-triage')}.webp"><source id="c2Src" src="${media('loop-2-triage')}.mp4" type="video/mp4" /></video>
        <figcaption><span data-c2-cap data-triage="${esc(t.c2CapTriage)}" data-fix="${esc(t.c2CapFix)}">${t.c2CapTriage}</span><span class="code-face">${t.c2Stat}</span></figcaption>
      </figure>
      <div class="ledger">
        <div class="ledger-head"><span>${t.ledgerTitle}</span><a href="${LANGS[lang].prefix}/advisories/">${t.ledgerAll}</a></div>
        ${ledger(lang, t)}
      </div>
    </section>

    <section class="chapter wrap" id="pricing">
      <div class="chapter-head">
        <h2>${t.c3Title}</h2>
        <p class="chapter-lead">${t.c3Lead}</p>
      </div>
      <div class="cmd-box">
        <div class="cmd-tabs" role="tablist">
          <button type="button" class="is-active" data-cmd="mcp">MCP</button>
          <button type="button" data-cmd="cli">CLI</button>
          <button type="button" data-cmd="action">GitHub Action</button>
        </div>
        <pre><code id="cmdText">${esc(COMMANDS.mcp)}</code></pre>
        <button type="button" class="cmd-copy" data-copy-cmd data-label="${esc(t.copyBtn)}" data-copied="${esc(t.copiedBtn)}">${t.copyBtn}</button>
      </div>
      <div class="tiers">
        <article class="tier">
          <p class="tier-meta">${t.t1Meta}</p><h3>${t.t1Title}</h3><p>${t.t1Desc}</p>
          <ul><li>${t.t1i1}</li><li>${t.t1i2}</li><li>${t.t1i3}</li><li>${t.t1i4}</li></ul>
          <a class="tier-cta" href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">${t.t1Cta}</a>
        </article>
        <article class="tier is-pro">
          <p class="tier-meta">${t.t2Meta}</p><h3>${t.t2Title}</h3><p>${t.t2Desc}</p>
          <ul><li>${t.t2i1}</li><li>${t.t2i2}</li><li>${t.t2i3}</li><li>${t.t2i4}</li></ul>
          <a class="tier-cta" href="mailto:pro@archray.dev?subject=ArchRay%20Pro%20Early%20Access%20API%20Key">${t.t2Cta}</a>
        </article>
        <article class="tier">
          <p class="tier-meta">${t.t3Meta}</p><h3>${t.t3Title}</h3><p>${t.t3Desc}</p>
          <ul><li>${t.t3i1}</li><li>${t.t3i2}</li><li>${t.t3i3}</li><li>${t.t3i4}</li></ul>
          <a class="tier-cta" href="mailto:pro@archray.dev?subject=ArchRay%20Enterprise%20Inquiry">${t.t3Cta}</a>
        </article>
      </div>
      <p class="license-line">${t.licenseLine}</p>
    </section>

    <section class="chapter wrap home-news" aria-labelledby="home-adv-title">
      <div class="chapter-head"><h2 id="home-adv-title">${t.ledgerTitle}</h2></div>
      <div class="home-adv-list" id="homeAdvList" data-live-feed="https://mcp.archray.dev/v1/feed.json" data-fallback-feed="/advisories/feed.json" data-locale="${zh ? 'zh-CN' : lang}" data-static-updated="${esc(pickCards().map((c) => c.verified_at).sort().at(-1) || TODAY)}">${homeAdvCards(lang)}</div>
    </section>
  </main>

  <div class="film-modal" data-film-modal hidden>
    <div class="film-dialog" role="dialog" aria-modal="true" aria-label="${esc(t.modalTitle)}">
      <div class="film-head"><span>${esc(t.modalTitle)}</span><button type="button" data-close-film aria-label="Close">×</button></div>
      <video controls playsinline preload="none" poster="/media/poster-0s.webp"><source src="/media/archray-launch-web.mp4" type="video/mp4" /></video>
    </div>
  </div>
  <script src="/home.js?v=${ASSET_VER}" defer></script>
  <script src="/advisories-live.js?v=${ASSET_VER}" defer></script>
`;
  html += footer({ lang });
  return html;
}


function updateSitemap() {
  const file = path.join(SITE, 'sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/archray\.dev\/(?:(?:zh|ja|ko|de|es)\/)?<\/loc>[\s\S]*?<\/url>/g, '');
  const entries = LANG_ORDER.map((lang) => `  <url><loc>${homeUrl(lang)}</loc><lastmod>${TODAY}</lastmod><changefreq>weekly</changefreq><priority>${lang === 'en' ? '1.0' : '0.9'}</priority></url>`).join('\n');
  writeFileSync(file, xml.replace('</urlset>', `${entries}\n</urlset>`));
}

for (const lang of LANG_ORDER) {
  const file = path.join(SITE, `${LANGS[lang].prefix ? `${LANGS[lang].prefix.slice(1)}/` : ''}index.html`);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, page(lang));
}
updateSitemap();
console.log(`gen-home: wrote ${LANG_ORDER.map((l) => homePath(l)).join(', ')}`);
