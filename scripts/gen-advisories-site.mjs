#!/usr/bin/env node
/**
 * Generate public, bilingual GEO advisory pages in the ArchRay gallery system.
 * Public pages expose only the decision layer; private playbooks/prompts never appear.
 * Run: npm run gen:advisories
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, breadcrumb, codeBlock, esc, footer, head, header, jsonLd } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const DATA = path.join(ROOT, 'hub', 'data', 'advisories');
const TODAY = '2026-12-09';

const cards = readdirSync(DATA)
  .filter((name) => /^ARC-\d{4}-\d{4,}\.json$/.test(name))
  .sort()
  .map((name) => JSON.parse(readFileSync(path.join(DATA, name), 'utf8')));

function plain(value) {
  return String(value ?? '').replace(/`([^`]+)`/g, '$1').replace(/\s+/g, ' ').trim();
}

function clip(value, min, max) {
  let text = plain(value);
  if (text.length > max) text = text.slice(0, max - 1).trimEnd() + '…';
  if (text.length < min) text = `${text} ArchRay 安全升级情报与分支最小安全版本对照。`;
  if (text.length > max) text = text.slice(0, max);
  return text;
}

function pagePath(card, isZh, kind = 'detail') {
  if (kind === 'index') return isZh ? '/zh/advisories/' : '/advisories/';
  return `/${isZh ? 'zh/' : ''}advisories/${card.component.tech_id}/${card.advisory_id.toLowerCase()}/`;
}

function pageUrl(card, isZh, kind = 'detail') {
  return `${ORIGIN}${pagePath(card, isZh, kind)}`;
}

function sevClass(urgency) {
  return urgency === 'P0_URGENT' ? 'is-p0' : urgency === 'P1_IMPORTANT' ? 'is-p1' : 'is-p2';
}
function sevLabel(urgency) {
  return urgency === 'P0_URGENT' ? 'P0' : urgency === 'P1_IMPORTANT' ? 'P1' : 'P2';
}
function sevText(urgency) {
  return urgency === 'P0_URGENT' ? 'URGENT' : urgency === 'P1_IMPORTANT' ? 'IMPORTANT' : 'LOW';
}

function graph({ isZh, url, title, description, dateModified, crumbs, article, itemList }) {
  const pageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const g = [
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: ['en', 'zh-CN'], publisher: { '@id': `${ORIGIN}/#person` } },
    { '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'David Yin', url: 'https://davidyin.dev', sameAs: ['https://github.com/loofare'] },
    { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name: 'ArchRay', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Linux, Windows', url: `${ORIGIN}/`, author: { '@id': `${ORIGIN}/#person` } },
    {
      '@type': article ? 'TechArticle' : 'CollectionPage', '@id': pageId, url, name: title, description,
      inLanguage: isZh ? 'zh-CN' : 'en', datePublished: '2026-12-09', dateModified: dateModified || TODAY,
      isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#software` }, breadcrumb: { '@id': breadcrumbId },
      ...(article ? { mainEntity: { '@id': `${url}#article` } } : {}),
      ...(itemList ? { mainEntity: { '@id': `${url}#itemlist` } } : {}),
    },
    {
      '@type': 'BreadcrumbList', '@id': breadcrumbId,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.url ? { item: c.url } : {}) })),
    },
  ];
  if (article) g.push(article);
  if (itemList) g.push(itemList);
  return { '@context': 'https://schema.org', '@graph': g };
}

function versionTable(card, isZh) {
  const rows = card.version_guidance.map((g) => `<tr>
        <th scope="row"><code>${esc(g.branch)}</code></th>
        <td><code>${esc(g.affected_range)}</code></td>
        <td class="is-strong"><code>${esc(g.minimal_safe_version)}</code></td>
        <td>${esc(g.breaking_change_risk)}${g.branch_eol ? (isZh ? '（EOL）' : ' (EOL)') : ''}</td>
      </tr>`).join('\n');
  return `<div class="table-scroll">
  <table class="spec-table">
    <caption>${isZh ? '分支级最小安全版本' : 'Branch-level minimum safe versions'}</caption>
    <thead><tr><th>${isZh ? '分支' : 'Branch'}</th><th>${isZh ? '受影响范围' : 'Affected range'}</th><th>${isZh ? '最小安全版本' : 'Minimum safe version'}</th><th>${isZh ? '破坏性风险' : 'Breaking risk'}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</div>`;
}

function toc(isZh, card) {
  const items = [
    ['overview', isZh ? '一句话速览' : 'At a glance'],
    ['versions', isZh ? '最小安全版本' : 'Minimum safe versions'],
    ['signals', isZh ? '漏洞信号' : 'Vulnerability signals'],
    ['sources', isZh ? '官方来源' : 'Official sources'],
    ['next', isZh ? '下一步' : 'Next step'],
  ];
  return `<aside class="guide-toc" aria-label="${isZh ? '本页目录' : 'On this page'}">
  <div class="guide-toc-title">${isZh ? '本页目录' : 'On this page'}</div>
  <ul>${items.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ul>
  <p class="guide-toc-meta">${esc(card.advisory_id)}</p>
</aside>`;
}

function renderDetail(card, isZh) {
  const enUrl = pageUrl(card, false);
  const zhUrl = pageUrl(card, true);
  const url = isZh ? zhUrl : enUrl;
  const id = card.advisory_id;
  const name = card.component.name;
  const title = isZh
    ? `${name} ${id} 安全升级情报 — 最小安全版本与影响面`
    : `${name} ${id} upgrade advisory — minimum safe versions and impact`;
  const summary = card.public_summary[isZh ? 'zh-CN' : 'en'];
  const description = clip(`${plain(summary)} ${isZh ? `紧急度 ${card.urgency}；查看分支最小安全版本、CVE/GHSA 信号与官方来源。` : `Urgency ${card.urgency}; branch safe versions, CVE/GHSA signals and official sources.`} (${id})`, isZh ? 45 : 70, 170);
  const article = {
    '@type': 'TechArticle', '@id': `${url}#article`, headline: title, description,
    inLanguage: isZh ? 'zh-CN' : 'en', datePublished: '2026-12-09',
    dateModified: card.verified_at ? String(card.verified_at).slice(0, 10) : TODAY,
    author: { '@id': `${ORIGIN}/#person` }, publisher: { '@id': `${ORIGIN}/#person` },
    isPartOf: { '@id': `${ORIGIN}/#website` }, mainEntityOfPage: { '@id': `${url}#webpage` },
    about: { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name }, 
    keywords: [name, card.component.ecosystem, ...(card.signals.cve_ids ?? []), ...(card.signals.ghsa_ids ?? [])].join(', '),
  };
  const crumbs = [
    { name: 'ArchRay', url: `${ORIGIN}/` },
    { name: isZh ? '安全升级情报' : 'Security advisories', url: pageUrl(card, isZh, 'index') },
    { name: `${name} ${id}` },
  ];
  const g = graph({ isZh, url, title, description, dateModified: card.verified_at, crumbs, article });
  const signals = [
    ...(card.signals.cve_ids ?? []).map((x) => `<li>${esc(x)}</li>`),
    ...(card.signals.ghsa_ids ?? []).map((x) => `<li>${esc(x)}</li>`),
    card.signals.in_cisa_kev ? '<li>CISA KEV</li>' : '',
    typeof card.signals.epss_score === 'number' ? `<li>EPSS ${(card.signals.epss_score * 100).toFixed(2)}%</li>` : '',
  ].filter(Boolean).join('');
  const sources = (card.sources ?? []).map((s) => `<li><a href="${esc(s.url)}" rel="noopener noreferrer">${esc(s.url)}</a></li>`).join('\n');
  const firstSafe = card.version_guidance[0]?.minimal_safe_version ?? '—';
  const crumb = breadcrumb(isZh, [`<a href="${isZh ? '/zh/' : '/'}">ArchRay</a>`, `<a href="${isZh ? '/zh/advisories/' : '/advisories/'}">${isZh ? '安全升级情报' : 'Security advisories'}</a>`, `<span aria-current="page">${esc(name)} ${esc(id)}</span>`]);
  return `${head({ isZh, title, description, url, pair: { en: enUrl, zh: zhUrl }, graph: g, type: 'article' })}
${header({ isZh, active: 'advisories', pair: { en: enUrl, zh: zhUrl } })}
  <main class="wrap guide-main">
    ${crumb}
    <div class="guide-shell">
      <article class="guide-article">
        <div class="adv-detail-head">
          <span class="sev-badge ${sevClass(card.urgency)}">${sevLabel(card.urgency)} · ${sevText(card.urgency)}</span>
          <span class="eco-badge">${esc(card.component.ecosystem)}</span>
          <span class="ver-badge">→ ${esc(firstSafe)}</span>
        </div>
        <h1>${esc(name)} ${esc(id)} ${isZh ? '安全升级情报' : 'security upgrade advisory'}</h1>
        <p class="guide-lead">${esc(summary)}</p>
        <div class="guide-meta">
          <span>${esc(card.component.ecosystem)} · ${esc(card.component.tech_id)}</span>
          <time datetime="${esc(String(card.verified_at).slice(0, 10))}">${isZh ? '核验于' : 'Verified'} ${esc(String(card.verified_at).slice(0, 10))}</time>
          <span>${isZh ? '状态' : 'Status'} · ${esc(card.review_status)}</span>
        </div>
        <section id="overview" class="answer-box">
          <div class="answer-box-label">${isZh ? '一句话速览' : 'At a glance'}</div>
          <p>${esc(summary)}</p>
          <p><span class="ver-badge">→ ${esc(firstSafe)}</span> ${isZh ? '是当前分支的最小安全版本；请按实际安装分支核对下表。' : 'is the minimum safe version on the first branch; confirm your installed branch below.'}</p>
        </section>
        <section id="versions">
          <h2>${isZh ? '分支最小安全版本' : 'Minimum safe versions by branch'}</h2>
          <p>${isZh ? '下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。' : 'The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.'}</p>
          ${versionTable(card, isZh)}
        </section>
        <section id="signals">
          <h2>${isZh ? '漏洞信号' : 'Vulnerability signals'}</h2>
          <ul class="adv-detail-signals">${signals || `<li>${isZh ? '无公开 CVE/GHSA 信号' : 'No public CVE/GHSA signal'}</li>`}</ul>
        </section>
        <section id="sources">
          <h2>${isZh ? '官方一手来源' : 'Official primary sources'}</h2>
          <ul class="source-list">${sources}</ul>
        </section>
        <section id="next" class="adv-cta-card">
          <h2>${isZh ? '把情报变成架构级修复' : 'Turn the advisory into an architecture-aware fix'}</h2>
          <p>${isZh ? '在本地计算 direct / upstream / mustKeep / flows 爆炸半径，再让 Coding Agent 按最小范围升级；源码不上传。' : 'Compute direct / upstream / mustKeep / flows locally, then let a coding agent make the smallest safe upgrade. No source upload.'}</p>
          ${codeBlock('local-mcp', 'npx -y @archray/mcp', isZh)}
          <div class="adv-cta-actions">
            <a class="btn-solid" href="${isZh ? '/zh/pro/' : '/pro/'}">${isZh ? '查看 Pro 与企业方案' : 'See Pro & enterprise plans'}</a>
            <a class="btn-outline" href="${isZh ? '/zh/guides/' : '/guides/'}">${isZh ? '本地安装指南' : 'Local setup guides'}</a>
          </div>
        </section>
      </article>
      ${toc(isZh, card)}
    </div>
  </main>
${footer(isZh)}`;
}

function renderIndex(isZh) {
  const url = isZh ? `${ORIGIN}/zh/advisories/` : `${ORIGIN}/advisories/`;
  const enUrl = `${ORIGIN}/advisories/`;
  const zhUrl = `${ORIGIN}/zh/advisories/`;
  const title = isZh ? '安全升级情报 — 分支最小安全版本与漏洞信号' : 'Security upgrade advisories — minimum safe versions and signals';
  const description = clip(isZh
    ? 'ArchRay 已核验的 npm、PyPI 与 Docker 安全升级情报：P0/P1/P2 紧急度、分支最小安全版本、CVE/GHSA/KEV/EPSS 信号与官方来源。'
    : 'Verified npm, PyPI and Docker security upgrade advisories from ArchRay: P0/P1/P2 urgency, branch safe versions, CVE/GHSA/KEV/EPSS signals and official sources.', isZh ? 45 : 70, 170);
  const itemList = {
    '@type': 'ItemList', '@id': `${url}#itemlist`, numberOfItems: cards.length,
    itemListElement: cards.map((card, i) => ({ '@type': 'ListItem', position: i + 1, name: `${card.component.name} ${card.advisory_id}`, url: pageUrl(card, isZh) })),
  };
  const g = graph({ isZh, url, title, description, dateModified: TODAY, crumbs: [{ name: 'ArchRay', url: `${ORIGIN}/` }, { name: isZh ? '安全升级情报' : 'Security advisories' }], itemList });
  const p0 = cards.filter((c) => c.urgency === 'P0_URGENT').length;
  const p1 = cards.filter((c) => c.urgency === 'P1_IMPORTANT').length;
  const ecos = new Set(cards.map((c) => c.component.ecosystem.toLowerCase())).size;
  const rows = cards.map((card) => {
    const summary = card.public_summary[isZh ? 'zh-CN' : 'en'];
    const firstSafe = card.version_guidance[0]?.minimal_safe_version ?? '—';
    const ids = [...(card.signals.cve_ids ?? []), ...(card.signals.ghsa_ids ?? [])].slice(0, 2).join(' · ');
    return `<li class="adv-item" data-advisory="${esc(card.advisory_id)}" data-urgency="${sevLabel(card.urgency).toLowerCase()}" data-eco="${esc(card.component.ecosystem.toLowerCase())}">
        <a href="${esc(pagePath(card, isZh))}" class="adv-row" aria-label="${esc(card.component.name)} ${esc(card.advisory_id)}">
          <div class="adv-row-head">
            <span class="sev-badge ${sevClass(card.urgency)}">${sevLabel(card.urgency)} · ${sevText(card.urgency)}</span>
            <span class="eco-badge">${esc(card.component.ecosystem)}</span>
            <span class="ver-badge">→ ${esc(firstSafe)}</span>
            <span class="adv-row-arrow" aria-hidden="true">${isZh ? '查看 →' : 'View →'}</span>
          </div>
          <h2 class="adv-row-title">${esc(card.component.name)} · ${esc(card.advisory_id)}</h2>
          <p class="adv-row-summary">${esc(summary)}</p>
          <div class="adv-row-meta"><span>${esc(ids)}</span><span>${isZh ? '核验于' : 'Verified'} ${esc(String(card.verified_at).slice(0, 10))}</span></div>
        </a>
      </li>`;
  }).join('\n');
  const latest = cards.map((c) => String(c.verified_at || '')).sort().at(-1)?.slice(0, 10) || TODAY;
  const crumb = breadcrumb(isZh, [`<a href="${isZh ? '/zh/' : '/'}">ArchRay</a>`, `<span aria-current="page">${isZh ? '安全升级情报' : 'Security advisories'}</span>`]);
  return `${head({ isZh, title: `${title} — ArchRay`, description, url, pair: { en: enUrl, zh: zhUrl }, graph: g })}
${header({ isZh, active: 'advisories', pair: { en: enUrl, zh: zhUrl } })}
  <main class="wrap guide-main">
    ${crumb}
    <h1>${isZh ? '安全升级情报' : 'Security upgrade advisories'}</h1>
    <p class="guide-lead">${esc(description)}</p>
    <div class="adv-stats">
      <div class="adv-stat"><strong>${cards.length}</strong><span>${isZh ? '已核验情报' : 'verified'}</span></div>
      <div class="adv-stat"><strong>${p0}</strong><span>${isZh ? 'P0 紧急' : 'P0 urgent'}</span></div>
      <div class="adv-stat"><strong>${p1}</strong><span>${isZh ? 'P1 重要' : 'P1 important'}</span></div>
      <div class="adv-stat"><strong>${ecos}</strong><span>${isZh ? '生态' : 'ecosystems'}</span></div>
    </div>
    <div class="adv-freshness"><span class="adv-live-dot" aria-hidden="true"></span>${isZh ? '7 大官方源每日 08:30 自动同步 · P0 紧急快车道实时插播' : '7 official sources sync daily at 08:30 · P0 urgent fast lane'}<span class="adv-freshness-date">${isZh ? '最近更新' : 'Updated'} ${esc(latest)}</span></div>
    <label class="adv-search"><span>${isZh ? '搜索' : 'Search'}</span><input id="advSearch" type="search" autocomplete="off" placeholder="${isZh ? '包名 / CVE / GHSA / ARC-ID' : 'package / CVE / GHSA / ARC-ID'}" /></label>
    <div class="adv-filters" role="group" aria-label="${isZh ? '筛选情报' : 'Filter advisories'}">
      <button type="button" class="filter-btn is-active" data-filter="all" aria-pressed="true">${isZh ? '全部' : 'All'}</button>
      <button type="button" class="filter-btn" data-filter="p0" aria-pressed="false">P0</button>
      <button type="button" class="filter-btn" data-filter="p1" aria-pressed="false">P1</button>
      <button type="button" class="filter-btn" data-filter="npm" aria-pressed="false">npm</button>
      <button type="button" class="filter-btn" data-filter="pypi" aria-pressed="false">PyPI</button>
      <button type="button" class="filter-btn" data-filter="docker" aria-pressed="false">Docker</button>
    </div>
    <ul class="adv-list" id="advList" data-live-feed="https://mcp.archray.dev/v1/feed.json" data-fallback-feed="/advisories/feed.json" data-locale="${isZh ? 'zh-CN' : 'en'}" data-static-updated="${esc(latest)}">${rows}</ul>
    <p class="adv-empty" id="advEmpty" hidden>${isZh ? '没有匹配的情报，试试清除搜索或切换筛选。' : 'No matching advisories. Clear the search or switch filters.'}</p>
    <section class="adv-cta-card">
      <h2>${isZh ? '从情报到架构级修复' : 'From advisory to architecture-aware fix'}</h2>
      <p>${isZh ? '公开页只展示决策层信息。完整升级 playbook 与 AI 修复提示词通过 ArchRay Pro Remote MCP 提供。' : 'Public pages expose the decision layer only. Full upgrade playbooks and AI repair prompts are available through ArchRay Pro Remote MCP.'}</p>
      <div class="adv-cta-actions"><a class="btn-solid" href="${isZh ? '/zh/pro/' : '/pro/'}">${isZh ? '查看 Pro 与企业方案' : 'See Pro & enterprise plans'}</a></div>
    </section>
  </main>
  <script src="/advisories-live.js?v=${ASSET_VER}" defer></script>

${footer(isZh)}`;
}


function updateHomeHighlights() {
  const rank = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
  // Keep the static home highlights in the same order as /advisories/feed.json:
  // urgent_pinned first, then urgency, then newest verified_at.
  const picks = [...cards]
    .sort((a, b) => {
      const ap = a.urgent_pinned ? 1 : 0;
      const bp = b.urgent_pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return (rank[a.urgency] ?? 9) - (rank[b.urgency] ?? 9) || String(b.verified_at).localeCompare(String(a.verified_at));
    })
    .slice(0, 3);
  const guideLinks = [
    { en: '/guides/architecture-aware-security-upgrade/', zh: '/zh/guides/architecture-aware-security-upgrade/', enT: 'Architecture-aware security upgrade audit', zhT: '架构感知安全升级审计', tag: 'Security' },
    { en: '/guides/local-remote-mcp-setup/', zh: '/zh/guides/local-remote-mcp-setup/', enT: 'Local & Remote MCP setup', zhT: 'Local 与 Remote MCP 接入', tag: 'MCP' },
    { en: '/guides/ci-sbom-continuous-guard/', zh: '/zh/guides/ci-sbom-continuous-guard/', enT: '5-line CI SBOM continuous guard', zhT: '5 行 CI SBOM 持续守护', tag: 'CI' },
    { en: '/guides/ai-dependency-upgrade-guardrails/', zh: '/zh/guides/ai-dependency-upgrade-guardrails/', enT: 'AI dependency upgrade guardrails', zhT: 'AI 依赖升级防越界护栏', tag: 'AI' },
  ];
  for (const [file, isZh] of [['index.html', false], ['zh/index.html', true]]) {
    const full = path.join(SITE, file);
    let html = readFileSync(full, 'utf8');
    const start = '<!-- home-highlights:start -->';
    const end = '<!-- home-highlights:end -->';
    const adv = picks.map((card) => {
      const summary = esc(card.public_summary[isZh ? 'zh-CN' : 'en']);
      const firstSafe = card.version_guidance[0]?.minimal_safe_version ?? '—';
      return `<a class="home-adv-card" data-advisory="${esc(card.advisory_id)}" href="${isZh ? `/zh/advisories/${esc(card.component.tech_id)}/${esc(card.advisory_id.toLowerCase())}/` : `/advisories/${esc(card.component.tech_id)}/${esc(card.advisory_id.toLowerCase())}/`}"><span class="sev-badge ${sevClass(card.urgency)}">${sevLabel(card.urgency)} · ${sevText(card.urgency)}</span><span class="eco-badge">${esc(card.component.ecosystem)}</span><strong>${esc(card.component.name)} · ${esc(card.advisory_id)}</strong><span class="home-adv-copy">${summary}</span><span class="ver-badge">→ ${esc(firstSafe)}</span></a>`;
    }).join('');
    const guides = guideLinks.map((g) => `<a class="home-guide-card" href="${esc(isZh ? g.zh : g.en)}"><span class="home-guide-tag">${esc(g.tag)}</span><strong>${esc(isZh ? g.zhT : g.enT)}</strong><span>${isZh ? '阅读指南 →' : 'Read guide →'}</span></a>`).join('');
    const section = `${start}
    <section class="section-band home-highlights" id="updates">
      <div class="wrap">
        <div class="section-intro">
          <p class="home-kicker">${isZh ? '持续更新' : 'Continuously updated'}</p>
          <h2>${isZh ? '最新安全情报与工程指南' : 'Latest security intelligence & engineering guides'}</h2>
          <p>${isZh ? '静态页面供搜索引擎与 AI 零 JS 索引；P0 紧急情报通过快车道实时插播。' : 'Static pages stay indexable without JS; P0 advisories arrive through the live fast lane.'}</p>
        </div>
        <div class="home-highlight-grid">
          <div class="home-highlight-col">
            <div class="home-col-head"><span>${isZh ? '安全升级情报' : 'Security advisories'}</span><a href="${isZh ? '/zh/advisories/' : '/advisories/'}">${isZh ? '查看全部 →' : 'View all →'}</a></div>
            <div class="home-adv-list" id="homeAdvList" data-live-feed="https://mcp.archray.dev/v1/feed.json" data-fallback-feed="/advisories/feed.json" data-locale="${isZh ? 'zh-CN' : 'en'}" data-static-updated="${esc(picks.map((c) => c.verified_at).sort().at(-1) || TODAY)}">${adv}</div>
          </div>
          <div class="home-highlight-col">
            <div class="home-col-head"><span>${isZh ? '精选工程指南' : 'Engineering guides'}</span><a href="${isZh ? '/zh/guides/' : '/guides/'}">${isZh ? '查看全部 →' : 'View all →'}</a></div>
            <div class="home-guide-list">${guides}</div>
          </div>
        </div>
      </div>
    </section>
    ${end}`;
    html = html.replace(new RegExp(`${start}[\\s\\S]*?${end}`, 'g'), section);
    writeFileSync(full, html);
  }
}

function write(file, html) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function updateSitemap() {
  const file = path.join(SITE, 'sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/archray\.dev\/(?:zh\/)?advisories\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
  const urls = [`${ORIGIN}/advisories/`, `${ORIGIN}/zh/advisories/`, ...cards.flatMap((card) => [pageUrl(card, false), pageUrl(card, true)])];
  const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
  writeFileSync(file, xml.replace('</urlset>', `${entries}\n</urlset>`));
}

function updateLlms() {
  const urls = [`${ORIGIN}/advisories/`, `${ORIGIN}/zh/advisories/`, ...cards.flatMap((card) => [pageUrl(card, false), pageUrl(card, true)])];
  for (const [name, isZh] of [['llms.txt', false], ['llms-zh.txt', true]]) {
    const file = path.join(SITE, name);
    let text = readFileSync(file, 'utf8');
    const start = '<!-- advisories:start -->';
    const end = '<!-- advisories:end -->';
    text = text.replace(new RegExp(`${start}[\\s\\S]*?${end}`, 'g'), '').trimEnd();
    const lines = urls.map((url) => `- ${url}`).join('\n');
    const section = `${start}\n## ${isZh ? '安全升级情报' : 'Security upgrade advisories'}\n\n${isZh ? '已核验的 npm、PyPI 与 Docker 分支最小安全版本与漏洞信号。' : 'Verified branch-level minimum safe versions and vulnerability signals for npm, PyPI and Docker.'}\n\n${lines}\n${end}`;
    writeFileSync(file, `${text}\n\n${section}\n`);
  }
}

function updateFeeds() {
  const entries = cards.map((card) => {
    const en = pageUrl(card, false);
    const zh = pageUrl(card, true);
    return { id: en, title: `${card.component.name} ${card.advisory_id}`, summary: plain(card.public_summary.en), updated: `${String(card.verified_at).slice(0, 10)}T00:00:00Z`, en, zh };
  });
  for (const [name, isZh] of [['feed.xml', false], ['zh/feed.xml', true]]) {
    const file = path.join(SITE, name);
    let xml = readFileSync(file, 'utf8');
    xml = xml.replace(/\s*<!-- advisories:start -->[\s\S]*?<!-- advisories:end -->/g, '');
    const body = entries.map((e) => `  <entry>
    <title>${esc(e.title)}</title>
    <link href="${e[isZh ? 'zh' : 'en']}" />
    <id>${e[isZh ? 'zh' : 'en']}</id>
    <updated>${e.updated}</updated>
    <summary>${esc(e.summary)}</summary>
  </entry>`).join('\n');
    writeFileSync(file, xml.replace('</feed>', `  <!-- advisories:start -->\n${body}\n  <!-- advisories:end -->\n</feed>`));
  }
}


function publicItem(card, isZh) {
  return {
    advisory_id: card.advisory_id,
    component: card.component,
    urgency: card.urgency,
    public_summary: card.public_summary,
    version_guidance: card.version_guidance,
    signals: card.signals,
    sources: card.sources,
    verified_at: card.verified_at,
    path_en: pageUrl(card, false),
    path_zh: pageUrl(card, true),
    urgent_pinned: Boolean(card.urgent_pinned),
    has_static_page: true,
  };
}

function writeFeed() {
  const updated = cards.map((c) => String(c.verified_at || '')).sort().at(-1) || TODAY;
  const feed = {
    schema_version: '1',
    updated_at: updated,
    cadence: 'daily 08:30 + P0 urgent fast lane',
    total: cards.length,
    p0_count: cards.filter((c) => c.urgency === 'P0_URGENT').length,
    p1_count: cards.filter((c) => c.urgency === 'P1_IMPORTANT').length,
    ecosystems: [...new Set(cards.map((c) => c.component.ecosystem))],
    items: [...cards].sort((a, b) => {
      const ap = a.urgent_pinned ? 1 : 0, bp = b.urgent_pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      const rank = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
      if (rank[a.urgency] !== rank[b.urgency]) return rank[a.urgency] - rank[b.urgency];
      return String(b.verified_at).localeCompare(String(a.verified_at));
    }).map((c) => publicItem(c, false)),
  };
  writeFileSync(path.join(SITE, 'advisories', 'feed.json'), JSON.stringify(feed, null, 2) + '\n');
  return feed;
}

for (const card of cards) {
  write(path.join(SITE, 'advisories', card.component.tech_id, card.advisory_id.toLowerCase(), 'index.html'), renderDetail(card, false));
  write(path.join(SITE, 'zh', 'advisories', card.component.tech_id, card.advisory_id.toLowerCase(), 'index.html'), renderDetail(card, true));
}
write(path.join(SITE, 'advisories', 'index.html'), renderIndex(false));
write(path.join(SITE, 'zh', 'advisories', 'index.html'), renderIndex(true));
updateSitemap();
updateLlms();
updateFeeds();
const feed = writeFeed();
updateHomeHighlights();
console.log(`gen-advisories: ${cards.length} cards -> ${cards.length * 2} detail pages + 2 indexes + feed.json (${feed.total} items); sitemap/llms/feeds updated`);
