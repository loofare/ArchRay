#!/usr/bin/env node
/** Generate the bilingual /pro/ commercial page in the ArchRay gallery system. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, breadcrumb, codeBlock, esc, footer, head, header, jsonLd } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const TODAY = '2026-12-09';

function graph(isZh) {
  const url = `${ORIGIN}/${isZh ? 'zh/' : ''}pro/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: ['en', 'zh-CN'] },
      { '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'David Yin', url: 'https://davidyin.dev', sameAs: ['https://github.com/loofare'] },
      { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name: 'ArchRay', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Linux, Windows', url: `${ORIGIN}/`, author: { '@id': `${ORIGIN}/#person` } },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url,
        name: isZh ? 'ArchRay Pro 方案与价格' : 'ArchRay Pro plans and pricing',
        description: isZh ? '私有情报中台、持续守护与 Remote MCP 的商业方案。' : 'Commercial plans for the private intelligence hub, continuous guard and Remote MCP.',
        inLanguage: isZh ? 'zh-CN' : 'en', datePublished: TODAY, dateModified: TODAY,
        isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#software` }, breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ArchRay', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: isZh ? 'Pro 与企业方案' : 'Pro & Enterprise', item: url },
      ] },
    ],
  };
}

function plans(isZh) {
  const L = (en, zh) => isZh ? zh : en;
  return [
    { name: 'Free', kind: 'free', price: L('$0 · open source', '¥0 · 开源'), desc: L('Local maps, scan and audit. One guarded project to try the hub.', '本地架构图、扫描与审计；可登记 1 个守护项目体验中台。'), items: L(
      ['Local Stdio MCP', '1 guarded project', 'Public advisory pages', 'Local audit + AI prompt rendering'],
      ['本地 Stdio MCP', '1 个守护项目', '公开情报页', '本地审计与 AI 提示词拼装'],
    ) },
    { name: 'Pro', featured: true, kind: 'pro', price: L('Per project · early access', '按项目 · 抢先体验'), desc: L('Continuous prioritized upgrade intelligence without uploading source.', '无需上传源码，获得持续、分级的升级情报。'), items: L(
      ['3–5 guarded projects', 'P0 instant + P1 weekly', 'Remote MCP playbooks + AI repair packs', 'Slack / Feishu / DingTalk webhooks'],
      ['3–5 个守护项目', 'P0 即时 + P1 周报', 'Remote MCP 避坑指南 + AI 修复任务包', 'Slack / 飞书 / 钉钉 Webhook'],
    ) },
    { name: L('Team & Enterprise', '团队与企业'), kind: 'enterprise', price: L('Custom · talk to us', '定制 · 联系合作'), desc: L('Multi-repo fleets, strict zero-metadata mode and private deployment.', '多仓库组合、极严零元数据模式与私有化部署。'), items: L(
      ['Up to 50 projects per account', '5-line CI SBOM sync', 'Strict zero-metadata mode', 'Private hub + custom rules'],
      ['单账号最多 50 个项目', '5 行 CI SBOM 自动同步', '极严零元数据模式', '私有化中台 + 定制规则'],
    ) },
  ];
}

function body(isZh) {
  const L = (en, zh) => isZh ? zh : en;
  const planCards = plans(isZh).map((p) => `<article class="plan-card${p.kind === 'pro' ? ' is-pro' : p.kind === 'enterprise' ? ' is-enterprise' : ''}">
      ${p.featured ? `<span class="plan-badge">${L('Early access', '抢先体验')}</span>` : ''}
      <h3>${esc(p.name)}</h3>
      <p class="plan-price">${esc(p.price)}</p>
      <p>${esc(p.desc)}</p>
      <ul class="plan-features">${p.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>`).join('\n');
  const crumb = breadcrumb(isZh, [`<a href="${isZh ? '/zh/' : '/'}">ArchRay</a>`, `<span aria-current="page">${L('Pro & Enterprise', 'Pro 与企业方案')}</span>`]);
  return `${header({ isZh, active: 'pro', pair: { en: `${ORIGIN}/pro/`, zh: `${ORIGIN}/zh/pro/` } })}
  <main class="wrap guide-main">
    ${crumb}
    <section class="pro-hero">
      <h1>${L('Keep the free local base. Add continuous, private upgrade intelligence.', '本地底座永久免费，按需叠加私有、持续的升级情报。')}</h1>
      <p class="guide-lead">${L('ArchRay Local stays open source. ArchRay Pro runs crawling, verification and prioritisation, then pushes only the decisions your team needs — never your source.', 'ArchRay 本地版永久开源；Pro 在云端完成采集、核验与分级，只把团队真正需要处理的决策推给你，绝不上传源码。')}</p>
      <div class="pro-actions">
        <a class="btn-solid" href="${L('/advisories/', '/zh/advisories/')}">${L('Browse verified advisories', '查看已核验情报')}</a>
        <a class="btn-outline" href="#plans">${L('Compare plans', '对比套餐')}</a>
      </div>
      <ul class="pill-strip">
        <li>${L('No source upload', '零源码上传')}</li>
        <li>${L('P0 instant, P1 weekly', 'P0 即时，P1 周报')}</li>
        <li>${L('Local-first, cloud optional', '本地优先，云端可选')}</li>
      </ul>
    </section>

    <section id="plans">
      <h2>${L('Plans', '套餐')}</h2>
      <div class="plan-grid">${planCards}</div>
      <p class="note">${L('No invented prices and no fake checkout. Pro is in early access; Team & Enterprise is scoped with you.', '页面不虚构价格或支付按钮。Pro 处于抢先体验阶段；团队与企业方案按实际仓库规模与部署方式共同确认。')}</p>
    </section>

    <section id="connect">
      <h2>${L('Three ways to connect', '三端极速接入')}</h2>
      <h3>${L('Local Stdio MCP', '本地 Stdio MCP')}</h3>
      ${codeBlock('npx', 'npx -y @archray/mcp', isZh)}
      <h3>${L('Remote HTTP MCP', 'Remote HTTP MCP')}</h3>
      ${codeBlock('endpoint', 'https://mcp.archray.dev/mcp', isZh)}
      <p class="note">${L('Also available through the <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>; registered in the Official MCP Registry as <code>io.github.loofare/archray</code>.', '也可通过 <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 接入；已登记至 Official MCP Registry（<code>io.github.loofare/archray</code>）。')}</p>
      <h3>${L('5-line GitHub Action SBOM sync', '5 行 GitHub Action SBOM 同步')}</h3>
      ${codeBlock('github-actions', `- uses: loofare/ArchRay@v0.7.1
  with:
    hub-url: https://mcp.archray.dev
    api-key: \${{ secrets.ARCHRAY_API_KEY }}
    project-name: \${{ github.repository }}`, isZh)}
      <p class="note">${L('The legacy subpath <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> remains supported.', '旧的子路径 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> 继续兼容。')}</p>
    </section>

    <section id="privacy">
      <h2>${L('Two privacy modes. Zero source upload.', '两档隐私承诺，零源码上传。')}</h2>
      <div class="table-scroll"><table class="spec-table">
        <thead><tr><th>${L('Data', '数据')}</th><th>standard</th><th>strict</th></tr></thead>
        <tbody>
          <tr><th>${L('Package name + version', '包名与版本')}</th><td>✓</td><td>✓</td></tr>
          <tr><th>${L('Scope / layer / exposure', '作用域 / 层级 / 暴露面')}</th><td>✓</td><td>—</td></tr>
          <tr><th>${L('Source code, paths, .env, secrets', '源码、路径、.env、密钥')}</th><td>—</td><td>—</td></tr>
          <tr><th>${L('Private package names / registries', '私有包名 / 私有 registry')}</th><td>—</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>${L('Strict-mode emails never guess paths. They print a local command such as', '极严模式邮件不猜测项目路径，只输出本地命令，例如')} <code>archray audit . --advisory ARC-2026-0110 --prompt</code>.</p>
    </section>

    <section class="enterprise-card" id="enterprise">
      <h2>${L('Enterprise & partnership', '企业与商业合作')}</h2>
      <p>${L('We partner on private intelligence hubs, custom security rules, architecture/security deep-dives and CI rollout. Tell us your stack and constraints; we will scope it openly.', '我们承接私有情报中台、定制安全规则、架构与安全深度诊断，以及 CI 落地合作。欢迎说明技术栈与约束，我们会透明地一起界定范围。')}</p>
      <ul>
        <li>${L('Email: ', '邮件：')}<a href="mailto:pro@archray.dev">pro@archray.dev</a></li>
        <li>${L('GitHub Discussions: ', 'GitHub Discussions：')}<a href="https://github.com/loofare/ArchRay/discussions">github.com/loofare/ArchRay/discussions</a></li>
      </ul>
      <p class="note">${L('The free local base remains fully usable without an account.', '免费本地底座无需账号即可完整使用。')}</p>
    </section>
  </main>
${footer(isZh)}`;
}

function page(isZh) {
  const url = `${ORIGIN}/${isZh ? 'zh/' : ''}pro/`;
  const title = isZh ? 'ArchRay Pro · 私有安全升级情报与持续守护 · 价格与团队方案' : 'ArchRay Pro · Private security upgrade intelligence and continuous guard';
  const description = isZh
    ? 'ArchRay Pro 提供私有安全升级情报中台、按项目持续守护、Remote MCP 完整避坑指南与 AI 修复任务包；免费本地底座永久开源。'
    : 'ArchRay Pro adds a private security-upgrade hub, continuous per-project guard, Remote MCP playbooks and AI repair packs. The local base stays free.';
  return `${head({ isZh, title, description, url, pair: { en: `${ORIGIN}/pro/`, zh: `${ORIGIN}/zh/pro/` }, graph: graph(isZh) })}
${body(isZh)}`;
}

for (const isZh of [false, true]) {
  const dir = path.join(SITE, isZh ? 'zh/pro' : 'pro');
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), page(isZh));
}

function updateSitemap() {
  const file = path.join(SITE, 'sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:zh\/)?pro\/<\/loc><\/url>/g, '');
  const entries = [`${ORIGIN}/pro/`, `${ORIGIN}/zh/pro/`].map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
  writeFileSync(file, xml.replace('</urlset>', `${entries}\n</urlset>`));
}

function updateLlms() {
  for (const [name, isZh] of [['llms.txt', false], ['llms-zh.txt', true]]) {
    const file = path.join(SITE, name);
    let text = readFileSync(file, 'utf8');
    const start = '<!-- pro:start -->';
    const end = '<!-- pro:end -->';
    text = text.replace(new RegExp(`${start}[\\s\\S]*?${end}`, 'g'), '').trimEnd();
    const section = `${start}\n## ${isZh ? 'Pro 与企业方案' : 'Pro and enterprise plans'}\n\n${isZh ? '私有升级情报中台、按项目持续守护、Remote MCP 与企业合作入口。' : 'Private upgrade intelligence hub, continuous per-project guard, Remote MCP and enterprise partnership.'}\n\n- ${ORIGIN}/pro/\n- ${ORIGIN}/zh/pro/\n${end}`;
    writeFileSync(file, `${text}\n\n${section}\n`);
  }
}

updateSitemap();
updateLlms();
console.log('gen-pro: wrote site/pro/index.html + site/zh/pro/index.html; sitemap/llms updated');
