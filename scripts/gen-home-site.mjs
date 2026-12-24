#!/usr/bin/env node
/**
 * Generate the six-language 2027 5-screen Warm Paper Print Studio homepages
 * (en / zh-CN / ja / ko / de / es).
 * Static HTML first: title, description, canonical, 6-way hreflang and JSON-LD
 * (including 1:1 FAQPage) are server-rendered.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, PERSON_ID, PERSON_NODE, RELATED_SOFTWARE, STRIPE_PORTAL, esc, footer, head, header, LANGS, LANG_ORDER, langMeta } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const DATA = path.join(ROOT, 'hub', 'data', 'advisories');
const I18N = JSON.parse(readFileSync(path.join(ROOT, 'scripts/home-i18n.json'), 'utf8'));
const TODAY = '2026-12-24';
const BING = 'FBCB6CBF6A95775EE745AB89B3ED4B77';

const TITLES = {
  en: 'ArchRay — Zero-Upload AI Code, MCP & Architecture Security Gate',
  zh: 'ArchRay — 零上传 AI 代码、MCP 供应链与架构安全门禁',
  ja: 'ArchRay — AIコード・MCPサプライチェーン・アーキテクチャPRゲート',
  ko: 'ArchRay — 소스 업로드 없는 AI 코드·MCP 공급망·아키텍처 PR 게이트',
  de: 'ArchRay — Zero-Upload KI-Code-, MCP- & Architektur-Security-Gate',
  es: 'ArchRay — Puerta PR de Seguridad para Código IA, MCP y Arquitectura',
};

const DESCRIPTIONS = {
  en: 'Zero-upload PR security gate for AI code, Supabase RLS, leaked keys, poisoned MCP skills & reachable CVEs—cutting 66% noise with 3D architecture maps.',
  zh: '零源码上传的 AI 代码与架构安全门禁：一行命令拦截 Supabase RLS 裸奔、泄露密钥、投毒 MCP/Skill 插件并砍掉 66% 依赖假警报，附赠离线 3D 架构图。',
  ja: 'ソース送信ゼロのPRセキュリティゲート。Supabase RLS漏れ・秘密鍵露出・汚染MCPスキル・到達可能CVEを即検知し、ノイズを66%削減。3D/2Dアーキテクチャ図も同梱。',
  ko: '소스 업로드 제로 PR 보안 게이트. Supabase RLS 누락, 시크릿 유출, 오염된 MCP/Skill 및 도달 가능 CVE를 차단하고 오탐을 66% 줄이며 3D 아키텍처 맵을 제공합니다.',
  de: 'Zero-Upload PR-Security-Gate für KI-Code, Supabase-RLS, geleakte Keys, manipulierte MCP-Skills & erreichbare CVEs — 66 % weniger Lärm plus 3D-Architektur.',
  es: 'Puerta PR sin subir código para código IA, Supabase RLS, claves expuestas, skills MCP maliciosas y CVEs alcanzables: 66 % menos ruido y mapas 3D incluidos.',
};

const COMMANDS = {
  cli: 'npx -y @archray/cli check . --fail-on p0',
  action: `- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    report-file: archray-report.html
    api-key: \${{ secrets.ARCHRAY_API_KEY }}`,
  mcp: 'npx -y @archray/mcp',
};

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
        publisher: { '@id': PERSON_ID },
      },
      PERSON_NODE,
      {
        '@type': 'SoftwareApplication',
        '@id': `${ORIGIN}/#software`,
        name: 'ArchRay',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows',
        softwareVersion: '0.8.0',
        url: `${ORIGIN}/`,
        author: { '@id': PERSON_ID },
        isRelatedTo: RELATED_SOFTWARE,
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
  const proofRows = t.proofRows.map((r) => `<div class="proof-row">
    <div class="proof-row-top"><span class="proof-sev">${esc(r.sev)}</span><span class="proof-rule">${esc(r.rule)}</span><span class="proof-loc">${esc(r.loc)}</span></div>
    <div class="proof-msg">${esc(r.msg)}</div>
  </div>`).join('\n');

  const diffCards = t.diffCards.map((d, idx) => `<article class="diff-card">
    <span class="diff-num" style="--c:${d.c}">0${idx + 1}</span>
    <div class="diff-k">${esc(d.k)}</div>
    <h3>${esc(d.title)}</h3>
    <p>${esc(d.desc)}</p>
    <div class="diff-foot"><span>${esc(d.meta)}</span><a class="glink" href="${esc(d.href)}">${esc(d.guide)}</a></div>
  </article>`).join('\n');

  const tierCards = t.tiers.map((tier) => `<article class="tier-card${tier.cls ? ` ${tier.cls}` : ''}">
    <span class="tier-tag" style="--c:${tier.c}">${esc(tier.tag)}</span>
    <h3>${esc(tier.name)}</h3>
    <div class="tier-price">${esc(tier.price)}</div>
    <p class="tier-sub">${esc(tier.sub)}</p>
    <ul class="tier-list">${tier.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <a class="btn${tier.cls === 'is-pro' ? ' primary' : ''}" href="${esc(tier.href)}">${esc(tier.cta)}</a>
  </article>`).join('\n');

  const pricingParas = t.pricingCopy.map((p) => `<p>${p}</p>`).join('\n          ');
  const receiptRows = t.receiptRows.map((r) => `<div class="r-row${r.cls ? ` ${r.cls}` : ''}">
          <span>${esc(r.name)}<small>${esc(r.sub)}</small></span>
          <span class="c">${esc(r.qty)}</span>
          <span class="p">${esc(r.price)}</span>
        </div>`).join('\n');

  const lifecycleCards = t.lifecycleSteps.map((s) => `<a class="lc-step${s.current ? ' is-current' : ''}" href="${esc(s.url)}"${s.url.startsWith('https://') ? ' target="_blank" rel="noopener"' : ''}>
    <span class="lc-day">${esc(s.day)}</span>
    <strong>${esc(s.name)}</strong>
    <span>${esc(s.desc)}</span>
  </a>`).join('\n');

  const faqItems = t.faqs.map((f, idx) => `<details class="faq-item" style="--c:${f.c}"${idx < 2 ? ' open' : ''}>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`).join('\n');

  html += `
  <main id="main">
    <!-- Screen 1: Hero & PR Block Proof -->
    <section class="hero" id="top">
      <div class="wrap">
        <div class="hero-copy">
          <span class="eyebrow">${esc(t.eyebrow)}</span>
          <h1>${t.heroTitle}</h1>
          <p class="lead">${esc(t.heroLead)}</p>
          <ul class="pts">${points}</ul>
          <div class="cmd-box hero-cmd-box" id="heroCmd">
            <div class="cmd-tabs" role="tablist">
              <button type="button" class="is-active" data-cmd="cli" role="tab" aria-selected="true">${esc(t.cmdTabCli)}</button>
              <button type="button" data-cmd="action" role="tab" aria-selected="false">${esc(t.cmdTabAction)}</button>
              <button type="button" data-cmd="mcp" role="tab" aria-selected="false">${esc(t.cmdTabMcp)}</button>
            </div>
            <pre><code id="cmdText">${esc(COMMANDS.cli)}</code></pre>
            <button type="button" class="cmd-copy" data-copy-cmd data-label="${esc(t.copyBtn)}" data-copied="${esc(t.copiedBtn)}">${esc(t.copyBtn)}</button>
          </div>
          <div class="ctas">
            <a class="btn primary" href="#features">${esc(t.ctaPrimary)}</a>
            <a class="btn" href="${proHref}">${esc(t.ctaPro)}</a>
          </div>
          <p class="hnote">
            <span class="trust">${esc(t.trustLine)}</span><br />
            <button type="button" class="hero-film-link" data-open-film>${esc(t.ctaFilm)}</button>
          </p>
        </div>
        <div class="hero-proof">
          <div class="proof-card">
            <div class="proof-head">
              <span class="proof-cmd">$ ${esc(t.proofTitle)}</span>
              <span class="proof-badge">${esc(t.proofBadge)}</span>
            </div>
            <div class="proof-rows">${proofRows}</div>
            <div class="proof-funnel">
              <span>${esc(t.proofFunnelLabel)}</span>
              <strong>${esc(t.proofFunnelValue)}</strong>
            </div>
            <a class="proof-bonus" href="#liveSandbox">
              <img src="/images/demo-3d-${imgSuffix}.webp" width="1400" height="840" alt="${esc(t.imgAltMain)}" fetchpriority="high" decoding="async" />
              <div>
                <b>${esc(t.proofBonusTitle)}</b>
                <span>${esc(t.proofBonusSub)}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true"><div class="ticker-track">${tickerItems}</div></div>

    <!-- Screen 2: 3 Differentiators -->
    <section id="features">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--tomato)">${esc(t.diffLabel)}</div>
          <h2>${esc(t.diffTitle)}</h2>
          <p>${esc(t.diffLead)}</p>
        </div>
        <div class="diff-grid">${diffCards}</div>
      </div>
    </section>

    <!-- Screen 3: Pricing Golden Slot -->
    <section id="pricing" style="padding-top:24px;">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--mint)">${esc(t.duoLabel)}</div>
          <h2>${esc(t.duoTitle)}</h2>
        </div>
        <div class="tier-grid">${tierCards}</div>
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

    <!-- Screen 4: Live Advisories Shelf -->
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

    <!-- Screen 5: 20% Bonus 2D/3D Visual Base + 3-Site Lifecycle + FAQ -->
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

    <section id="lifecycle" style="padding-top:24px;">
      <div class="wrap">
        <div class="head">
          <div class="label" style="--c:var(--mint)">${esc(t.lifecycleLabel)}</div>
          <h2>${esc(t.lifecycleTitle)}</h2>
        </div>
        <div class="lifecycle-strip">${lifecycleCards}</div>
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
          <a class="btn primary" href="#top">${esc(t.endCtaFree)}</a>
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
  html += footer({ lang, dofollowEco: true });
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
