#!/usr/bin/env node
/** Generate the six-language /pro/ commercial page in the ArchRay gallery system. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, breadcrumb, codeBlock, esc, footer, head, header, jsonLd, LANGS, LANG_ORDER } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const TODAY = '2026-12-11';

const T = {
  en: {
    title: 'ArchRay Pro · Private security upgrade intelligence and continuous guard',
    description: 'ArchRay Pro adds a private security-upgrade hub, continuous per-project guard, Remote MCP playbooks and AI repair packs. The local base stays free.',
    hero: 'Keep the free local base. Add continuous, private upgrade intelligence.',
    lead: 'ArchRay Local stays open source. ArchRay Pro runs crawling, verification and prioritisation, then pushes only the decisions your team needs, never your source.',
    browse: 'Browse verified advisories', compare: 'Compare plans',
    pill1: 'No source upload', pill2: 'P0 instant, P1 weekly', pill3: 'Local-first, cloud optional',
    plans: 'Plans', plansNote: 'No invented prices and no fake checkout. Pro is in early access; Team & Enterprise is scoped with you.',
    freeName: 'Free', freePrice: '$0 · open source', freeDesc: 'Local maps, scan and audit. One guarded project to try the hub.',
    proName: 'Pro', proPrice: 'Per project · early access', proDesc: 'Continuous prioritized upgrade intelligence without uploading source.',
    teamName: 'Team & Enterprise', teamPrice: 'Custom · talk to us', teamDesc: 'Multi-repo fleets, strict zero-metadata mode and private deployment.',
    early: 'Early access',
    connect: 'Three ways to connect', local: 'Local Stdio MCP', remote: 'Remote HTTP MCP', action: '5-line GitHub Action SBOM sync',
    glama: 'Also available through the <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>; registered in the Official MCP Registry as <code>io.github.loofare/archray</code>.',
    legacy: 'The legacy subpath <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> remains supported.',
    privacy: 'Two privacy modes. Zero source upload.', data: 'Data', package: 'Package name + version', scope: 'Scope / layer / exposure',
    source: 'Source code, paths, .env, secrets', privatePkg: 'Private package names / registries',
    strictLine: 'Strict-mode emails never guess paths. They print a local command such as',
    enterprise: 'Enterprise & partnership', enterpriseLead: 'We partner on private intelligence hubs, custom security rules, architecture/security deep-dives and CI rollout. Tell us your stack and constraints; we will scope it openly.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'The free local base remains fully usable without an account.',
    features: {
      free: ['Local Stdio MCP', '1 guarded project', 'Public advisory pages', 'Local audit + AI prompt rendering'],
      pro: ['3–5 guarded projects', 'P0 instant + P1 weekly', 'Remote MCP playbooks + AI repair packs', 'Slack / Feishu / DingTalk webhooks'],
      team: ['Up to 50 projects per account', '5-line CI SBOM sync', 'Strict zero-metadata mode', 'Private hub + custom rules'],
    },
  },
  zh: {
    title: 'ArchRay Pro · 私有安全升级情报与持续守护 · 价格与团队方案',
    description: 'ArchRay Pro 提供私有安全升级情报中台、按项目持续守护、Remote MCP 完整避坑指南与 AI 修复任务包；免费本地底座永久开源。',
    hero: '本地底座永久免费，按需叠加私有、持续的升级情报。',
    lead: 'ArchRay 本地版永久开源；Pro 在云端完成采集、核验与分级，只把团队真正需要处理的决策推给你，绝不上传源码。',
    browse: '查看已核验情报', compare: '对比套餐',
    pill1: '零源码上传', pill2: 'P0 即时，P1 周报', pill3: '本地优先，云端可选',
    plans: '套餐', plansNote: '页面不虚构价格或支付按钮。Pro 处于抢先体验阶段；团队与企业方案按实际仓库规模与部署方式共同确认。',
    freeName: 'Free', freePrice: '¥0 · 开源', freeDesc: '本地架构图、扫描与审计；可登记 1 个守护项目体验中台。',
    proName: 'Pro', proPrice: '按项目 · 抢先体验', proDesc: '无需上传源码，获得持续、分级的升级情报。',
    teamName: '团队与企业', teamPrice: '定制 · 联系合作', teamDesc: '多仓库组合、极严零元数据模式与私有化部署。',
    early: '抢先体验',
    connect: '三端极速接入', local: '本地 Stdio MCP', remote: 'Remote HTTP MCP', action: '5 行 GitHub Action SBOM 同步',
    glama: '也可通过 <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 接入；已登记至 Official MCP Registry（<code>io.github.loofare/archray</code>）。',
    legacy: '旧的子路径 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> 继续兼容。',
    privacy: '两档隐私承诺，零源码上传。', data: '数据', package: '包名与版本', scope: '作用域 / 层级 / 暴露面',
    source: '源码、路径、.env、密钥', privatePkg: '私有包名 / 私有 registry',
    strictLine: '极严模式邮件不猜测项目路径，只输出本地命令，例如',
    enterprise: '企业与商业合作', enterpriseLead: '我们承接私有情报中台、定制安全规则、架构与安全深度诊断，以及 CI 落地合作。欢迎说明技术栈与约束，我们会透明地一起界定范围。',
    email: '邮件：', discussions: 'GitHub Discussions：', freeNote: '免费本地底座无需账号即可完整使用。',
    features: {
      free: ['本地 Stdio MCP', '1 个守护项目', '公开情报页', '本地审计与 AI 提示词拼装'],
      pro: ['3–5 个守护项目', 'P0 即时 + P1 周报', 'Remote MCP 避坑指南 + AI 修复任务包', 'Slack / 飞书 / 钉钉 Webhook'],
      team: ['单账号最多 50 个项目', '5 行 CI SBOM 自动同步', '极严零元数据模式', '私有化中台 + 定制规则'],
    },
  },
  ja: {
    title: 'ArchRay Pro · プライベートなセキュリティ更新インテリジェンスと継続ガード',
    description: 'ArchRay Pro はプライベートな脆弱性ハブ、プロジェクト単位の継続ガード、Remote MCP プレイブック、AI 修復パックを提供します。ローカル版は無料のままです。',
    hero: '無料のローカル基盤に、継続的でプライベートな更新インテリジェンスを。',
    lead: 'ArchRay Local はオープンソースのまま。Pro はクラウドで収集・検証・優先順位付けを行い、チームに必要な判断だけを届けます。ソースはアップロードしません。',
    browse: '検証済みアドバイザリを見る', compare: 'プランを比較',
    pill1: 'ソースアップロードなし', pill2: 'P0 即時、P1 週次', pill3: 'ローカル優先、クラウド任意',
    plans: 'プラン', plansNote: '価格の捏造や偽の決済はありません。Pro はアーリーアクセス中で、Team & Enterprise は貴社の規模に合わせて個別に設計します。',
    freeName: 'Free', freePrice: '$0 · オープンソース', freeDesc: 'ローカルマップ、スキャン、監査。ハブを試すための1プロジェクト。',
    proName: 'Pro', proPrice: 'プロジェクト単位 · アーリーアクセス', proDesc: 'ソースをアップロードせず、継続的で優先順位付きの更新情報を利用できます。',
    teamName: 'Team & Enterprise', teamPrice: '個別 · ご相談', teamDesc: '複数リポジトリ、厳格なゼロメタデータモード、プライベートデプロイ。',
    early: 'アーリーアクセス',
    connect: '3つの接続方法', local: 'ローカル Stdio MCP', remote: 'Remote HTTP MCP', action: '5行 GitHub Action SBOM 同期',
    glama: '<a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> からも利用できます。Official MCP Registry に <code>io.github.loofare/archray</code> として登録済みです。',
    legacy: '旧サブパス <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> も引き続き利用できます。',
    privacy: '2つのプライバシーモード。ソースはアップロードしません。', data: 'データ', package: 'パッケージ名 + バージョン', scope: 'スコープ / レイヤー / 露出',
    source: 'ソースコード、パス、.env、シークレット', privatePkg: 'プライベートパッケージ名 / レジストリ',
    strictLine: '厳格モードのメールはパスを推測せず、次のようなローカルコマンドのみを出力します',
    enterprise: 'エンタープライズと提携', enterpriseLead: 'プライベートなインテリジェンスハブ、カスタムセキュリティルール、アーキテクチャ/セキュリティの深掘り、CI 展開を共同で進めます。技術スタックと制約をお知らせください。',
    email: 'メール：', discussions: 'GitHub Discussions：', freeNote: '無料のローカル基盤はアカウントなしで完全に利用できます。',
    features: {
      free: ['ローカル Stdio MCP', '1つのガード対象プロジェクト', '公開アドバイザリページ', 'ローカル監査 + AI プロンプト生成'],
      pro: ['3〜5つのガード対象プロジェクト', 'P0 即時 + P1 週次', 'Remote MCP プレイブック + AI 修復パック', 'Slack / Feishu / DingTalk Webhook'],
      team: ['アカウントあたり最大50プロジェクト', '5行 CI SBOM 同期', '厳格ゼロメタデータモード', 'プライベートハブ + カスタムルール'],
    },
  },
  ko: {
    title: 'ArchRay Pro · 프라이빗 보안 업그레이드 인텔리전스와 지속 가드',
    description: 'ArchRay Pro는 프라이빗 취약점 허브, 프로젝트별 지속 가드, Remote MCP 플레이북, AI 수정 팩을 제공합니다. 로컬 기반은 무료로 유지됩니다.',
    hero: '무료 로컬 기반에 지속적이고 프라이빗한 업그레이드 인텔리전스를 더하세요.',
    lead: 'ArchRay Local은 오픈 소스로 유지됩니다. Pro는 클라우드에서 수집·검증·우선순위화한 뒤 팀에 필요한 결정만 전달하며 소스는 업로드하지 않습니다.',
    browse: '검증된 보안 공지 보기', compare: '플랜 비교',
    pill1: '소스 업로드 없음', pill2: 'P0 즉시, P1 주간', pill3: '로컬 우선, 클라우드 선택',
    plans: '플랜', plansNote: '가격을 임의로 만들거나 가짜 결제를 제공하지 않습니다. Pro는 얼리 액세스이며 Team & Enterprise는 규모에 맞춰 설계합니다.',
    freeName: 'Free', freePrice: '$0 · 오픈 소스', freeDesc: '로컬 맵, 스캔, 감사. 허브를 체험할 1개 가드 프로젝트.',
    proName: 'Pro', proPrice: '프로젝트당 · 얼리 액세스', proDesc: '소스를 업로드하지 않고 지속적이고 우선순위화된 업그레이드 정보를 받습니다.',
    teamName: 'Team & Enterprise', teamPrice: '맞춤 · 문의', teamDesc: '다중 저장소, 엄격한 제로 메타데이터 모드, 프라이빗 배포.',
    early: '얼리 액세스',
    connect: '세 가지 연결 방식', local: '로컬 Stdio MCP', remote: 'Remote HTTP MCP', action: '5줄 GitHub Action SBOM 동기화',
    glama: '<a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>로도 사용할 수 있습니다. Official MCP Registry에 <code>io.github.loofare/archray</code>로 등록되어 있습니다.',
    legacy: '레거시 하위 경로 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code>도 계속 지원됩니다.',
    privacy: '두 가지 프라이버시 모드. 소스 업로드 없음.', data: '데이터', package: '패키지 이름 + 버전', scope: '범위 / 계층 / 노출',
    source: '소스 코드, 경로, .env, 시크릿', privatePkg: '프라이빗 패키지 이름 / 레지스트리',
    strictLine: '엄격 모드 이메일은 경로를 추측하지 않고 다음과 같은 로컬 명령만 출력합니다',
    enterprise: '엔터프라이즈 및 파트너십', enterpriseLead: '프라이빗 인텔리전스 허브, 맞춤 보안 규칙, 아키텍처/보안 심층 진단, CI 도입을 함께합니다. 기술 스택과 제약을 알려주세요.',
    email: '이메일: ', discussions: 'GitHub Discussions: ', freeNote: '무료 로컬 기반은 계정 없이도 완전히 사용할 수 있습니다.',
    features: {
      free: ['로컬 Stdio MCP', '1개 가드 프로젝트', '공개 보안 공지', '로컬 감사 + AI 프롬프트 생성'],
      pro: ['3–5개 가드 프로젝트', 'P0 즉시 + P1 주간', 'Remote MCP 플레이북 + AI 수정 팩', 'Slack / Feishu / DingTalk Webhook'],
      team: ['계정당 최대 50개 프로젝트', '5줄 CI SBOM 동기화', '엄격 제로 메타데이터 모드', '프라이빗 허브 + 맞춤 규칙'],
    },
  },
  de: {
    title: 'ArchRay Pro · Private Security-Upgrade-Intelligenz und kontinuierlicher Guard',
    description: 'ArchRay Pro ergänzt einen privaten Security-Hub, kontinuierlichen Guard pro Projekt, Remote-MCP-Playbooks und KI-Reparaturpakete. Die lokale Basis bleibt kostenlos.',
    hero: 'Die kostenlose lokale Basis behalten. Kontinuierliche, private Upgrade-Intelligenz ergänzen.',
    lead: 'ArchRay Local bleibt Open Source. Pro übernimmt Crawling, Prüfung und Priorisierung in der Cloud und liefert nur die Entscheidungen, die Ihr Team braucht – niemals Ihren Quellcode.',
    browse: 'Geprüfte Advisories ansehen', compare: 'Pläne vergleichen',
    pill1: 'Kein Quellcode-Upload', pill2: 'P0 sofort, P1 wöchentlich', pill3: 'Lokal zuerst, Cloud optional',
    plans: 'Pläne', plansNote: 'Keine erfundenen Preise und kein Fake-Checkout. Pro ist in Early Access; Team & Enterprise wird gemeinsam mit Ihnen dimensioniert.',
    freeName: 'Free', freePrice: '0 $ · Open Source', freeDesc: 'Lokale Karten, Scan und Audit. Ein geschütztes Projekt zum Testen des Hubs.',
    proName: 'Pro', proPrice: 'Pro Projekt · Early Access', proDesc: 'Kontinuierliche, priorisierte Upgrade-Intelligenz ohne Quellcode-Upload.',
    teamName: 'Team & Enterprise', teamPrice: 'Individuell · Kontakt', teamDesc: 'Mehrere Repositories, strikter Zero-Metadata-Modus und private Bereitstellung.',
    early: 'Early Access',
    connect: 'Drei Verbindungswege', local: 'Lokales Stdio-MCP', remote: 'Remote HTTP MCP', action: '5-zeilige GitHub-Action-SBOM-Synchronisierung',
    glama: 'Auch über den <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> verfügbar; im Official MCP Registry als <code>io.github.loofare/archray</code> registriert.',
    legacy: 'Der alte Unterpfad <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> bleibt unterstützt.',
    privacy: 'Zwei Datenschutzmodi. Kein Quellcode-Upload.', data: 'Daten', package: 'Paketname + Version', scope: 'Scope / Layer / Exposition',
    source: 'Quellcode, Pfade, .env, Secrets', privatePkg: 'Private Paketnamen / Registries',
    strictLine: 'E-Mails im strikten Modus raten keine Pfade, sondern geben einen lokalen Befehl aus wie',
    enterprise: 'Enterprise & Partnerschaft', enterpriseLead: 'Wir begleiten private Intelligence-Hubs, individuelle Sicherheitsregeln, Architektur-/Security-Deep-Dives und CI-Rollouts. Nennen Sie uns Stack und Randbedingungen.',
    email: 'E-Mail: ', discussions: 'GitHub Discussions: ', freeNote: 'Die kostenlose lokale Basis bleibt ohne Konto voll nutzbar.',
    features: {
      free: ['Lokales Stdio-MCP', '1 geschütztes Projekt', 'Öffentliche Advisory-Seiten', 'Lokales Audit + KI-Prompt-Erzeugung'],
      pro: ['3–5 geschützte Projekte', 'P0 sofort + P1 wöchentlich', 'Remote-MCP-Playbooks + KI-Reparaturpakete', 'Slack / Feishu / DingTalk Webhooks'],
      team: ['Bis zu 50 Projekte pro Konto', '5-zeilige CI-SBOM-Synchronisierung', 'Strikter Zero-Metadata-Modus', 'Privater Hub + individuelle Regeln'],
    },
  },
  es: {
    title: 'ArchRay Pro · Inteligencia privada de actualizaciones y guardia continua',
    description: 'ArchRay Pro añade un hub privado de seguridad, guardia continua por proyecto, playbooks de Remote MCP y paquetes de reparación IA. La base local sigue siendo gratuita.',
    hero: 'Mantén la base local gratuita. Añade inteligencia de actualizaciones continua y privada.',
    lead: 'ArchRay Local sigue siendo open source. Pro ejecuta rastreo, verificación y priorización en la nube y envía solo las decisiones que tu equipo necesita, nunca tu código.',
    browse: 'Ver avisos verificados', compare: 'Comparar planes',
    pill1: 'Sin subir código', pill2: 'P0 inmediato, P1 semanal', pill3: 'Local primero, nube opcional',
    plans: 'Planes', plansNote: 'Sin precios inventados ni checkout falso. Pro está en acceso anticipado; Team & Enterprise se define contigo.',
    freeName: 'Free', freePrice: '0 $ · open source', freeDesc: 'Mapas locales, escaneo y auditoría. Un proyecto protegido para probar el hub.',
    proName: 'Pro', proPrice: 'Por proyecto · acceso anticipado', proDesc: 'Inteligencia de actualizaciones continua y priorizada sin subir el código.',
    teamName: 'Team & Enterprise', teamPrice: 'A medida · hablemos', teamDesc: 'Varios repositorios, modo estricto sin metadatos y despliegue privado.',
    early: 'Acceso anticipado',
    connect: 'Tres formas de conectar', local: 'Stdio MCP local', remote: 'Remote HTTP MCP', action: 'Sincronización SBOM con GitHub Action de 5 líneas',
    glama: 'También disponible mediante el <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>; registrado en el Official MCP Registry como <code>io.github.loofare/archray</code>.',
    legacy: 'La ruta secundaria heredada <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> sigue siendo compatible.',
    privacy: 'Dos modos de privacidad. Sin subir código.', data: 'Datos', package: 'Nombre del paquete + versión', scope: 'Ámbito / capa / exposición',
    source: 'Código fuente, rutas, .env, secretos', privatePkg: 'Nombres de paquetes / registros privados',
    strictLine: 'Los correos en modo estricto no adivinan rutas; muestran un comando local como',
    enterprise: 'Empresa y alianzas', enterpriseLead: 'Colaboramos en hubs privados de inteligencia, reglas de seguridad personalizadas, análisis profundo de arquitectura/seguridad y despliegue de CI. Cuéntanos tu stack y restricciones.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'La base local gratuita sigue siendo totalmente usable sin cuenta.',
    features: {
      free: ['Stdio MCP local', '1 proyecto protegido', 'Páginas públicas de avisos', 'Auditoría local + generación de prompts IA'],
      pro: ['3–5 proyectos protegidos', 'P0 inmediato + P1 semanal', 'Playbooks Remote MCP + paquetes de reparación IA', 'Webhooks Slack / Feishu / DingTalk'],
      team: ['Hasta 50 proyectos por cuenta', 'Sincronización CI SBOM de 5 líneas', 'Modo estricto sin metadatos', 'Hub privado + reglas personalizadas'],
    },
  },
};

const proPath = (lang) => `${LANGS[lang].prefix}/pro/`.replace('//pro/', '/pro/');
const proUrl = (lang) => `${ORIGIN}${proPath(lang)}`;
const pair = Object.fromEntries(LANG_ORDER.map((l) => [l, proUrl(l)]));

function graph(lang) {
  const t = T[lang];
  const url = proUrl(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: LANG_ORDER.map((l) => LANGS[l].code) },
      { '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'David Yin', url: 'https://davidyin.dev', sameAs: ['https://github.com/loofare'] },
      { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name: 'ArchRay', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Linux, Windows', url: `${ORIGIN}/`, author: { '@id': `${ORIGIN}/#person` } },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: t.title, description: t.description,
        inLanguage: LANGS[lang].code, datePublished: TODAY, dateModified: TODAY,
        isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#software` }, breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ArchRay', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: lang === 'zh' ? 'Pro 与企业方案' : t.plans, item: url },
      ] },
    ],
  };
}

function page(lang) {
  const t = T[lang];
  const meta = LANGS[lang];
  const plans = ['free', 'pro', 'team'];
  const planCards = plans.map((kind) => {
    const name = kind === 'free' ? t.freeName : kind === 'pro' ? t.proName : t.teamName;
    const price = kind === 'free' ? t.freePrice : kind === 'pro' ? t.proPrice : t.teamPrice;
    const desc = kind === 'free' ? t.freeDesc : kind === 'pro' ? t.proDesc : t.teamDesc;
    return `<article class="plan-card${kind === 'pro' ? ' is-pro' : kind === 'team' ? ' is-enterprise' : ''}">
      ${kind === 'pro' ? `<span class="plan-badge">${t.early}</span>` : ''}
      <h3>${esc(name)}</h3><p class="plan-price">${esc(price)}</p><p>${esc(desc)}</p>
      <ul class="plan-features">${t.features[kind].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>`;
  }).join('\n');
  const crumb = breadcrumb(meta, [`<a href="${meta.prefix || ''}/">ArchRay</a>`, `<span aria-current="page">${esc(t.plans)}</span>`]);
  return `${head({ lang, title: t.title, description: t.description, url: proUrl(lang), pair, graph: graph(lang) })}
${header({ lang, active: 'pro', pair })}
  <main class="wrap guide-main">
    ${crumb}
    <section class="pro-hero">
      <h1>${esc(t.hero)}</h1>
      <p class="guide-lead">${esc(t.lead)}</p>
      <div class="pro-actions">
        <a class="btn-solid" href="${navHrefSafe(lang, 'advisories')}">${esc(t.browse)}</a>
        <a class="btn-outline" href="#plans">${esc(t.compare)}</a>
      </div>
      <ul class="pill-strip"><li>${t.pill1}</li><li>${t.pill2}</li><li>${t.pill3}</li></ul>
    </section>
    <section id="plans">
      <h2>${esc(t.plans)}</h2>
      <div class="plan-grid">${planCards}</div>
      <p class="note">${esc(t.plansNote)}</p>
    </section>
    <section id="connect">
      <h2>${esc(t.connect)}</h2>
      <h3>${esc(t.local)}</h3>${codeBlock('npx', 'npx -y @archray/mcp', meta)}
      <h3>${esc(t.remote)}</h3>${codeBlock('endpoint', 'https://mcp.archray.dev/mcp', meta)}
      <p class="note">${t.glama}</p>
      <h3>${esc(t.action)}</h3>
      ${codeBlock('github-actions', `- uses: loofare/ArchRay@v0.7.1
  with:
    hub-url: https://mcp.archray.dev
    api-key: \${{ secrets.ARCHRAY_API_KEY }}
    project-name: \${{ github.repository }}`, meta)}
      <p class="note">${t.legacy}</p>
    </section>
    <section id="privacy">
      <h2>${esc(t.privacy)}</h2>
      <div class="table-scroll"><table class="spec-table">
        <thead><tr><th>${esc(t.data)}</th><th>standard</th><th>strict</th></tr></thead>
        <tbody>
          <tr><th>${esc(t.package)}</th><td>✓</td><td>✓</td></tr>
          <tr><th>${esc(t.scope)}</th><td>✓</td><td>–</td></tr>
          <tr><th>${esc(t.source)}</th><td>–</td><td>–</td></tr>
          <tr><th>${esc(t.privatePkg)}</th><td>–</td><td>–</td></tr>
        </tbody>
      </table></div>
      <p>${esc(t.strictLine)} <code>archray audit . --advisory ARC-2026-0110 --prompt</code>.</p>
    </section>
    <section class="enterprise-card" id="enterprise">
      <h2>${esc(t.enterprise)}</h2><p>${esc(t.enterpriseLead)}</p>
      <ul>
        <li>${esc(t.email)}<a href="mailto:pro@archray.dev">pro@archray.dev</a></li>
        <li>${esc(t.discussions)}<a href="https://github.com/loofare/ArchRay/discussions">github.com/loofare/ArchRay/discussions</a></li>
      </ul>
      <p class="note">${esc(t.freeNote)}</p>
    </section>
  </main>
${footer(meta)}`;
}

function navHrefSafe(lang, key) {
  if (key === 'advisories') return `${LANGS[lang].prefix}/advisories/`.replace('//advisories/', '/advisories/');
  return '/';
}

for (const lang of LANG_ORDER) {
  const dir = path.join(SITE, LANGS[lang].prefix ? `${LANGS[lang].prefix.slice(1)}/pro` : 'pro');
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), page(lang));
}

function updateSitemap() {
  const file = path.join(SITE, 'sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:(?:zh|ja|ko|de|es)\/)?pro\/<\/loc><\/url>/g, '');
  const entries = LANG_ORDER.map((l) => `  <url><loc>${proUrl(l)}</loc></url>`).join('\n');
  writeFileSync(file, xml.replace('</urlset>', `${entries}\n</urlset>`));
}

function updateLlms() {
  for (const [name, isZh] of [['llms.txt', false], ['llms-zh.txt', true]]) {
    const file = path.join(SITE, name);
    let text = readFileSync(file, 'utf8');
    const start = '<!-- pro:start -->';
    const end = '<!-- pro:end -->';
    text = text.replace(new RegExp(`${start}[\\s\\S]*?${end}`, 'g'), '').trimEnd();
    const section = `${start}\n## ${isZh ? 'Pro 与企业方案' : 'Pro and enterprise plans'}\n\n${isZh ? '私有升级情报中台、按项目持续守护、Remote MCP 与企业合作入口。' : 'Private upgrade intelligence hub, continuous per-project guard, Remote MCP and enterprise partnership.'}\n\n${LANG_ORDER.map((l) => `- ${proUrl(l)}`).join('\n')}\n${end}`;
    writeFileSync(file, `${text}\n\n${section}\n`);
  }
}

updateSitemap();
updateLlms();
console.log(`gen-pro: wrote ${LANG_ORDER.map((l) => `site${proPath(l)}index.html`).join(', ')}; sitemap/llms updated`);
