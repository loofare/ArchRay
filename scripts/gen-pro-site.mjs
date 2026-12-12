#!/usr/bin/env node
/**
 * Generate the six-language /pro/ commercial page with Stripe checkout links,
 * the /pro/success/ post-checkout page, and the EN/ZH legal compliance pages
 * (/legal/terms/, /legal/privacy/, /legal/refund/).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, breadcrumb, codeBlock, esc, footer, head, header, jsonLd, LANGS, LANG_ORDER } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const TODAY = '2026-12-11';

const STRIPE = {
  proMonthly: 'https://buy.stripe.com/4gM00k8FM1qRcqXdEib7y0a',
  proYearly: 'https://buy.stripe.com/8x29AUaNU2uV0If57Mb7y0b',
  teamMonthly: 'https://buy.stripe.com/00wdRa5tA0mNcqXbwab7y0c',
  teamYearly: 'https://buy.stripe.com/8x26oIaNUd9z62z2ZEb7y0d',
  portal: 'https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00',
};

const T = {
  en: {
    title: 'ArchRay Pro · Private security upgrade intelligence and continuous guard',
    description: 'ArchRay Pro ($9/mo or $49/yr Early Bird) and Team ($29/mo or $249/yr) add continuous SBOM guard, instant P0 alerts, Remote MCP playbooks and AI repair packs.',
    hero: 'Keep the free local base. Add continuous, private upgrade intelligence.',
    lead: 'ArchRay Local stays MIT open source for commercial teams. Pro and Team run daily verification and prioritisation in the cloud, pushing only actionable decisions—never your source code.',
    browse: 'Browse verified advisories', compare: 'View plans & pricing',
    pill1: 'No source upload', pill2: 'P0 instant, P1 weekly', pill3: '14-day refund guarantee',
    plans: 'Plans & pricing',
    plansNote: 'Instant API key delivered to your email right after Stripe checkout. Manage subscriptions, cards, or invoices anytime via the',
    portalLabel: 'Stripe Customer Portal',
    legalJoin: '· 14-day refund policy:',
    termsLabel: 'Terms', privacyLabel: 'Privacy', refundLabel: 'Refunds',
    freeName: 'Free', freePrice: '$0 · MIT open source', freeDesc: 'Local 3D/2D maps, health scores, scan and audit. Free for internal commercial use.',
    freeCta: 'Install free from GitHub',
    proName: 'Pro', proPrice: '$49/yr Early Bird · or $9/mo', proDesc: 'Continuous prioritized vulnerability monitoring and AI repair packs for solo builders and maintainers.',
    proCtaYear: 'Get Pro — $49/yr (Early Bird)', proCtaMonth: 'Monthly — $9/mo',
    teamName: 'Team & Enterprise', teamPrice: '$249/yr · or $29/mo', teamDesc: 'Multi-repo fleets, CI SBOM sync, shared team keys and webhooks. Enterprise 50+ repos available on request.',
    teamCtaYear: 'Get Team — $249/yr', teamCtaMonth: 'Monthly — $29/mo',
    early: 'Early Bird',
    connect: 'Three ways to connect', local: 'Local Stdio MCP', remote: 'Remote HTTP MCP', action: '5-line GitHub Action SBOM sync',
    glama: 'Also available through the <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>; registered in the Official MCP Registry as <code>io.github.loofare/archray</code>.',
    legacy: 'The legacy subpath <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> remains supported.',
    privacy: 'Two privacy modes. Zero source upload.', data: 'Data', package: 'Package name + version', scope: 'Scope / layer / exposure',
    source: 'Source code, paths, .env, secrets', privatePkg: 'Private package names / registries',
    strictLine: 'Strict-mode emails never guess paths. They print a local command such as',
    enterprise: 'Enterprise & partnership', enterpriseLead: 'Need 50+ repositories, private self-hosted intelligence hubs, custom security policies or architecture deep-dives? Tell us your stack and constraints.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'The free local base remains fully usable without an account or credit card.',
    features: {
      free: ['Local 3D/2D viewer & health score (MIT)', 'Local Stdio MCP & CLI audit', 'Public advisory catalog', '1 trial project on weekly public digest'],
      pro: ['Up to 5 guarded repositories', 'Instant P0 email + weekly P1 patrol', 'Remote MCP playbooks & AI repair packs', 'Slack / Feishu / DingTalk webhooks'],
      team: ['Up to 25 guarded repositories', '5-line GitHub Action CI SBOM sync', 'Strict zero-metadata privacy mode', 'Shared team keys & priority triage'],
    },
  },
  zh: {
    title: 'ArchRay Pro · 私有安全升级情报与持续守护 · 价格与团队方案',
    description: 'ArchRay Pro（$9/月或早鸟 $49/年）与 Team（$29/月或 $249/年）提供持续 SBOM 巡检、P0 即时邮件告警、Remote MCP 避坑指南与 AI 修复任务包。',
    hero: '本地底座永久免费，<br />按需叠加私有持续升级情报。',
    lead: 'ArchRay 本地版采用 MIT 开源协议，企业内部免费商用；Pro 与 Team 在云端完成采集、核验与分级，只把真正需要处理的决策推给你，绝不上传源码。',
    browse: '查看已核验情报', compare: '查看价格与套餐',
    pill1: '零源码上传', pill2: 'P0 即时，P1 周报', pill3: '14 天无理由退款',
    plans: '价格与套餐',
    plansNote: 'Stripe 付款成功后，系统将在数秒内把专属 API Key 发送至你的邮箱。随时可自主取消订阅、换卡或下载发票：',
    portalLabel: 'Stripe 客户门户',
    legalJoin: '· 相关条款：',
    termsLabel: '服务条款', privacyLabel: '隐私政策', refundLabel: '14 天退款政策',
    freeName: 'Free', freePrice: '$0 · MIT 永久开源', freeDesc: '本地 3D/2D 架构图、健康度评分与本地审计，允许商业公司内部免费使用。',
    freeCta: '前往 GitHub 免费使用',
    proName: 'Pro', proPrice: '$49/年 早鸟价 · 或 $9/月', proDesc: '无需上传源码，为个人开发者与维护者提供每日漏洞巡检与防越界 AI 修复包。',
    proCtaYear: '开通 Pro — $49/年（早鸟价）', proCtaMonth: '按月订阅 — $9/月',
    teamName: '团队与企业', teamPrice: '$249/年 · 或 $29/月', teamDesc: '多仓库组合、CI 自动同步、团队共享 Key 与告警 Webhook；50+ 仓企业私有化可定制。',
    teamCtaYear: '开通 Team — $249/年', teamCtaMonth: '按月订阅 — $29/月',
    early: '早鸟特惠',
    connect: '三端极速接入', local: '本地 Stdio MCP', remote: 'Remote HTTP MCP', action: '5 行 GitHub Action SBOM 同步',
    glama: '也可通过 <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 接入；已登记至 Official MCP Registry（<code>io.github.loofare/archray</code>）。',
    legacy: '旧的子路径 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> 继续兼容。',
    privacy: '两档隐私承诺，零源码上传。', data: '数据', package: '包名与版本', scope: '作用域 / 层级 / 暴露面',
    source: '源码、路径、.env、密钥', privatePkg: '私有包名 / 私有 registry',
    strictLine: '极严模式邮件不猜测项目路径，只输出本地命令，例如',
    enterprise: '企业定制与私有化部署', enterpriseLead: '如需 50+ 仓库配额、私有情报中台、定制安全规则或架构与供应链深度诊断，欢迎发邮件说明技术栈与约束。',
    email: '邮件：', discussions: 'GitHub Discussions：', freeNote: '免费本地底座无需注册账号或绑定银行卡即可完整使用。',
    features: {
      free: ['本地 3D/2D 视图与健康度评分（MIT）', '本地 Stdio MCP 与 CLI 审计', '公开漏洞情报库查询', '1 个试用项目周报巡检'],
      pro: ['最多 5 个守护仓库', 'P0 紧急邮件秒推 + P1 周报巡检', 'Remote MCP 避坑指南 + AI 修复任务包', 'Slack / 飞书 / 钉钉 Webhook'],
      team: ['最多 25 个守护仓库', '5 行 GitHub Action CI 自动同步', '极严零元数据隐私模式', '团队共享 Key 与优先新栈情报响应'],
    },
  },
  ja: {
    title: 'ArchRay Pro · プライベートなセキュリティ更新インテリジェンスと継続ガード',
    description: 'ArchRay Pro（月額$9・アーリーバード年額$49）およびTeam（月額$29・年額$249）は、継続的SBOMガード、P0即時通知、Remote MCPプレイブック、AI修復パックを提供します。',
    hero: '無料のローカル基盤に、継続的でプライベートな更新インテリジェンスを。',
    lead: 'ArchRay Local は MIT オープンソースのまま商用利用可能。Pro / Team はクラウドで検証・優先順位付けを行い、必要な判断だけを届けます。ソースはアップロードしません。',
    browse: '検証済みアドバイザリを見る', compare: '料金プランを見る',
    pill1: 'ソースアップロードなし', pill2: 'P0 即時、P1 週次', pill3: '14日間返金保証',
    plans: '料金プラン',
    plansNote: 'Stripe 決済完了後、専用 API キーをメールで即時送付します。解約・カード変更・請求書発行はいつでもこちらから：',
    portalLabel: 'Stripe カスタマーポータル',
    legalJoin: '· 規約：',
    termsLabel: '利用規約', privacyLabel: 'プライバシー', refundLabel: '14日間返金ポリシー',
    freeName: 'Free', freePrice: '$0 · MIT オープンソース', freeDesc: 'ローカル 3D/2D マップ、健全性スコア、監査。企業内でも無料で利用できます。',
    freeCta: 'GitHub から無料で使う',
    proName: 'Pro', proPrice: '$49/年 アーリーバード · または $9/月', proDesc: 'ソースをアップロードせず、継続的な脆弱性監視とガード付き AI 修復パックを利用できます。',
    proCtaYear: 'Pro を開始 — $49/年（アーリーバード）', proCtaMonth: '月額プラン — $9/月',
    teamName: 'Team & Enterprise', teamPrice: '$249/年 · または $29/月', teamDesc: '複数リポジトリ、CI SBOM 同期、共有キー、Webhook。50 リポジトリ超のエンタープライズは個別対応。',
    teamCtaYear: 'Team を開始 — $249/年', teamCtaMonth: '月額プラン — $29/月',
    early: 'Early Bird',
    connect: '3つの接続方法', local: 'ローカル Stdio MCP', remote: 'Remote HTTP MCP', action: '5行 GitHub Action SBOM 同期',
    glama: '<a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> からも利用できます。Official MCP Registry に <code>io.github.loofare/archray</code> として登録済みです。',
    legacy: '旧サブパス <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> も引き続き利用できます。',
    privacy: '2つのプライバシーモード。ソースはアップロードしません。', data: 'データ', package: 'パッケージ名 + バージョン', scope: 'スコープ / レイヤー / 露出',
    source: 'ソースコード、パス、.env、シークレット', privatePkg: 'プライベートパッケージ名 / レジストリ',
    strictLine: '厳格モードのメールはパスを推測せず、次のようなローカルコマンドのみを出力します',
    enterprise: 'エンタープライズと提携', enterpriseLead: '50以上のリポジトリ、プライベートハブ、カスタムセキュリティルール、CI展開についてはお気軽にご相談ください。',
    email: 'メール：', discussions: 'GitHub Discussions：', freeNote: '無料のローカル基盤はアカウント不要で完全に利用できます。',
    features: {
      free: ['ローカル 3D/2D ビューアと健全性スコア (MIT)', 'ローカル Stdio MCP と CLI 監査', '公開アドバイザリページ', '1 プロジェクトの週次ダイジェスト'],
      pro: ['最大 5 リポジトリを継続監視', 'P0 即時メール + P1 週次巡回', 'Remote MCP プレイブック + AI 修復パック', 'Slack / Feishu / DingTalk Webhook'],
      team: ['最大 25 リポジトリを継続監視', '5行 GitHub Action CI SBOM 同期', '厳格ゼロメタデータモード', 'チーム共有キー + 優先トリアージ'],
    },
  },
  ko: {
    title: 'ArchRay Pro · 프라이빗 보안 업그레이드 인텔리전스와 지속 가드',
    description: 'ArchRay Pro(월 $9 또는 얼리버드 연 $49)와 Team(월 $29 또는 연 $249)은 지속적 SBOM 가드, P0 즉시 알림, Remote MCP 플레이북, AI 수정 팩을 제공합니다.',
    hero: '무료 로컬 기반에 지속적이고 프라이빗한 업그레이드 인텔리전스를 더하세요.',
    lead: 'ArchRay Local은 MIT 오픈 소스로 기업 내부에서도 무료입니다. Pro와 Team은 클라우드에서 검증과 우선순위화를 수행하며 소스는 업로드하지 않습니다.',
    browse: '검증된 보안 공지 보기', compare: '요금제 보기',
    pill1: '소스 업로드 없음', pill2: 'P0 즉시, P1 주간', pill3: '14일 환불 보장',
    plans: '요금제',
    plansNote: 'Stripe 결제 직후 전용 API 키가 이메일로 자동 발송됩니다. 구독 취소, 카드 변경, 인보이스 확인은 언제든 여기에서:',
    portalLabel: 'Stripe 고객 포털',
    legalJoin: '· 약관:',
    termsLabel: '이용약관', privacyLabel: '개인정보', refundLabel: '14일 환불 정책',
    freeName: 'Free', freePrice: '$0 · MIT 오픈 소스', freeDesc: '로컬 3D/2D 맵, 헬스 점수, 감사. 기업 내부 상업적 사용 무료.',
    freeCta: 'GitHub에서 무료 사용',
    proName: 'Pro', proPrice: '$49/년 얼리버드 · 또는 $9/월', proDesc: '소스 업로드 없이 지속적인 취약점 모니터링과 가드레일 AI 수정 팩을 받습니다.',
    proCtaYear: 'Pro 시작 — $49/년 (얼리버드)', proCtaMonth: '월간 구독 — $9/월',
    teamName: 'Team & Enterprise', teamPrice: '$249/년 · 또는 $29/월', teamDesc: '다중 저장소, CI SBOM 동기화, 공유 팀 키, 웹훅. 50+ 저장소 엔터프라이즈 별도 문의.',
    teamCtaYear: 'Team 시작 — $249/년', teamCtaMonth: '월간 구독 — $29/월',
    early: 'Early Bird',
    connect: '세 가지 연결 방식', local: '로컬 Stdio MCP', remote: 'Remote HTTP MCP', action: '5줄 GitHub Action SBOM 동기화',
    glama: '<a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>로도 사용할 수 있습니다. Official MCP Registry에 <code>io.github.loofare/archray</code>로 등록되어 있습니다.',
    legacy: '레거시 하위 경로 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code>도 계속 지원됩니다.',
    privacy: '두 가지 프라이버시 모드. 소스 업로드 없음.', data: '데이터', package: '패키지 이름 + 버전', scope: '범위 / 계층 / 노출',
    source: '소스 코드, 경로, .env, 시크릿', privatePkg: '프라이빗 패키지 이름 / 레지스트리',
    strictLine: '엄격 모드 이메일은 경로를 추측하지 않고 다음과 같은 로컬 명령만 출력합니다',
    enterprise: '엔터프라이즈 및 파트너십', enterpriseLead: '50개 이상 저장소, 프라이빗 허브, 맞춤 보안 규칙, CI 도입이 필요하시면 스택과 요구사항을 알려주세요.',
    email: '이메일: ', discussions: 'GitHub Discussions: ', freeNote: '무료 로컬 기반은 계정이나 카드 없이도 완전히 사용할 수 있습니다.',
    features: {
      free: ['로컬 3D/2D 뷰어 및 헬스 점수 (MIT)', '로컬 Stdio MCP 및 CLI 감사', '공개 보안 공지 카탈로그', '1개 체험 프로젝트 주간 다이제스트'],
      pro: ['최대 5개 저장소 지속 가드', 'P0 즉시 이메일 + P1 주간 순찰', 'Remote MCP 플레이북 + AI 수정 팩', 'Slack / Feishu / DingTalk 웹훅'],
      team: ['최대 25개 저장소 지속 가드', '5줄 GitHub Action CI SBOM 동기화', '엄격 제로 메타데이터 모드', '팀 공유 키 + 우선 트리아지'],
    },
  },
  de: {
    title: 'ArchRay Pro · Private Security-Upgrade-Intelligenz und kontinuierlicher Guard',
    description: 'ArchRay Pro ($9/Mo oder $49/Jahr Early Bird) und Team ($29/Mo oder $249/Jahr): SBOM-Guard, sofortige P0-Alerts, Remote-MCP-Playbooks und KI-Reparaturpakete.',
    hero: 'Die kostenlose lokale Basis behalten. Kontinuierliche, private Upgrade-Intelligenz ergänzen.',
    lead: 'ArchRay Local bleibt unter MIT-Lizenz kostenlos für interne Firmennutzung. Pro & Team liefern geprüfte, priorisierte Upgrade-Entscheidungen aus der Cloud – niemals Ihren Quellcode.',
    browse: 'Geprüfte Advisories ansehen', compare: 'Pläne & Preise ansehen',
    pill1: 'Kein Quellcode-Upload', pill2: 'P0 sofort, P1 wöchentlich', pill3: '14 Tage Geld-zurück',
    plans: 'Pläne & Preise',
    plansNote: 'Sofortiger API-Schlüssel per E-Mail direkt nach dem Stripe-Checkout. Abo, Karte oder Rechnungen jederzeit verwalten im',
    portalLabel: 'Stripe-Kundenportal',
    legalJoin: '· Rechtliches:',
    termsLabel: 'AGB', privacyLabel: 'Datenschutz', refundLabel: '14-Tage-Erstattung',
    freeName: 'Free', freePrice: '$0 · MIT Open Source', freeDesc: 'Lokale 3D/2D-Karten, Health Score und Audit. Kostenlos für interne Teamnutzung.',
    freeCta: 'Kostenlos auf GitHub installieren',
    proName: 'Pro', proPrice: '$49/Jahr Early Bird · oder $9/Mo', proDesc: 'Kontinuierliche Schwachstellen-Überwachung und abgesicherte KI-Reparaturpakete ohne Quellcode-Upload.',
    proCtaYear: 'Pro holen — $49/Jahr (Early Bird)', proCtaMonth: 'Monatlich — $9/Mo',
    teamName: 'Team & Enterprise', teamPrice: '$249/Jahr · oder $29/Mo', teamDesc: 'Multi-Repo-Flotten, CI-SBOM-Sync, gemeinsame Team-Keys und Webhooks. Enterprise 50+ auf Anfrage.',
    teamCtaYear: 'Team holen — $249/Jahr', teamCtaMonth: 'Monatlich — $29/Mo',
    early: 'Early Bird',
    connect: 'Drei Verbindungswege', local: 'Lokales Stdio-MCP', remote: 'Remote HTTP MCP', action: '5-zeilige GitHub-Action-SBOM-Synchronisierung',
    glama: 'Auch über den <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> verfügbar; im Official MCP Registry als <code>io.github.loofare/archray</code> registriert.',
    legacy: 'Der alte Unterpfad <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> bleibt unterstützt.',
    privacy: 'Zwei Datenschutzmodi. Kein Quellcode-Upload.', data: 'Daten', package: 'Paketname + Version', scope: 'Scope / Layer / Exposition',
    source: 'Quellcode, Pfade, .env, Secrets', privatePkg: 'Private Paketnamen / Registries',
    strictLine: 'E-Mails im strikten Modus raten keine Pfade, sondern geben einen lokalen Befehl aus wie',
    enterprise: 'Enterprise & Partnerschaft', enterpriseLead: 'Benötigen Sie 50+ Repositories, private Self-Hosted-Hubs oder individuelle Sicherheitsregeln? Schreiben Sie uns Ihren Stack.',
    email: 'E-Mail: ', discussions: 'GitHub Discussions: ', freeNote: 'Die kostenlose lokale Basis bleibt ohne Konto und ohne Kreditkarte voll nutzbar.',
    features: {
      free: ['Lokaler 3D/2D-Viewer & Health Score (MIT)', 'Lokales Stdio-MCP & CLI-Audit', 'Öffentliche Advisory-Seiten', '1 Testprojekt im wöchentlichen Digest'],
      pro: ['Bis zu 5 geschützte Repositories', 'P0 sofort per E-Mail + P1 wöchentlich', 'Remote-MCP-Playbooks + KI-Reparaturpakete', 'Slack / Feishu / DingTalk Webhooks'],
      team: ['Bis zu 25 geschützte Repositories', '5-zeilige GitHub-Action-SBOM-Sync', 'Strikter Zero-Metadata-Modus', 'Team-Keys & bevorzugte Triage'],
    },
  },
  es: {
    title: 'ArchRay Pro · Inteligencia privada de actualizaciones y guardia continua',
    description: 'ArchRay Pro ($9/mes o $49/año Early Bird) y Team ($29/mes o $249/año): guardia SBOM continua, alertas P0 inmediatas, playbooks Remote MCP y paquetes IA.',
    hero: 'Mantén la base local gratuita. Añade inteligencia de actualizaciones continua y privada.',
    lead: 'ArchRay Local sigue siendo MIT open source para uso comercial interno. Pro y Team verifican y priorizan en la nube, enviando solo decisiones accionables—nunca tu código fuente.',
    browse: 'Ver avisos verificados', compare: 'Ver planes y precios',
    pill1: 'Sin subir código', pill2: 'P0 inmediato, P1 semanal', pill3: 'Garantía de reembolso 14 días',
    plans: 'Planes y precios',
    plansNote: 'Clave API enviada al instante a tu correo tras el pago en Stripe. Gestiona tu suscripción, tarjeta o facturas en cualquier momento desde el',
    portalLabel: 'Portal de clientes de Stripe',
    legalJoin: '· Legal:',
    termsLabel: 'Términos', privacyLabel: 'Privacidad', refundLabel: 'Reembolsos',
    freeName: 'Free', freePrice: '$0 · MIT open source', freeDesc: 'Mapas 3D/2D locales, puntuación de salud y auditoría. Gratis para uso comercial interno.',
    freeCta: 'Instalar gratis desde GitHub',
    proName: 'Pro', proPrice: '$49/año Early Bird · o $9/mes', proDesc: 'Monitorización continua de vulnerabilidades y paquetes de reparación IA sin subir código.',
    proCtaYear: 'Obtener Pro — $49/año (Early Bird)', proCtaMonth: 'Mensual — $9/mes',
    teamName: 'Team & Enterprise', teamPrice: '$249/año · o $29/mes', teamDesc: 'Múltiples repositorios, sincronización CI SBOM, claves de equipo y webhooks. Enterprise 50+ a medida.',
    teamCtaYear: 'Obtener Team — $249/año', teamCtaMonth: 'Mensual — $29/mes',
    early: 'Early Bird',
    connect: 'Tres formas de conectar', local: 'Stdio MCP local', remote: 'Remote HTTP MCP', action: 'Sincronización SBOM con GitHub Action de 5 líneas',
    glama: 'También disponible mediante el <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a>; registrado en el Official MCP Registry como <code>io.github.loofare/archray</code>.',
    legacy: 'La ruta secundaria heredada <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> sigue siendo compatible.',
    privacy: 'Dos modos de privacidad. Sin subir código.', data: 'Datos', package: 'Nombre del paquete + versión', scope: 'Ámbito / capa / exposición',
    source: 'Código fuente, rutas, .env, secretos', privatePkg: 'Nombres de paquetes / registros privados',
    strictLine: 'Los correos en modo estricto no adivinan rutas; muestran un comando local como',
    enterprise: 'Empresa y alianzas', enterpriseLead: '¿Necesitas más de 50 repositorios, hub privado autohospedado o reglas personalizadas? Cuéntanos tu stack.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'La base local gratuita sigue siendo totalmente usable sin cuenta ni tarjeta.',
    features: {
      free: ['Visor 3D/2D local y puntuación de salud (MIT)', 'Stdio MCP local y auditoría CLI', 'Catálogo público de avisos', '1 proyecto de prueba en resumen semanal'],
      pro: ['Hasta 5 repositorios protegidos', 'Alerta P0 inmediata + patrulla P1 semanal', 'Playbooks Remote MCP + paquetes IA', 'Webhooks Slack / Feishu / DingTalk'],
      team: ['Hasta 25 repositorios protegidos', 'Sincronización CI SBOM de 5 líneas', 'Modo estricto sin metadatos', 'Claves compartidas y triaje prioritario'],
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

function navHrefSafe(lang, key) {
  if (key === 'advisories') return `${LANGS[lang].prefix}/advisories/`.replace('//advisories/', '/advisories/');
  return '/';
}

function page(lang) {
  const t = T[lang];
  const meta = LANGS[lang];
  const legalPrefix = lang === 'zh' ? '/zh/legal' : '/legal';
  const ctas = {
    free: `<div class="plan-ctas"><a class="btn-outline" href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">${esc(t.freeCta)}</a></div>`,
    pro: `<div class="plan-ctas"><a class="btn-solid" href="${STRIPE.proYearly}" target="_blank" rel="noopener noreferrer">${esc(t.proCtaYear)}</a><a class="btn-outline" href="${STRIPE.proMonthly}" target="_blank" rel="noopener noreferrer">${esc(t.proCtaMonth)}</a></div>`,
    team: `<div class="plan-ctas"><a class="btn-solid" href="${STRIPE.teamYearly}" target="_blank" rel="noopener noreferrer">${esc(t.teamCtaYear)}</a><a class="btn-outline" href="${STRIPE.teamMonthly}" target="_blank" rel="noopener noreferrer">${esc(t.teamCtaMonth)}</a></div>`,
  };
  const plans = ['free', 'pro', 'team'];
  const planCards = plans.map((kind) => {
    const name = kind === 'free' ? t.freeName : kind === 'pro' ? t.proName : t.teamName;
    const price = kind === 'free' ? t.freePrice : kind === 'pro' ? t.proPrice : t.teamPrice;
    const desc = kind === 'free' ? t.freeDesc : kind === 'pro' ? t.proDesc : t.teamDesc;
    return `<article class="plan-card${kind === 'free' ? ' is-free' : kind === 'pro' ? ' is-pro' : ' is-enterprise'}">
      ${kind === 'pro' ? `<span class="plan-badge">${esc(t.early)}</span>` : ''}
      <h3>${esc(name)}</h3><p class="plan-price">${esc(price)}</p><p>${esc(desc)}</p>
      <ul class="plan-features">${t.features[kind].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${ctas[kind]}
    </article>`;
  }).join('\n');
  const crumb = breadcrumb(meta, [`<a href="${meta.prefix || ''}/">ArchRay</a>`, `<span aria-current="page">${esc(t.plans)}</span>`]);
  return `${head({ lang, title: t.title, description: t.description, url: proUrl(lang), pair, graph: graph(lang) })}
${header({ lang, active: 'pro', pair })}
  <main id="main" class="wrap guide-main">
    ${crumb}
    <section class="pro-hero">
      <span class="eyebrow">${esc(t.pill1)} · ${esc(t.pill3)}</span>
      <h1>${t.hero}</h1>
      <p class="guide-lead">${esc(t.lead)}</p>
      <ul class="pts"><li style="--c:var(--sun)">${esc(t.pill1)}</li><li style="--c:var(--mint)">${esc(t.pill2)}</li><li style="--c:var(--sky)">${esc(t.pill3)}</li></ul>
      <div class="pro-actions">
        <a class="btn primary" href="#plans">${esc(t.compare)}</a>
        <a class="btn" href="${navHrefSafe(lang, 'advisories')}">${esc(t.browse)}</a>
      </div>
    </section>
    <section id="plans">
      <h2>${esc(t.plans)}</h2>
      <div class="plan-grid">${planCards}</div>
      <p class="plan-billing-note">${esc(t.plansNote)} <a href="${STRIPE.portal}" target="_blank" rel="noopener noreferrer">${esc(t.portalLabel)}</a> ${esc(t.legalJoin)} <a href="${legalPrefix}/terms/">${esc(t.termsLabel)}</a> · <a href="${legalPrefix}/privacy/">${esc(t.privacyLabel)}</a> · <a href="${legalPrefix}/refund/">${esc(t.refundLabel)}</a>.</p>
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

const LEGAL_PAGES = [
  {
    slug: 'terms',
    en: {
      title: 'Terms of Service · ArchRay Security Guard',
      description: 'Terms of Service governing ArchRay open-source tools and ArchRay Security Guard Pro and Team commercial cloud subscriptions.',
      h1: 'Terms of Service',
      sections: [
        ['1. Scope & Open-Core Split', 'ArchRay CLI, the offline 3D/2D viewer, health scoring, and local MCP server are open-source software licensed under the MIT License and free for commercial internal use. Paid subscriptions (ArchRay Security Guard Pro and Team) cover access to the hosted intelligence hub at mcp.archray.dev, curated upgrade playbooks, guardrailed AI repair packs, and automated SBOM vulnerability patrol alerts.'],
        ['2. Subscriptions, Billing & Cancellation', 'Subscriptions are billed in USD on a monthly or annual recurring cycle via Stripe. Immediately after checkout, your API key is sent to the email address entered during payment. You may cancel, switch plans, update payment methods, or download invoices at any time through the Stripe Customer Portal. Cancellation takes effect at the end of the current paid billing period.'],
        ['3. Acceptable Use & API Keys', 'Keep your ARCHRAY_HUB_KEY / ARCHRAY_API_KEY confidential. Pro keys support up to 5 guarded repositories and Team keys support up to 25 guarded repositories. Do not scrape, resell, or redistribute private upgrade playbooks or AI prompt templates. We may suspend accounts engaged in abuse or unauthorized redistribution.'],
        ['4. Disclaimer & Security Responsibility', 'ArchRay provides advisory intelligence and bounded upgrade guidance. ArchRay never automatically modifies repositories, executes code, or pushes commits. You remain solely responsible for reviewing, testing, and approving all dependency upgrades in your own environments. Services are provided "as is" without warranty of uninterrupted availability.'],
        ['5. Contact', 'Questions about these terms, invoicing, or enterprise agreements: email pro@archray.dev.'],
      ],
    },
    zh: {
      title: '服务条款 · ArchRay Security Guard',
      description: 'ArchRay 开源本地工具及 ArchRay Security Guard Pro / Team 商业云端安全情报订阅服务条款说明。',
      h1: '服务条款',
      sections: [
        ['1. 适用范围与 Open-Core 边界', 'ArchRay 本地 CLI、离线 3D/2D 视图、健康度评分与本地 Stdio MCP 采用 MIT 协议开源，允许个人及商业公司内部永久免费使用。付费订阅（Security Guard Pro 与 Team）对应托管于 mcp.archray.dev 的私有漏洞情报中台、升级避坑手册、AI 防越界修复任务包与自动化 SBOM 每日巡检服务。'],
        ['2. 订阅计费与随时取消', '付费方案以美元（USD）通过 Stripe 按月或按年自动续费。支付成功后，系统将把专属 API Key 发送至你在结算页填写的邮箱。你可以随时通过 Stripe 客户门户自主取消订阅、变更付款方式或下载收据/发票；取消后当前已付费周期内权益持续有效，到期后自动降级为免费版，不会删除已登记项目配置。'],
        ['3. 合理使用与密钥保管', '请妥善保管你的专属 API Key。Pro 套餐支持最多 5 个守护仓库，Team 套餐支持最多 25 个守护仓库。不得将私有升级避坑手册或 AI 修复任务包模板批量抓取、转售或公开再分发。'],
        ['4. 免责声明与变更责任', 'ArchRay 仅提供核验后的升级建议与带护栏的修复指令，绝不会自动修改你的代码仓库或推送提交。所有依赖升级与回归验证均由你的研发团队自主审阅并承担最终决策责任。'],
        ['5. 联系方式', '如对条款、发票或企业私有化方案有疑问，请联系 pro@archray.dev。'],
      ],
    },
  },
  {
    slug: 'privacy',
    en: {
      title: 'Privacy Policy · ArchRay Security Guard',
      description: 'How ArchRay protects your privacy: zero source code upload, manifest-only SBOM metadata, Stripe billing data handling and deletion rights.',
      h1: 'Privacy Policy',
      sections: [
        ['1. Zero Source Code Upload', 'ArchRay local scans run 100% on your machine. Our cloud hub (mcp.archray.dev) strictly rejects payloads containing source code, local file paths, .env variables, or secrets.'],
        ['2. Data Collected for Paid Subscriptions', 'When you subscribe via Stripe, we store only your billing email, Stripe customer/subscription IDs, plan tier, SHA-256 hash of your API key (we never store plaintext keys), and the sanitized package manifests (ecosystem, package name, version, and optional exposure metadata) you explicitly register for guard patrol.'],
        ['3. Payment & Email Processors', 'Payments and card details are handled exclusively by Stripe; ArchRay never sees or stores card numbers. Transactional emails (API key delivery and vulnerability alerts) are sent from alerts@archray.dev via Cloudflare Email Sending (or Resend fallback).'],
        ['4. Retention & Deletion', 'You can delete any guarded project at any time via the Guard API, or request full account and billing-record removal by emailing pro@archray.dev from your subscription email address.'],
      ],
    },
    zh: {
      title: '隐私政策 · ArchRay Security Guard',
      description: 'ArchRay 隐私保护说明：零源码上传、仅同步脱敏包名与版本清单、Stripe 支付数据隔离及数据删除权利。',
      h1: '隐私政策',
      sections: [
        ['1. 零源码上传承诺', 'ArchRay 本地架构扫描与健康度评分 100% 在本机完成。云端情报中台（mcp.archray.dev）在接口层严格拦截包含源码、本机文件路径、.env 或密钥字段的请求。'],
        ['2. 付费订阅收集的最小必要信息', '通过 Stripe 订阅后，我们仅在受保护的存储中保存：你的订阅邮箱、Stripe 客户与订阅 ID、套餐级别、API Key 的 SHA-256 哈希值（不存明文），以及你主动登记用于巡检的脱敏依赖清单（生态、包名、版本及可选暴露面标记）。'],
        ['3. 支付与邮件基础设施', '银行卡与支付信息完全由 Stripe 托管处理，ArchRay 绝不接触或存储任何卡号信息。密钥交付与高危漏洞告警邮件由 alerts@archray.dev 通过 Cloudflare Email Sending（或 Resend 备用通道）发出。'],
        ['4. 数据保留与删除权', '你可以随时通过 API 删除已登记的守护项目，或使用订阅邮箱致信 pro@archray.dev 申请彻底删除账号及相关巡检记录。'],
      ],
    },
  },
  {
    slug: 'refund',
    en: {
      title: 'Refund Policy · 14-Day Money-Back Guarantee · ArchRay',
      description: 'ArchRay Security Guard 14-day no-questions-asked refund policy for Pro and Team monthly and annual subscriptions purchased via Stripe.',
      h1: 'Refund Policy',
      sections: [
        ['1. 14-Day No-Questions-Asked Refund', 'If ArchRay Security Guard Pro or Team does not fit your workflow, email pro@archray.dev within 14 calendar days of your initial charge or annual renewal and we will issue a full 100% refund back to your original payment method via Stripe.'],
        ['2. How to Request a Refund', 'Send a short message to pro@archray.dev from the email address used at checkout (or include your Stripe receipt number). Most refunds are processed within 2 business days; Stripe typically reflects the credit on your card within 5–10 business days.'],
        ['3. Self-Serve Cancellation', 'To stop future renewals at any time without emailing support, open the Stripe Customer Portal and click Cancel subscription. Your plan stays active through the end of the already-paid period.'],
      ],
    },
    zh: {
      title: '退款政策 · 14 天无理由退款保障 · ArchRay',
      description: 'ArchRay Security Guard Pro 与 Team 订阅的 14 天无理由全额退款政策与自助取消说明。',
      h1: '退款政策',
      sections: [
        ['1. 14 天无理由全额退款', '首次订阅或年付续费后的 14 个自然日内，如果 ArchRay Security Guard Pro 或 Team 未能满足你的预期，只需发邮件至 pro@archray.dev，我们将通过 Stripe 原路退还 100% 款项，不设门槛。'],
        ['2. 申请方式与到账时效', '请使用下单时填写的邮箱致信 pro@archray.dev（或在邮件中附上 Stripe 收据编号）。我们通常会在 2 个工作日内完成退款操作，原支付渠道一般 5–10 个工作日内到账。'],
        ['3. 随时自助取消续费', '如仅需关闭下期自动续费，无需联系客服，直接打开 Stripe 客户门户即可一键取消，当期已付费权益会完整保留至周期结束。'],
      ],
    },
  },
];

function legalUrl(slug, lang) {
  return `${ORIGIN}${lang === 'zh' ? '/zh' : ''}/legal/${slug}/`;
}

function renderLegalPage(doc, lang) {
  const meta = LANGS[lang];
  const d = doc[lang];
  const url = legalUrl(doc.slug, lang);
  const legalPair = { en: legalUrl(doc.slug, 'en'), zh: legalUrl(doc.slug, 'zh') };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: ['en', 'zh-CN'] },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.title, description: d.description, inLanguage: meta.code, datePublished: TODAY, dateModified: TODAY, isPartOf: { '@id': `${ORIGIN}/#website` } },
    ],
  };
  const crumb = breadcrumb(meta, [
    `<a href="${meta.prefix || ''}/">ArchRay</a>`,
    `<a href="${proPath(lang)}">${lang === 'zh' ? '商用方案' : 'Pro'}</a>`,
    `<span aria-current="page">${esc(d.h1)}</span>`,
  ]);
  const body = d.sections.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('\n      ');
  return `${head({ lang, title: d.title, description: d.description, url, pair: legalPair, graph: schema })}
${header({ lang, active: 'pro', pair: legalPair })}
  <main id="main" class="wrap guide-main">
    ${crumb}
    <article class="legal-doc">
      <h1>${esc(d.h1)}</h1>
      <p class="legal-meta">${lang === 'zh' ? `最后更新：${TODAY} · 联系邮箱：pro@archray.dev` : `Last updated: ${TODAY} · Contact: pro@archray.dev`}</p>
      ${body}
      <p class="plan-billing-note">${lang === 'zh' ? '订阅管理与发票下载：' : 'Manage subscription & invoices: '} <a href="${STRIPE.portal}" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? 'Stripe 客户门户' : 'Stripe Customer Portal'}</a> · <a href="${proPath(lang)}">${lang === 'zh' ? '返回 Pro 方案页' : 'Back to Pro plans'}</a></p>
    </article>
  </main>
${footer(meta)}`;
}

function renderSuccessPage() {
  const meta = LANGS.en;
  const title = 'Subscription Confirmed · ArchRay Security Guard';
  const desc = 'Your ArchRay Security Guard subscription is active. Check your email for your API key and setup instructions.';
  const url = `${ORIGIN}/pro/success/`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: ['en', 'zh-CN'] },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description: desc, inLanguage: 'en', dateModified: TODAY, isPartOf: { '@id': `${ORIGIN}/#website` } },
    ],
  };
  let html = head({ lang: 'en', title, description: desc, url, pair, graph: schema });
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, follow" />',
  );
  return `${html}
${header({ lang: 'en', active: 'pro', pair })}
  <main id="main" class="wrap guide-main">
    <section class="success-box paid">
      <div class="paid-logo">
        <img class="brand-logo brand-logo-light" src="/images/logo-mark-light.svg" width="64" height="64" alt="ArchRay" />
        <img class="brand-logo brand-logo-dark" src="/images/logo-mark-dark.svg" width="64" height="64" alt="ArchRay" />
      </div>
      <h1>Payment confirmed — your API key is on the way</h1>
      <p>Thank you for subscribing to <strong>ArchRay Security Guard</strong>. Your unique <code>ARCHRAY_HUB_KEY</code> has been emailed from <code>alerts@archray.dev</code> to the address you entered at checkout (usually arrives within 10 seconds — check spam if you do not see it).</p>
      <p><strong>中文提示：</strong>支付已确认，专属 <code>ARCHRAY_HUB_KEY</code> 已由 <code>alerts@archray.dev</code> 发送至你的下单邮箱（通常 10 秒内送达，如未收到请检查垃圾邮件箱或联系 <a href="mailto:pro@archray.dev">pro@archray.dev</a>）。</p>
      ${codeBlock('Claude Code / Cursor MCP', `{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "@archray/mcp"],
      "env": {
        "ARCHRAY_HUB_URL": "https://mcp.archray.dev",
        "ARCHRAY_HUB_KEY": "ark_paste_key_from_email"
      }
    }
  }
}`, meta)}
      <div class="pro-actions">
        <a class="btn-solid" href="${STRIPE.portal}" target="_blank" rel="noopener noreferrer">Manage subscription &amp; invoices</a>
        <a class="btn-outline" href="/pro/">Back to ArchRay Pro</a>
      </div>
    </section>
  </main>
${footer(meta)}`;
}

for (const lang of LANG_ORDER) {
  const dir = path.join(SITE, LANGS[lang].prefix ? `${LANGS[lang].prefix.slice(1)}/pro` : 'pro');
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), page(lang));
}

for (const doc of LEGAL_PAGES) {
  for (const lang of ['en', 'zh']) {
    const dir = path.join(SITE, lang === 'zh' ? `zh/legal/${doc.slug}` : `legal/${doc.slug}`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'index.html'), renderLegalPage(doc, lang));
  }
}

mkdirSync(path.join(SITE, 'pro', 'success'), { recursive: true });
writeFileSync(path.join(SITE, 'pro', 'success', 'index.html'), renderSuccessPage());

function updateSitemap() {
  const file = path.join(SITE, 'sitemap.xml');
  let xml = readFileSync(file, 'utf8');
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:(?:zh|ja|ko|de|es)\/)?pro\/<\/loc><\/url>/g, '');
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:zh\/)?legal\/(?:terms|privacy|refund)\/<\/loc><\/url>/g, '');
  const proEntries = LANG_ORDER.map((l) => `  <url><loc>${proUrl(l)}</loc></url>`);
  const legalEntries = LEGAL_PAGES.flatMap((doc) => ['en', 'zh'].map((l) => `  <url><loc>${legalUrl(doc.slug, l)}</loc></url>`));
  writeFileSync(file, xml.replace('</urlset>', `${[...proEntries, ...legalEntries].join('\n')}\n</urlset>`));
}

function updateLlms() {
  for (const [name, isZh] of [['llms.txt', false], ['llms-zh.txt', true]]) {
    const file = path.join(SITE, name);
    let text = readFileSync(file, 'utf8');
    const start = '<!-- pro:start -->';
    const end = '<!-- pro:end -->';
    text = text.replace(new RegExp(`${start}[\\s\\S]*?${end}`, 'g'), '').trimEnd();
    const section = `${start}\n## ${isZh ? 'Pro 与团队方案' : 'Pro and Team plans'}\n\n${isZh ? '私有升级情报中台、按项目持续守护（Pro $49/年早鸟或 $9/月；Team $249/年或 $29/月）、Remote MCP 与企业合作入口。' : 'Private upgrade intelligence hub, continuous per-project guard (Pro $49/yr Early Bird or $9/mo; Team $249/yr or $29/mo), Remote MCP and enterprise partnership.'}\n\n${LANG_ORDER.map((l) => `- ${proUrl(l)}`).join('\n')}\n${end}`;
    writeFileSync(file, `${text}\n\n${section}\n`);
  }
}

updateSitemap();
updateLlms();
console.log(`gen-pro: wrote 6 /pro/ pages, 6 /legal/ pages, /pro/success/; sitemap/llms updated`);
