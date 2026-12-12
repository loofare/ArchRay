#!/usr/bin/env node
/**
 * Generate the six-language v076 Warm Paper Print Studio homepages
 * (en / zh-CN / ja / ko / de / es).
 * Static HTML first: title, description, canonical, 6-way hreflang and JSON-LD
 * (including 1:1 FAQPage) are server-rendered.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, STRIPE_PORTAL, esc, footer, head, header, LANGS, LANG_ORDER, langMeta } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const DATA = path.join(ROOT, 'hub', 'data', 'advisories');
const I18N = JSON.parse(readFileSync(path.join(ROOT, 'scripts/home-i18n.json'), 'utf8'));
const TODAY = '2026-12-12';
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

const STEP_COLORS = ['var(--sky)', 'var(--mint)', 'var(--sun)', 'var(--tomato)'];
const HOW_COLORS = ['var(--sun)', 'var(--mint)', 'var(--sky)'];
const POINT_COLORS = ['var(--sun)', 'var(--mint)', 'var(--sky)'];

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
    const ap = a.urgent_pinned ? 1 : 0;
    const bp = b.urgent_pinned ? 1 : 0;
    if (ap !== bp) return bp - ap;
    return (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9) || String(b.verified_at).localeCompare(String(a.verified_at));
  }).slice(0, 3);
}

function homeAdvCards(lang) {
  return pickCards().map((card) => {
    const summary = card.public_summary[lang === 'zh' ? 'zh-CN' : 'en'];
    const safe = card.version_guidance[0]?.minimal_safe_version ?? '—';
    const sevCls = card.urgency === 'P0_URGENT' ? 'is-p0' : card.urgency === 'P1_IMPORTANT' ? 'is-p1' : 'is-p2';
    const sevTxt = card.urgency === 'P0_URGENT' ? 'P0 · URGENT' : card.urgency === 'P1_IMPORTANT' ? 'P1 · IMPORTANT' : 'P2 · LOW';
    return `<a class="home-adv-card" data-advisory="${esc(card.advisory_id)}" href="${esc(detailPath(card, lang))}"><span class="sev-badge ${sevCls}">${sevTxt}</span><span class="eco-badge">${esc(card.component.ecosystem)}</span><strong>${esc(card.component.name)} · ${esc(card.advisory_id)}</strong><span class="home-adv-copy">${esc(summary)}</span><span class="ver-badge">→ ${esc(safe)}</span></a>`;
  }).join('');
}

function graph(lang) {
  const meta = langMeta(lang);
  const t = I18N[lang];
  const url = homeUrl(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${ORIGIN}/#website`,
        url: `${ORIGIN}/`,
        name: 'ArchRay',
        inLanguage: LANG_ORDER.map((k) => LANGS[k].code),
        publisher: { '@id': `${ORIGIN}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${ORIGIN}/#person`,
        name: 'David Yin',
        url: 'https://davidyin.dev',
        sameAs: ['https://github.com/loofare'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${ORIGIN}/#software`,
        name: 'ArchRay',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows',
        softwareVersion: '0.7.1',
        url: `${ORIGIN}/`,
        author: { '@id': `${ORIGIN}/#person` },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: TITLES[lang],
        description: DESCRIPTIONS[lang],
        inLanguage: meta.code,
        dateModified: TODAY,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        about: { '@id': `${ORIGIN}/#software` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: meta.code,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        mainEntity: t.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

function storySection(lang, t) {
  const zh = lang === 'zh';
  const mediaSrc = (name) => `/media/${name}${zh ? '' : '-en'}`;
  const listItems = t.storySteps.map((step, i) => {
    const color = STEP_COLORS[i % STEP_COLORS.length];
    const num = `0${i + 1}`;
    const href = step.href;
    return `<li class="st${i === 0 ? ' on' : ''}" style="--c:${color}">
      <span class="n">${num}</span>
      <div class="k">${esc(step.k)}</div>
      <h3>${esc(step.title)}</h3>
      <p>${esc(step.desc)}</p>
      <div class="meta">
        <span class="chip${step.cost ? ' cost' : ''}">${esc(step.chip)}</span>
        <span>${esc(step.meta)}</span>
        <a class="glink" href="${esc(href)}">${esc(step.guide)}</a>
      </div>
      <figure><video autoplay muted loop playsinline poster="${mediaSrc(step.media)}.webp"><source src="${mediaSrc(step.media)}.mp4" type="video/mp4" /></video></figure>
    </li>`;
  }).join('\n');

  const stageFrames = t.storySteps.map((step, i) => {
    const color = STEP_COLORS[i % STEP_COLORS.length];
    const num = `0${i + 1}`;
    return `<figure class="sf${i === 0 ? ' on' : ''}" style="--c:${color}">
      <video autoplay muted loop playsinline poster="${mediaSrc(step.media)}.webp"><source src="${mediaSrc(step.media)}.mp4" type="video/mp4" /></video>
      <figcaption><i>${num}</i>${esc(step.title)}</figcaption>
    </figure>`;
  }).join('\n');

  const tabButtons = t.storySteps.map((step, i) => {
    const num = `0${i + 1}`;
    return `<button type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" class="${i === 0 ? 'on' : ''}" data-i="${i}" aria-label="${num} ${esc(step.title)}">${num}</button>`;
  }).join('');

  return `<section id="features">
    <div class="wrap">
      <div class="head">
        <div class="label" style="--c:var(--mint)">${esc(t.storyLabel)}</div>
        <h2>${esc(t.storyTitle)}</h2>
        <p>${esc(t.storyLead)}</p>
      </div>
      <div class="story">
        <ol class="rail">${listItems}</ol>
        <div class="stage">
          <div class="stage-box" aria-hidden="true">${stageFrames}</div>
          <div class="stage-tabs" role="tablist" aria-label="${esc(t.storyLabel)}">${tabButtons}</div>
        </div>
      </div>
      <p class="story-foot">${t.storyFoot}</p>
    </div>
  </section>`;
}

function page(lang) {
  const meta = langMeta(lang);
  const t = I18N[lang];
  const zh = lang === 'zh';
  const imgSuffix = zh ? 'zh' : 'en';
  const demoHref = zh ? '/demo?locale=zh-CN' : '/demo';
  const demoEmbed = `/demo?locale=${zh ? 'zh-CN' : 'en'}&amp;projection=3d&amp;lens=topology`;
  const proHref = `${LANGS[lang].prefix}/pro/#plans`;
  const advHref = `${LANGS[lang].prefix}/advisories/`;
  const pair = pairFor();
  const url = homeUrl(lang);

  let html = head({
    lang,
    title: TITLES[lang],
    description: DESCRIPTIONS[lang],
    url,
    pair,
    graph: graph(lang),
    type: 'website',
    extraCss: ['/styles/home.css'],
  });
  if (lang === 'en' || lang === 'zh') {
    html = html.replace('  <meta name="author"', `  <meta name="msvalidate.01" content="${BING}" />\n  <meta name="author"`);
  }
  html += header({ lang, active: 'home', pair, isHome: true });

  const tickerItems = [...t.ticker, ...t.ticker].map((item) => `<span>${esc(item)}</span>`).join('');
  const points = [t.p1Title, t.p2Title, t.p3Title]
    .map((p, i) => `<li style="--c:${POINT_COLORS[i]}">${esc(p)}</li>`).join('');
  const howSteps = t.howSteps
    .map((s, i) => `<div class="step" style="--c:${HOW_COLORS[i]}"><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>`).join('');
  const freeItems = t.freeCard.items
    .map(([k, v]) => `<li>${esc(k)}<span>${esc(v)}</span></li>`).join('');
  const proItems = t.proCard.items
    .map((item) => `<div style="--c:${item.c}"><i>${esc(item.chip)}</i><b>${esc(item.title)}</b><span>${esc(item.desc)}</span></div>`).join('');
  const pricingParas = t.pricingCopy.map((p) => `<p>${p}</p>`).join('\n          ');
  const receiptRows = t.receiptRows.map((r) => `<div class="r-row${r.cls ? ` ${r.cls}` : ''}">
          <span>${esc(r.name)}<small>${esc(r.sub)}</small></span>
          <span class="c">${esc(r.qty)}</span>
          <span class="p">${esc(r.price)}</span>
        </div>`).join('\n');
  const faqItems = t.faqs.map((f, idx) => `<details class="faq-item" style="--c:${f.c}"${idx < 2 ? ' open' : ''}>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`).join('\n');

  html += `
  <main id="main">
    <section class="hero" id="top">
      <div class="wrap">
        <div class="hero-copy">
          <span class="eyebrow">${esc(t.eyebrow)}</span>
          <h1>${t.heroTitle}</h1>
          <p class="lead">${esc(t.heroLead)}</p>
          <ul class="pts">${points}</ul>
          <div class="ctas">
            <a class="btn primary" href="#how">${esc(t.ctaPrimary)}</a>
            <a class="btn" href="#liveSandbox">${esc(t.ctaSandbox)}</a>
          </div>
          <p class="hnote">
            <span class="trust">${esc(t.trustLine)}</span><br />
            <button type="button" class="hero-film-link" data-open-film>${esc(t.ctaFilm)}</button>
          </p>
        </div>
        <div class="visual">
          <a class="frame v-main" href="#liveSandbox" aria-label="${esc(t.imgAltMain)}">
            <img src="/images/demo-3d-${imgSuffix}.webp" width="1400" height="840" alt="${esc(t.imgAltMain)}" fetchpriority="high" decoding="async" />
          </a>
          <a class="frame v-health" href="#liveSandbox" aria-label="${esc(t.imgAltHealth)}">
            <img src="/images/demo-health-${imgSuffix}.webp" width="1400" height="840" alt="${esc(t.imgAltHealth)}" decoding="async" />
          </a>
          <a class="frame v-replace" href="#liveSandbox" aria-label="${esc(t.imgAltReplace)}">
            <img src="/images/demo-replace-${imgSuffix}.webp" width="1400" height="840" alt="${esc(t.imgAltReplace)}" decoding="async" />
          </a>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true"><div class="ticker-track">${tickerItems}</div></div>

    <section id="liveSandbox">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--sky)">${esc(t.sandboxLabel)}</div>
          <h2>${esc(t.sandboxTitle)}</h2>
          <p>${esc(t.sandboxLead)}</p>
        </div>
        <div class="sandbox-bar">
          <div class="stage-tabs" role="tablist" aria-label="${esc(meta.nav.demo)}">
            <button type="button" class="is-active on" data-lens="3d" role="tab" aria-selected="true">${esc(t.lens3d)}</button>
            <button type="button" data-lens="2d" role="tab" aria-selected="false">${esc(t.lens2d)}</button>
            <button type="button" data-lens="health" role="tab" aria-selected="false">${esc(t.lensHealth)}</button>
            <button type="button" data-lens="replace" role="tab" aria-selected="false">${esc(t.lensReplace)}</button>
          </div>
          <a class="btn sandbox-open" href="${demoHref}">${esc(t.sandboxOpen)}</a>
        </div>
        <div class="demo-stage-frame">
          <iframe id="demoFrame" src="${demoEmbed}" title="${esc(meta.nav.demo)}" loading="lazy" data-demo-base="/demo" data-locale="${zh ? 'zh-CN' : 'en'}"></iframe>
        </div>
        <p class="stage-note">${esc(t.stageNote)}</p>
      </div>
    </section>

    ${storySection(lang, t)}

    <section class="shelf-sec" id="advisories">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--tomato)">${esc(t.advLabel)}</div>
          <h2>${esc(t.advTitle)}</h2>
          <p>${esc(t.advLead)}</p>
        </div>
        <div class="home-adv-list" id="homeAdvList" data-live-feed="https://mcp.archray.dev/v1/feed.json" data-fallback-feed="/advisories/feed.json" data-locale="${zh ? 'zh-CN' : lang}" data-static-updated="${esc(pickCards().map((c) => c.verified_at).sort().at(-1) || TODAY)}">${homeAdvCards(lang)}</div>
        <div class="shelf-actions">
          <a class="btn" href="${advHref}">${esc(t.ledgerAll)}</a>
        </div>
      </div>
    </section>

    <section id="how">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--sky)">${esc(t.howLabel)}</div>
          <h2>${esc(t.howTitle)}</h2>
        </div>
        <div class="steps">${howSteps}</div>
        <div class="cmd-box">
          <div class="cmd-tabs" role="tablist">
            <button type="button" class="is-active" data-cmd="mcp">MCP</button>
            <button type="button" data-cmd="cli">CLI / Skill</button>
            <button type="button" data-cmd="action">GitHub Action</button>
          </div>
          <pre><code id="cmdText">${esc(COMMANDS.mcp)}</code></pre>
          <button type="button" class="cmd-copy" data-copy-cmd data-label="${esc(t.copyBtn)}" data-copied="${esc(t.copiedBtn)}">${esc(t.copyBtn)}</button>
        </div>
      </div>
    </section>

    <section id="pricing" style="padding-top:24px;">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--mint)">${esc(t.duoLabel)}</div>
          <h2>${esc(t.duoTitle)}</h2>
        </div>
        <div class="duo">
          <div class="blk free">
            <h3>${esc(t.freeCard.title)}</h3>
            <p class="s">${esc(t.freeCard.sub)}</p>
            <ul>${freeItems}</ul>
            <p class="f">${esc(t.freeCard.foot)}</p>
          </div>
          <div class="blk ai">
            <h3>${esc(t.proCard.title)}</h3>
            <p class="s">${esc(t.proCard.sub)}</p>
            <div class="ai-g">${proItems}</div>
            <p class="f">${esc(t.proCard.foot)}</p>
          </div>
        </div>

        <div class="pricing">
          <div class="copy">
            <div class="head" style="margin-bottom:24px">
              <div class="label" style="--c:var(--sun)">${esc(t.pricingLabel)}</div>
              <h2>${esc(t.pricingTitle)}</h2>
            </div>
            ${pricingParas}
            <p class="pnote">${esc(t.pricingNote)} <a class="glink" href="${STRIPE_PORTAL}" target="_blank" rel="noopener noreferrer">${esc(meta.billingLabel)}</a></p>
            <div class="ctas" style="margin-top:24px">
              <a class="btn primary" href="${proHref}">${esc(t.pricingCta)}</a>
            </div>
          </div>
          <div>
            <div class="receipt">
              <span class="r-stamp">${esc(t.receiptStamp).replace('\n', '<br />')}</span>
              <div class="r-h"><b>${esc(t.receiptTitle)}</b><small>${esc(t.receiptSub)}</small></div>
              <div class="r-rows">${receiptRows}</div>
              <div class="r-f">${t.receiptFoot}</div>
              <div class="barcode"></div>
              <div class="r-f">${esc(t.receiptThanks)}</div>
            </div>
            <a class="btn primary receipt-cta" href="${proHref}">${esc(t.receiptCta)}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" style="padding-top:24px;">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--sky)">${esc(t.faqLabel)}</div>
          <h2>${esc(t.faqTitle)}</h2>
        </div>
        <p class="def">${t.faqDef}</p>
        <div class="faq">${faqItems}</div>
      </div>
    </section>

    <section class="end">
      <div class="wrap">
        <h2>${t.endTitle}</h2>
        <p>${esc(t.endLead)}</p>
        <div class="end-ctas">
          <a class="btn primary" href="#how">${esc(t.endCtaFree)}</a>
          <a class="btn" href="${proHref}">${esc(t.endCtaPro)}</a>
        </div>
      </div>
    </section>
  </main>

  ${lang === 'en' ? '<aside class="lbar" id="lbar" hidden><p id="lbar-msg"></p><div class="lbar-btns"><button type="button" class="btn primary" id="lbar-go"></button><button type="button" class="lbar-stay" id="lbar-stay"></button></div></aside>' : ''}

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
