#!/usr/bin/env node
/**
 * Generate the six-language /pro/ commercial page with Stripe checkout links,
 * the /pro/success/ post-checkout page, and the EN/ZH legal compliance pages
 * (/legal/terms/, /legal/privacy/, /legal/refund/).
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSET_VER, ORIGIN, PERSON_ID, PERSON_NODE, RELATED_SOFTWARE, breadcrumb, codeBlock, esc, footer, head, header, jsonLd, LANGS, LANG_ORDER } from './site-chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const INITIAL_PUBLISHED = '2026-12-13';
const TODAY = '2026-12-24';

const STRIPE = {
  proMonthly: 'https://buy.stripe.com/00wfZi7BI7PfbmT8jYb7y0g',
  proYearly: 'https://buy.stripe.com/4gM3cw4pw2uV62z57Mb7y0h',
  teamMonthly: 'https://buy.stripe.com/bJefZi4pwedDdv19o2b7y0i',
  teamYearly: 'https://buy.stripe.com/eVqdRa4pw3yZ76D43Ib7y0j',
  portal: 'https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00',
};

const T = {
  en: {
    title: 'ArchRay Pro · PR Security Gate, Baseline Freeze & Audit Reports',
    description: 'Ship AI-built code without exposed data or poisoned skills. Free MIT ($0), Pro ($19/mo or $149/yr, $0.41/day) & Team ($39/mo or $299/yr, 25 repos flat).',
    hero: 'Ship AI-built code without exposed data or poisoned skills.',
    lead: 'Local MIT CLI & 3D/2D maps stay $0 forever with unredacted file:line output. Pro ($0.41/day) & Team unlock PR merge blocking, --baseline debt freeze, live MCP/Skill feeds & signed HTML/PDF audit reports.',
    browse: 'Browse verified advisories', compare: 'View plans & pricing',
    pill1: 'No source upload · Zero CI LLM key', pill2: 'PR Gate + SARIF / HTML reports', pill3: 'Cancel anytime · 14-day refund',
    plans: 'Plans & pricing',
    plansNote: 'Cancel-anytime Stripe auto-renewing subscriptions (annual saves 35%). API key arrives by email in seconds; manage billing anytime via the',
    portalLabel: 'Stripe Customer Portal',
    legalJoin: '· 14-day refund policy:',
    termsLabel: 'Terms', privacyLabel: 'Privacy', refundLabel: 'Refunds',
    freeName: 'Free', freePrice: '$0 · MIT open source', freeDesc: 'Unredacted file:line CLI check (18 baseline rules), 3D/2D maps & local Stdio MCP. Free for commercial use.',
    freeCta: 'Install free from GitHub',
    proName: 'Pro', proPrice: '$19/mo · or $149/yr ($0.41/day · save 35%)', proDesc: 'Up to 5 repos: automated PR merge gate, fresh cloud MCP/Skill poison feeds, 72h offline grace & signed HTML/PDF reports.',
    proCtaYear: 'Subscribe Pro — $149/yr', proCtaMonth: 'Monthly — $19/mo',
    teamName: 'Team & Enterprise', teamPrice: '$39/mo · or $299/yr (25 repos flat, no per-seat tax)', teamDesc: 'Up to 25 repos flat: --baseline legacy-debt freeze, signed HTML/PDF audit report pack, SBOM sync & strict zero-metadata mode.',
    teamCtaYear: 'Subscribe Team — $299/yr', teamCtaMonth: 'Monthly — $39/mo',
    early: 'Most Popular',
    connect: 'Four ways to integrate', local: 'PR / CI Security Gate CLI (Zero LLM Key)', remote: 'Local Stdio & Remote HTTP MCP', action: 'GitHub Action PR Gate (SARIF + HTML Report)',
    glama: 'Local MCP: <code>npx -y @archray/mcp</code> · Remote MCP: <code>https://mcp.archray.dev/mcp</code> · Also on <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> (<code>io.github.loofare/archray</code>).',
    legacy: 'The legacy subpath <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> remains supported.',
    privacy: 'Two privacy modes. Zero source upload.', data: 'Data', package: 'Package name + version', scope: 'Scope / layer / exposure',
    source: 'Source code, paths, .env, secrets', privatePkg: 'Private package names / registries',
    strictLine: 'Strict-mode emails never guess paths. They print a local command such as',
    enterprise: 'Enterprise & partnership', enterpriseLead: 'Need 50+ repositories, private self-hosted intelligence hubs, custom security policies or architecture deep-dives? Tell us your stack and constraints.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'The free local base remains fully usable without an account or credit card.',
    trustLine: 'Stripe auto-renewing subscription (Visa · Mastercard · JCB · Apple/Google Pay) · Cancel anytime · 14-day refund · Embertide Studio',
    faqHeading: 'Frequently asked questions before subscribing',
    faqs: [
      ['Can I cancel my Pro or Team subscription anytime?', 'Yes. Both monthly ($19 Pro / $39 Team) and annual ($149 Pro / $299 Team) plans are cancel-anytime subscriptions managed in the Stripe Customer Portal, keeping access until period end.'],
      ['Does the CI PR gate require an LLM API key or upload source code?', 'Never. All 18 AI/MCP/Supabase/Blast-Radius rules and lockfile parsing run 100% locally in your runner with zero LLM calls and zero source code upload.'],
      ['What happens if my CI runner loses access to mcp.archray.dev?', 'Verified Pro/Team keys cache the latest threat intel and MCP/Skill poison snapshot locally with a 72-hour offline grace window before falling back to baseline rules.'],
      ['How does the 14-day no-questions-asked refund work?', 'Email pro@archray.dev within 14 calendar days of your initial charge from your checkout email and we will issue a 100% refund via Stripe within 2 business days.'],
    ],
    features: {
      free: ['Local 3D/2D viewer & health score (MIT)', 'CLI check (18 rules, unredacted file:line)', 'Local Stdio MCP (6 tools) & SARIF 2.1.0 output', '1 trial project on weekly public digest'],
      pro: ['Up to 5 guarded repositories', 'Fresh cloud threat intel + MCP/Skill poison feeds', '72h offline CI grace + signed HTML/PDF reports', 'Instant P0 email + Slack/Feishu/DingTalk webhooks'],
      team: ['Up to 25 guarded repos flat (no per-seat tax)', '--baseline legacy-debt freeze + signed audit pack', 'Strict zero-metadata privacy mode', 'Shared team keys & priority triage'],
    },
    recover: {
      title: 'Lost your API key? Recover it by email',
      desc: 'Enter the checkout email you used on Stripe. If an active Pro or Team subscription exists, we will email your key and portal link from alerts@archray.dev.',
      placeholder: 'you@company.com',
      btn: 'Resend API Key',
      okMsg: 'If an active Pro or Team subscription exists for this email, your API key and portal link have been sent from alerts@archray.dev.',
      errMsg: 'Unable to reach mcp.archray.dev right now. Please try again or email pro@archray.dev.',
      portalHint: 'Need to update a card, download invoices, or cancel anytime? Open the',
    },
  },
  zh: {
    title: 'ArchRay Pro · PR 安全门禁、老债基线冻结与可交付审计报告',
    description: '别让 AI 写的代码带病上线。本地 MIT 永久 $0 不打码；Pro（$19/月或 $149/年，约 $0.41/天）与 Team（$39/月或 $299/年，25 仓不按人头罚钱）解锁 PR 门禁与签名报告。',
    hero: '别让 AI 写的代码带病上线。',
    lead: '本地 MIT CLI 与 3D/2D 视图永久 $0 不阉割行号；Pro（$0.41/天）与 Team 解锁自动化 PR 锁门、--baseline 老债基线冻结、实时 MCP/Skill 投毒哨兵与签名级 HTML/PDF 审计报告。',
    browse: '查看已核验情报', compare: '查看价格与套餐',
    pill1: '零源码上传 · CI 零大模型 Key', pill2: 'PR 门禁 + SARIF / HTML 报告', pill3: '随时取消 · 14 天无理由退款',
    plans: '价格与套餐',
    plansNote: 'Stripe 自动续费订阅随时可在客户门户一键取消（按年订阅省 35%）。付款后秒发专属 API Key 至下单邮箱，管理账单与发票：',
    portalLabel: 'Stripe 客户门户',
    legalJoin: '· 相关条款：',
    termsLabel: '服务条款', privacyLabel: '隐私政策', refundLabel: '14 天退款政策',
    freeName: 'Free', freePrice: '$0 · MIT 永久开源', freeDesc: '本地 3D/2D 架构图、18 条本地规则（不打码完整行号）、CLI 扫描与 Stdio MCP，允许企业内部免费使用。',
    freeCta: '前往 GitHub 免费使用',
    proName: 'Pro', proPrice: '$19/月 · 或 $149/年（约 $0.41/天 · 省 35%）', proDesc: '最多 5 仓：PR 级自动阻断门禁、最新云端 MCP/Skill 投毒库、72h 离线宽限与可打印 PDF 审计报告。',
    proCtaYear: '订阅 Pro — $149/年', proCtaMonth: '按月订阅 — $19/月',
    teamName: '团队与企业', teamPrice: '$39/月 · 或 $299/年（25 仓不按人头罚钱）', teamDesc: '最多 25 仓扁平配额：--baseline 老债基线冻结、签名级 HTML/PDF 交付报告包、SBOM 同步与极严零元数据模式。',
    teamCtaYear: '订阅 Team — $299/年', teamCtaMonth: '按月订阅 — $39/月',
    early: '主力推荐',
    connect: '四端极速接入', local: 'PR / CI 安全门禁 CLI（零大模型 Key）', remote: '本地 Stdio 与云端 Remote MCP', action: 'GitHub Action PR 门禁（SARIF + HTML 报告）',
    glama: '本地 MCP：<code>npx -y @archray/mcp</code> · 云端 MCP：<code>https://mcp.archray.dev/mcp</code> · 亦可通过 <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 接入（<code>io.github.loofare/archray</code>）。',
    legacy: '旧的子路径 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> 继续兼容。',
    privacy: '两档隐私承诺，零源码上传。', data: '数据', package: '包名与版本', scope: '作用域 / 层级 / 暴露面',
    source: '源码、路径、.env、密钥', privatePkg: '私有包名 / 私有 registry',
    strictLine: '极严模式邮件不猜测项目路径，只输出本地命令，例如',
    enterprise: '企业定制与私有化部署', enterpriseLead: '如需 50+ 仓库配额、私有情报中台、定制安全规则或架构与供应链深度诊断，欢迎发邮件说明技术栈与约束。',
    email: '邮件：', discussions: 'GitHub Discussions：', freeNote: '免费本地底座无需注册账号或绑定银行卡即可完整使用。',
    trustLine: 'Stripe 自动续费订阅（Visa / Mastercard / JCB / Apple Pay / Google Pay）· 随时一键取消 · 14 天无理由退款 · 账单抬头 Embertide Studio',
    faqHeading: '订阅前常见问题',
    faqs: [
      ['Pro 和 Team 订阅可以随时取消吗？', '可以。月付（Pro $19/月、Team $39/月）与年付（Pro $149/年、Team $299/年）均支持随时在 Stripe 客户门户一键取消，已付费周期内权益完整保留。'],
      ['CI PR 门禁需要配置大模型 API Key 或上传源码吗？', '不需要。18 条 AI/MCP/Supabase/爆炸半径规则与锁文件扫描 100% 在本地/Runner 确定性执行，零大模型调用、绝不上传源码。'],
      ['CI Runner 断网或中台暂时不可达怎么办？', '已校验的 Pro/Team Key 会在本地缓存最新威胁情报与 MCP/Skill 投毒快照，并享有 72 小时离线宽限期。'],
      ['14 天无理由全额退款怎么申请？', '首次扣款后 14 个自然日内使用下单邮箱致信 pro@archray.dev，我们会在 2 个工作日内通过 Stripe 原路退还 100% 款项。'],
    ],
    features: {
      free: ['本地 3D/2D 视图与健康度评分（MIT）', 'CLI check（18 条本地规则 · 完整 file:line 不打码）', '本地 Stdio MCP（6 工具）与 SARIF 2.1.0 输出', '1 个试用项目周报巡检'],
      pro: ['最多 5 个守护仓库', '最新云端威胁情报 + MCP/Skill 投毒库', '72 小时离线 CI 宽限 + 签名级 HTML/PDF 报告', 'P0 即时邮件 + 飞书/钉钉/Slack Webhook'],
      team: ['最多 25 个仓库（不按人头收费）', '--baseline 老债基线冻结 + 交付级审计报告包', '极严零元数据隐私模式', '团队共享 Key 与优先新栈情报响应'],
    },
    recover: {
      title: '忘记或丢失 API Key？输入邮箱秒找回',
      desc: '输入开通 Stripe 订阅时的下单邮箱，系统将通过 alerts@archray.dev 重发有效 API Key 与账单管理链接。',
      placeholder: '请输入下单邮箱（如 you@company.com）',
      btn: '重发 API Key',
      okMsg: '若该邮箱存在有效的 Pro 或 Team 订阅，我们已通过 alerts@archray.dev 重发您的 API Key 与账单管理链接，请注意查收。',
      errMsg: '暂时无法连接 mcp.archray.dev，请稍后重试或发邮件至 pro@archray.dev。',
      portalHint: '需要更换银行卡、下载发票或随时取消订阅？请访问',
    },
  },
  ja: {
    title: 'ArchRay Pro · PR セキュリティゲート・ベースライン固定・監査レポート',
    description: 'AI 実装コードの公開事故と汚染スキルをゼロ送信で遮断。MIT 永続 $0、Pro（$19/月・$149/年、$0.41/日）、Team（$39/月・$299/年、25リポジトリ定額）。',
    hero: 'AI が書いたコードの事故と汚染スキルを、公開前に食い止める。',
    lead: 'MIT ローカル CLI と 3D/2D マップは行番号マスキングなしで永続 $0。Pro（$0.41/日）と Team で PR マージ阻止、--baseline 技術負債固定、最新 MCP/Skill 汚染フィード、署名付き HTML/PDF 監査レポートを解放します。',
    browse: '検証済みアドバイザリを見る', compare: '料金プランを見る',
    pill1: 'ソース送信ゼロ・CI で LLM キー不要', pill2: 'PR ゲート + SARIF / HTML レポート', pill3: 'いつでも解約可・14日間返金保証',
    plans: '料金プラン',
    plansNote: 'いつでも Stripe カスタマーポータルから解約可能な自動更新サブスクリプションです（年額は 35% 割引）。決済後すぐに API キーをメール送信します：',
    portalLabel: 'Stripe カスタマーポータル',
    legalJoin: '· 規約：',
    termsLabel: '利用規約', privacyLabel: 'プライバシー', refundLabel: '14日間返金ポリシー',
    freeName: 'Free', freePrice: '$0 · MIT オープンソース', freeDesc: 'ローカル 3D/2D マップ、18の基本ルール、CLI check と Stdio MCP。企業内でも無料。',
    freeCta: 'GitHub から無料で使う',
    proName: 'Pro', proPrice: '$19/月 · または $149/年（$0.41/日 · 35% OFF）', proDesc: '最大 5 リポジトリ：PR 阻止 CI ゲート、最新 MCP/Skill 汚染インテル、72h オフライン猶予、HTML/PDF 監査レポート。',
    proCtaYear: 'Pro を購読 — $149/年', proCtaMonth: '月額プラン — $19/月',
    teamName: 'Team & Enterprise', teamPrice: '$39/月 · または $299/年（25リポジトリ定額・人数課金なし）', teamDesc: '最大 25 リポジトリ定額：--baseline 負債固定、署名付き監査レポート一式、SBOM 同期、厳格ゼロメタデータモード。',
    teamCtaYear: 'Team を購読 — $299/年', teamCtaMonth: '月額プラン — $39/月',
    early: 'おすすめ',
    connect: '4つの接続方法', local: 'PR / CI セキュリティゲート CLI（LLM キー不要）', remote: 'ローカル Stdio & Remote HTTP MCP', action: 'GitHub Action PR ゲート（SARIF + HTML レポート）',
    glama: 'ローカル MCP: <code>npx -y @archray/mcp</code> · Remote MCP: <code>https://mcp.archray.dev/mcp</code> · <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 対応（<code>io.github.loofare/archray</code>）。',
    legacy: '旧サブパス <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> も引き続き利用できます。',
    privacy: '2つのプライバシーモード。ソースはアップロードしません。', data: 'データ', package: 'パッケージ名 + バージョン', scope: 'スコープ / レイヤー / 露出',
    source: 'ソースコード、パス、.env、シークレット', privatePkg: 'プライベートパッケージ名 / レジストリ',
    strictLine: '厳格モードのメールはパスを推測せず、次のようなローカルコマンドのみを出力します',
    enterprise: 'エンタープライズと提携', enterpriseLead: '50以上のリポジトリ、プライベートハブ、カスタムセキュリティルール、CI展開についてはお気軽にご相談ください。',
    email: 'メール：', discussions: 'GitHub Discussions：', freeNote: '無料のローカル基盤はアカウント不要で完全に利用できます。',
    trustLine: 'Stripe 自動更新サブスク（Visa · Mastercard · JCB · Apple/Google Pay）· いつでも解約可能 · 14日間返金保証 · Embertide Studio',
    faqHeading: 'ご購入前によくあるご質問',
    faqs: [
      ['Pro や Team のサブスクリプションはいつでも解約できますか？', 'はい。月額（Pro $19 / Team $39）・年額（Pro $149 / Team $299）ともに Stripe カスタマーポータルからいつでも解約できます。'],
      ['CI PR ゲートで LLM API キーやソースコード送信は必要ですか？', 'いいえ。18 の AI/MCP/RLS ルールとロックファイル解析は 100% ローカル/Runner で完結し、LLM キーもソース送信も不要です。'],
      ['CI Runner がオフラインになった場合はどうなりますか？', '認証済み Pro/Team キーは最新の脅威インテルをキャッシュし、72 時間のオフライン猶予期間中はそのまま利用できます。'],
      ['14日間の全額返金保証はどのように申請しますか？', '初回決済から 14 日以内に pro@archray.dev へご連絡いただければ、2営業日以内に Stripe 経由で 100% 返金します。'],
    ],
    features: {
      free: ['ローカル 3D/2D ビューアと健全性スコア (MIT)', 'CLI check（18ルール・file:line 完全表示）', 'ローカル Stdio MCP（6ツール）＆ SARIF 2.1.0 出力', '1 プロジェクトの週次ダイジェスト'],
      pro: ['最大 5 リポジトリを継続監視', '最新クラウド脅威インテル + MCP/Skill 汚染ルール', '72時間オフライン猶予 + 署名付き HTML/PDF レポート', 'P0 即時メール + Slack/Feishu/DingTalk Webhook'],
      team: ['最大 25 リポジトリ定額（人数課金なし）', '--baseline 負債固定 + 納品用監査レポートパック', '厳格ゼロメタデータモード', 'チーム共有キー + 優先トリアージ'],
    },
    recover: {
      title: 'API キーを紛失しましたか？メールで即時再送',
      desc: '決済時のメールアドレスを入力すると、有効な Pro / Team 契約がある場合に alerts@archray.dev からキーと管理リンクを再送します。',
      placeholder: 'you@company.com',
      btn: 'API キーを再送',
      okMsg: '有効な Pro / Team サブスクリプションが確認された場合、alerts@archray.dev から API キーとポータルリンクを送信しました。',
      errMsg: '現在 mcp.archray.dev に接続できません。しばらくしてから再試行するか pro@archray.dev までご連絡ください。',
      portalHint: 'カード変更・請求書・解約手続きはこちら：',
    },
  },
  ko: {
    title: 'ArchRay Pro · PR 보안 게이트, 베이스라인 고정 & 감사 리포트',
    description: '노출된 데이터나 오염된 스킬 없이 AI 코드를 안전하게 배포하세요. MIT 영구 $0, Pro(월 $19/연 $149, 일 $0.41) & Team(월 $39/연 $299, 25개 저장소 정액).',
    hero: '노출된 데이터나 오염된 스킬 없이 AI 코드를 배포하세요.',
    lead: 'MIT 로컬 CLI와 3D/2D 맵은 file:line 마스킹 없이 영구 $0입니다. Pro(일 $0.41)와 Team으로 PR 병합 차단, --baseline 부채 고정, 실시간 MCP/Skill 오염 피드 및 서명된 HTML/PDF 리포트를 잠금 해제하세요.',
    browse: '검증된 보안 공지 보기', compare: '요금제 보기',
    pill1: '소스 업로드 없음 · CI LLM 키 불필요', pill2: 'PR 게이트 + SARIF / HTML 리포트', pill3: '언제든 해지 가능 · 14일 환불 보장',
    plans: '요금제',
    plansNote: 'Stripe 고객 포털에서 언제든 해지할 수 있는 자동 갱신 구독입니다(연간 결제 시 35% 할인). 결제 직후 전용 API 키가 이메일로 발송됩니다:',
    portalLabel: 'Stripe 고객 포털',
    legalJoin: '· 약관:',
    termsLabel: '이용약관', privacyLabel: '개인정보', refundLabel: '14일 환불 정책',
    freeName: 'Free', freePrice: '$0 · MIT 오픈 소스', freeDesc: '로컬 3D/2D 맵, 18개 기본 규칙, CLI check 및 Stdio MCP. 기업 내부 사용 무료.',
    freeCta: 'GitHub에서 무료 사용',
    proName: 'Pro', proPrice: '$19/월 · 또는 $149/년 ($0.41/일 · 35% 할인)', proDesc: '최대 5개 저장소: PR 차단 CI 게이트, 최신 클라우드 MCP/Skill 오염 인텔, 72h 오프라인 유예 및 HTML/PDF 리포트.',
    proCtaYear: 'Pro 구독 — $149/년', proCtaMonth: '월간 구독 — $19/월',
    teamName: 'Team & Enterprise', teamPrice: '$39/월 · 또는 $299/년 (25개 저장소 정액 · 인원 과금 없음)', teamDesc: '최대 25개 저장소 정액: --baseline 기존 부채 고정, 서명된 감사 리포트 패키지, SBOM 동기화 및 엄격 모드.',
    teamCtaYear: 'Team 구독 — $299/년', teamCtaMonth: '월간 구독 — $39/월',
    early: '인기 플랜',
    connect: '네 가지 연동 방식', local: 'PR / CI 보안 게이트 CLI (LLM 키 불필요)', remote: '로컬 Stdio & Remote HTTP MCP', action: 'GitHub Action PR 게이트 (SARIF + HTML 리포트)',
    glama: '로컬 MCP: <code>npx -y @archray/mcp</code> · Remote MCP: <code>https://mcp.archray.dev/mcp</code> · <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> 지원 (<code>io.github.loofare/archray</code>).',
    legacy: '레거시 하위 경로 <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code>도 계속 지원됩니다.',
    privacy: '두 가지 프라이버시 모드. 소스 업로드 없음.', data: '데이터', package: '패키지 이름 + 버전', scope: '범위 / 계층 / 노출',
    source: '소스 코드, 경로, .env, 시크릿', privatePkg: '프라이빗 패키지 이름 / 레지스트리',
    strictLine: '엄격 모드 이메일은 경로를 추측하지 않고 다음과 같은 로컬 명령만 출력합니다',
    enterprise: '엔터프라이즈 및 파트너십', enterpriseLead: '50개 이상 저장소, 프라이빗 허브, 맞춤 보안 규칙, CI 도입이 필요하시면 스택과 요구사항을 알려주세요.',
    email: '이메일: ', discussions: 'GitHub Discussions: ', freeNote: '무료 로컬 기반은 계정이나 카드 없이도 완전히 사용할 수 있습니다.',
    trustLine: 'Stripe 자동 갱신 구독(Visa · Mastercard · JCB · Apple/Google Pay) · 언제든 해지 가능 · 14일 환불 · Embertide Studio',
    faqHeading: '구독 전 자주 묻는 질문',
    faqs: [
      ['Pro 또는 Team 구독을 언제든 취소할 수 있나요?', '네. 월간($19 Pro / $39 Team) 및 연간($149 Pro / $299 Team) 모두 Stripe 고객 포털에서 언제든 취소할 수 있습니다.'],
      ['CI PR 게이트에 LLM API 키나 소스 코드 업로드가 필요한가요?', '아니요. 18개 AI/MCP/RLS 규칙과 잠금 파일 검사는 100% 로컬/Runner에서 실행되며 소스 업로드가 전혀 없습니다.'],
      ['CI Runner가 오프라인일 때는 어떻게 동작하나요?', '검증된 Pro/Team 키는 최신 위협 인텔 스냅샷을 로컬에 캐시하여 72시간 오프라인 유예 기간 동안 계속 사용할 수 있습니다.'],
      ['14일 무조건 환불은 어떻게 신청하나요?', '결제 후 14일 이내에 pro@archray.dev로 요청하시면 영업일 기준 2일 이내에 Stripe를 통해 100% 전액 환불해 드립니다.'],
    ],
    features: {
      free: ['로컬 3D/2D 뷰어 및 헬스 점수 (MIT)', 'CLI check (18개 규칙 · file:line 전체 표시)', '로컬 Stdio MCP (6개 도구) & SARIF 2.1.0 출력', '1개 체험 프로젝트 주간 다이제스트'],
      pro: ['최대 5개 저장소 지속 가드', '최신 클라우드 위협 인텔 + MCP/Skill 오염 규칙', '72시간 오프라인 유예 + 서명된 HTML/PDF 리포트', 'P0 즉시 이메일 + Slack/Feishu/DingTalk 웹훅'],
      team: ['최대 25개 저장소 정액 (인원 과금 없음)', '--baseline 부채 고정 + 납품용 감사 리포트 패키지', '엄격 제로 메타데이터 모드', '팀 공유 키 + 우선 트리아지'],
    },
    recover: {
      title: 'API 키를 분실하셨나요? 이메일로 즉시 복구',
      desc: '결제 시 사용한 이메일을 입력하면 활성 Pro/Team 구독이 있는 경우 alerts@archray.dev에서 API 키와 관리 링크를 다시 보내드립니다.',
      placeholder: 'you@company.com',
      btn: 'API 키 재전송',
      okMsg: '해당 이메일에 활성 Pro 또는 Team 구독이 확인되면 alerts@archray.dev에서 API 키와 포털 링크를 발송합니다.',
      errMsg: '지금 mcp.archray.dev에 연결할 수 없습니다. 잠시 후 다시 시도하거나 pro@archray.dev로 문의하세요.',
      portalHint: '결제 수단 변경, 영수증 확인 또는 해지는 다음 포털에서 가능합니다:',
    },
  },
  de: {
    title: 'ArchRay Pro · PR-Security-Gate, Baseline-Freeze & Audit-Berichte',
    description: 'KI-Code ohne geleakte Daten oder manipulierte Skills ausliefern. MIT $0, Pro ($19/Mo, $149/Jahr, $0,41/Tag) & Team ($39/Mo, $299/Jahr, 25 Repos pauschal).',
    hero: 'KI-Code ohne geleakte Daten oder manipulierte Skills ausliefern.',
    lead: 'Lokale MIT-CLI & 3D/2D-Karten bleiben dauerhaft $0 mit vollen file:line-Details. Pro ($0,41/Tag) & Team liefern PR-Merge-Blockierung, --baseline Schulden-Freeze, frische MCP/Skill-Feeds & signierte HTML/PDF-Audit-Berichte.',
    browse: 'Geprüfte Advisories ansehen', compare: 'Pläne & Preise ansehen',
    pill1: 'Kein Upload · Kein CI-LLM-Key', pill2: 'PR-Gate + SARIF / HTML-Berichte', pill3: 'Jederzeit kündbar · 14 Tage Geld-zurück',
    plans: 'Pläne & Preise',
    plansNote: 'Jederzeit im Stripe-Kundenportal kündbare Abos (jährlich 35 % Ersparnis). API-Key sofort per E-Mail. Verwaltung im',
    portalLabel: 'Stripe-Kundenportal',
    legalJoin: '· Rechtliches:',
    termsLabel: 'AGB', privacyLabel: 'Datenschutz', refundLabel: '14-Tage-Erstattung',
    freeName: 'Free', freePrice: '$0 · MIT Open Source', freeDesc: 'Lokale 3D/2D-Karten, 18 Basisregeln, CLI check & Stdio-MCP. Kostenlos für interne Teamnutzung.',
    freeCta: 'Kostenlos auf GitHub installieren',
    proName: 'Pro', proPrice: '$19/Mo · oder $149/Jahr ($0,41/Tag · 35 % sparen)', proDesc: 'Bis zu 5 Repos: PR-CI-Gate, aktuelle Cloud-MCP/Skill-Threat-Intel, 72h Offline-Kulanz & HTML/PDF-Berichte.',
    proCtaYear: 'Pro abonnieren — $149/Jahr', proCtaMonth: 'Monatlich — $19/Mo',
    teamName: 'Team & Enterprise', teamPrice: '$39/Mo · oder $299/Jahr (25 Repos pauschal, ohne Sitzsteuer)', teamDesc: 'Bis zu 25 Repos pauschal: --baseline Schulden-Freeze, signiertes HTML/PDF-Audit-Paket, SBOM-Sync & strikter Modus.',
    teamCtaYear: 'Team abonnieren — $299/Jahr', teamCtaMonth: 'Monatlich — $39/Mo',
    early: 'Beliebt',
    connect: 'Vier Integrationswege', local: 'PR / CI Security-Gate CLI (ohne LLM-Key)', remote: 'Lokales Stdio & Remote HTTP MCP', action: 'GitHub Action PR-Gate (SARIF + HTML-Bericht)',
    glama: 'Lokales MCP: <code>npx -y @archray/mcp</code> · Remote MCP: <code>https://mcp.archray.dev/mcp</code> · Auch über <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> (<code>io.github.loofare/archray</code>).',
    legacy: 'Der alte Unterpfad <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> bleibt unterstützt.',
    privacy: 'Zwei Datenschutzmodi. Kein Quellcode-Upload.', data: 'Daten', package: 'Paketname + Version', scope: 'Scope / Layer / Exposition',
    source: 'Quellcode, Pfade, .env, Secrets', privatePkg: 'Private Paketnamen / Registries',
    strictLine: 'E-Mails im strikten Modus raten keine Pfade, sondern geben einen lokalen Befehl aus wie',
    enterprise: 'Enterprise & Partnerschaft', enterpriseLead: 'Benötigen Sie 50+ Repositories, private Self-Hosted-Hubs oder individuelle Sicherheitsregeln? Schreiben Sie uns Ihren Stack.',
    email: 'E-Mail: ', discussions: 'GitHub Discussions: ', freeNote: 'Die kostenlose lokale Basis bleibt ohne Konto und ohne Kreditkarte voll nutzbar.',
    trustLine: 'Stripe-Abo (Visa · Mastercard · JCB · Apple/Google Pay) · Jederzeit kündbar · 14 Tage Erstattung · Embertide Studio',
    faqHeading: 'Häufige Fragen zum Kauf',
    faqs: [
      ['Kann ich Pro oder Team jederzeit kündigen?', 'Ja. Sowohl Monats- ($19 Pro / $39 Team) als auch Jahresabos ($149 Pro / $299 Team) lassen sich jederzeit im Stripe-Kundenportal kündigen.'],
      ['Braucht das CI-Gate einen LLM-API-Key oder Quellcode-Upload?', 'Nein. Alle 18 AI/MCP/RLS-Regeln und Lockfile-Checks laufen zu 100 % lokal im Runner ohne LLM-Aufrufe oder Quellcode-Upload.'],
      ['Was passiert, wenn der CI-Runner offline ist?', 'Verifizierte Pro/Team-Keys cachen das aktuelle Threat-Intel-Snapshot lokal mit 72 Stunden Offline-Kulanzzeit.'],
      ['Wie funktioniert die 14-Tage-Geld-zurück-Garantie?', 'Schreiben Sie innerhalb von 14 Kalendertagen an pro@archray.dev; wir erstatten binnen 2 Werktagen zu 100 % über Stripe.'],
    ],
    features: {
      free: ['Lokaler 3D/2D-Viewer & Health Score (MIT)', 'CLI check (18 Regeln, volle file:line-Details)', 'Lokales Stdio-MCP (6 Tools) & SARIF 2.1.0', '1 Testprojekt im wöchentlichen Digest'],
      pro: ['Bis zu 5 geschützte Repositories', 'Aktuelle Cloud-Threat-Intel + MCP/Skill-Regeln', '72h Offline-Kulanz + signierte HTML/PDF-Berichte', 'P0 sofort per E-Mail + Slack/Feishu/DingTalk'],
      team: ['Bis zu 25 Repos pauschal (ohne Sitzsteuer)', '--baseline Schulden-Freeze + signiertes Audit-Paket', 'Strikter Zero-Metadata-Modus', 'Team-Keys & bevorzugte Triage'],
    },
    recover: {
      title: 'API-Key verloren? Per E-Mail wiederherstellen',
      desc: 'Geben Sie Ihre Checkout-E-Mail-Adresse ein. Bei aktivem Pro- oder Team-Abo senden wir Key und Portal-Link erneut über alerts@archray.dev.',
      placeholder: 'you@company.com',
      btn: 'API-Key erneut senden',
      okMsg: 'Falls ein aktives Pro- oder Team-Abo für diese E-Mail existiert, wurden API-Key und Portal-Link über alerts@archray.dev gesendet.',
      errMsg: 'mcp.archray.dev ist derzeit nicht erreichbar. Bitte erneut versuchen oder an pro@archray.dev schreiben.',
      portalHint: 'Karte ändern, Rechnungen laden oder jederzeit kündigen im',
    },
  },
  es: {
    title: 'ArchRay Pro · Puerta PR, Baseline Freeze e Informes de Auditoría',
    description: 'Publica código creado por IA sin datos expuestos ni skills maliciosas. MIT $0, Pro ($19/mes, $149/año, $0,41/día) y Team ($39/mes, $299/año, 25 repos fijos).',
    hero: 'Publica código creado por IA sin datos expuestos ni skills maliciosas.',
    lead: 'CLI MIT local y mapas 3D/2D gratis para siempre sin ocultar file:line. Pro ($0,41/día) y Team añaden bloqueo de PRs, --baseline, feeds MCP/Skill actualizados e informes HTML/PDF firmados.',
    browse: 'Ver avisos verificados', compare: 'Ver planes y precios',
    pill1: 'Sin subir código · Cero API Key LLM en CI', pill2: 'Puerta PR + informes SARIF / HTML', pill3: 'Cancela cuando quieras · Reembolso 14 días',
    plans: 'Planes y precios',
    plansNote: 'Suscripciones renovables cancelables en cualquier momento desde el Portal de Stripe (35 % de ahorro anual). Clave API al instante por correo. Gestión en el',
    portalLabel: 'Portal de clientes de Stripe',
    legalJoin: '· Legal:',
    termsLabel: 'Términos', privacyLabel: 'Privacidad', refundLabel: 'Reembolsos',
    freeName: 'Free', freePrice: '$0 · MIT open source', freeDesc: 'Mapas 3D/2D locales, 18 reglas base, CLI check y Stdio MCP. Gratis para uso interno.',
    freeCta: 'Instalar gratis desde GitHub',
    proName: 'Pro', proPrice: '$19/mes · o $149/año ($0,41/día · ahorra 35 %)', proDesc: 'Hasta 5 repos: puerta CI de PRs, inteligencia cloud MCP/Skill, 72h offline e informes HTML/PDF firmados.',
    proCtaYear: 'Suscribirse a Pro — $149/año', proCtaMonth: 'Mensual — $19/mes',
    teamName: 'Team & Enterprise', teamPrice: '$39/mes · o $299/año (25 repos fijos, sin tasa por usuario)', teamDesc: 'Hasta 25 repos fijos: congelación --baseline de deuda antigua, paquete de informes HTML/PDF firmados, SBOM sync y modo estricto.',
    teamCtaYear: 'Suscribirse a Team — $299/año', teamCtaMonth: 'Mensual — $39/mes',
    early: 'Más Popular',
    connect: 'Cuatro formas de integrar', local: 'CLI Puerta de Seguridad PR / CI (Sin LLM Key)', remote: 'Stdio local y Remote HTTP MCP', action: 'GitHub Action Puerta PR (SARIF + Informe HTML)',
    glama: 'MCP local: <code>npx -y @archray/mcp</code> · Remote MCP: <code>https://mcp.archray.dev/mcp</code> · También en <a href="https://glama.ai/mcp/connectors/io.github.loofare/archray">Glama Connector</a> (<code>io.github.loofare/archray</code>).',
    legacy: 'La ruta secundaria heredada <code>loofare/ArchRay/actions/sbom-sync@v0.7.1</code> sigue siendo compatible.',
    privacy: 'Dos modos de privacidad. Sin subir código.', data: 'Datos', package: 'Nombre del paquete + versión', scope: 'Ámbito / capa / exposición',
    source: 'Código fuente, rutas, .env, secretos', privatePkg: 'Nombres de paquetes / registros privados',
    strictLine: 'Los correos en modo estricto no adivinan rutas; muestran un comando local como',
    enterprise: 'Empresa y alianzas', enterpriseLead: '¿Necesitas más de 50 repositorios, hub privado autohospedado o reglas personalizadas? Cuéntanos tu stack.',
    email: 'Email: ', discussions: 'GitHub Discussions: ', freeNote: 'La base local gratuita sigue siendo totalmente usable sin cuenta ni tarjeta.',
    trustLine: 'Suscripción Stripe (Visa · Mastercard · JCB · Apple/Google Pay) · Cancela cuando quieras · Reembolso 14 días · Embertide Studio',
    faqHeading: 'Preguntas frecuentes antes de suscribirte',
    faqs: [
      ['¿Puedo cancelar mi suscripción Pro o Team en cualquier momento?', 'Sí. Tanto los planes mensuales ($19 Pro / $39 Team) como anuales ($149 Pro / $299 Team) se cancelan al instante en el Portal de Stripe.'],
      ['¿La puerta CI requiere una API Key de LLM o subir mi código?', 'Nunca. Las 18 reglas AI/MCP/RLS y el análisis de lockfiles se ejecutan 100 % en tu runner local sin llamadas LLM ni subida de código.'],
      ['¿Qué ocurre si el runner CI pierde conexión con mcp.archray.dev?', 'Las claves Pro/Team cachean localmente la última instantánea de amenazas con una ventana de gracia offline de 72 horas.'],
      ['¿Cómo solicito el reembolso completo de 14 días?', 'Escribe a pro@archray.dev dentro de los 14 días posteriores al cargo inicial y emitiremos el 100 % del reembolso por Stripe en 2 días hábiles.'],
    ],
    features: {
      free: ['Visor 3D/2D local y puntuación de salud (MIT)', 'CLI check (18 reglas, file:line sin censura)', 'Stdio MCP local (6 herramientas) y SARIF 2.1.0', '1 proyecto de prueba en resumen semanal'],
      pro: ['Hasta 5 repositorios protegidos', 'Inteligencia cloud actualizada + reglas MCP/Skill', '72h de gracia offline + informes HTML/PDF firmados', 'Alerta P0 inmediata + Slack/Feishu/DingTalk'],
      team: ['Hasta 25 repos fijos (sin tasa por usuario)', 'Congelación --baseline + paquete de auditoría firmado', 'Modo estricto sin metadatos', 'Claves compartidas y triaje prioritario'],
    },
    recover: {
      title: '¿Perdiste tu API Key? Recupérala por correo',
      desc: 'Introduce el correo usado en el pago. Si tienes una suscripción Pro o Team activa, reenviaremos tu clave y enlace del portal desde alerts@archray.dev.',
      placeholder: 'you@company.com',
      btn: 'Reenviar API Key',
      okMsg: 'Si existe una suscripción Pro o Team activa para este correo, hemos enviado tu API Key y enlace al portal desde alerts@archray.dev.',
      errMsg: 'No se pudo conectar con mcp.archray.dev ahora mismo. Inténtalo de nuevo o escribe a pro@archray.dev.',
      portalHint: '¿Necesitas cambiar de tarjeta, descargar facturas o cancelar? Abre el',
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
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: LANG_ORDER.map((l) => LANGS[l].code), publisher: { '@id': PERSON_ID } },
      PERSON_NODE,
      { '@type': 'SoftwareApplication', '@id': `${ORIGIN}/#software`, name: 'ArchRay', applicationCategory: 'DeveloperApplication', operatingSystem: 'macOS, Linux, Windows', softwareVersion: '0.8.0', url: `${ORIGIN}/`, author: { '@id': PERSON_ID }, isRelatedTo: RELATED_SOFTWARE },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: t.title, description: t.description,
        inLanguage: LANGS[lang].code, datePublished: INITIAL_PUBLISHED, dateModified: TODAY,
        isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#software` }, breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ArchRay', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: lang === 'zh' ? 'Pro 与企业方案' : t.plans, item: url },
      ] },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: LANGS[lang].code,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        mainEntity: t.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };
}

function navHrefSafe(lang, key) {
  if (key === 'advisories') return `${LANGS[lang].prefix}/advisories/`.replace('//advisories/', '/advisories/');
  return '/';
}

function stripeHref(baseUrl, lang) {
  return `${baseUrl}?locale=${encodeURIComponent(lang)}`;
}

function page(lang) {
  const t = T[lang];
  const meta = LANGS[lang];
  const legalPrefix = lang === 'zh' ? '/zh/legal' : '/legal';
  const proPassUrl = stripeHref(STRIPE.proYearly, lang);
  const proMonthUrl = stripeHref(STRIPE.proMonthly, lang);
  const teamPassUrl = stripeHref(STRIPE.teamYearly, lang);
  const teamMonthUrl = stripeHref(STRIPE.teamMonthly, lang);
  const ctas = {
    free: `<div class="plan-ctas"><a class="btn-outline" href="https://github.com/loofare/ArchRay" target="_blank" rel="noopener noreferrer">${esc(t.freeCta)}</a></div>`,
    pro: `<div class="plan-ctas"><a class="btn-solid" href="${proPassUrl}" target="_blank" rel="noopener noreferrer" data-pro-buy>${esc(t.proCtaYear)}</a><a class="btn-outline" href="${proMonthUrl}" target="_blank" rel="noopener noreferrer">${esc(t.proCtaMonth)}</a></div><p class="plan-trust">${esc(t.trustLine)}</p>`,
    team: `<div class="plan-ctas"><a class="btn-solid" href="${teamPassUrl}" target="_blank" rel="noopener noreferrer">${esc(t.teamCtaYear)}</a><a class="btn-outline" href="${teamMonthUrl}" target="_blank" rel="noopener noreferrer">${esc(t.teamCtaMonth)}</a></div><p class="plan-trust">${esc(t.trustLine)}</p>`,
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
  const faqColors = ['var(--tomato)', 'var(--sun)', 'var(--mint)', 'var(--sky)'];
  const faqItems = t.faqs.map(([q, a], idx) => `<details class="faq-item" style="--c:${faqColors[idx % faqColors.length]}"${idx === 0 ? ' open' : ''}>
        <summary>${esc(q)}</summary>
        <p>${esc(a)}</p>
      </details>`).join('\n');
  const crumb = breadcrumb(meta, [`<a href="${meta.prefix || ''}/">ArchRay</a>`, `<span aria-current="page">${esc(t.plans)}</span>`]);
  return `${head({ lang, title: t.title, description: t.description, url: proUrl(lang), pair, graph: graph(lang) })}
${header({ lang, active: 'pro', pair })}
  <main id="main" class="wrap guide-main pro-main">
    ${crumb}
    <section class="pro-hero">
      <h1>${t.hero}</h1>
      <p class="guide-lead">${esc(t.lead)}</p>
      <ul class="pts"><li style="--c:var(--sun)">${esc(t.pill1)}</li><li style="--c:var(--mint)">${esc(t.pill2)}</li><li style="--c:var(--sky)">${esc(t.pill3)}</li></ul>
      <div class="pro-actions">
        <a class="btn primary" href="${proPassUrl}" target="_blank" rel="noopener noreferrer" data-pro-hero-buy>${esc(t.proCtaYear)}</a>
        <a class="btn" href="#plans">${esc(t.compare)}</a>
      </div>
    </section>
    <section id="plans">
      <h2>${esc(t.plans)}</h2>
      <div class="plan-grid">${planCards}</div>
      <p class="plan-billing-note">${esc(t.plansNote)} <a href="${STRIPE.portal}" target="_blank" rel="noopener noreferrer">${esc(t.portalLabel)}</a> ${esc(t.legalJoin)} <a href="${legalPrefix}/terms/">${esc(t.termsLabel)}</a> · <a href="${legalPrefix}/privacy/">${esc(t.privacyLabel)}</a> · <a href="${legalPrefix}/refund/">${esc(t.refundLabel)}</a>.</p>
    </section>
    <section id="faq" class="pro-faq">
      <h2>${esc(t.faqHeading)}</h2>
      <div class="guide-faq">${faqItems}</div>
    </section>
    <section id="connect">
      <h2>${esc(t.connect)}</h2>
      <h3>${esc(t.local)}</h3>${codeBlock('cli-gate', 'npx -y @archray/cli check --fail-on p0 --format sarif', meta)}
      <h3>${esc(t.remote)}</h3>${codeBlock('mcp', 'npx -y @archray/mcp', meta)}
      <p class="note">${t.glama}</p>
      <h3>${esc(t.action)}</h3>
      ${codeBlock('github-actions', `- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: \${{ secrets.ARCHRAY_API_KEY }}`, meta)}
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
    <section class="key-recover-card" id="recover-key">
      <h2>${esc(t.recover.title)}</h2>
      <p>${esc(t.recover.desc)}</p>
      <form data-resend-key-form data-ok-msg="${esc(t.recover.okMsg)}" data-err-msg="${esc(t.recover.errMsg)}">
        <div class="key-recover-row">
          <input type="email" name="email" required autocomplete="email" placeholder="${esc(t.recover.placeholder)}" aria-label="${esc(t.recover.placeholder)}" />
          <button type="submit" class="btn-solid">${esc(t.recover.btn)}</button>
        </div>
        <p class="key-recover-status" data-resend-status role="status" aria-live="polite"></p>
      </form>
      <p class="note">${esc(t.recover.portalHint)} <a href="${STRIPE.portal}" target="_blank" rel="noopener noreferrer">${esc(t.portalLabel)}</a>.</p>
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
  <script src="/pro.js?v=${ASSET_VER}" defer></script>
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
        ['2. Billing, Auto-Renewal & Cancellation', 'Plans are billed in USD via Stripe as auto-renewing monthly or annual subscriptions (Pro $19/mo or $149/yr; Team $39/mo or $299/yr). Immediately after payment settles, your API key is sent to the email entered at checkout. Subscribers may cancel anytime, update cards, or download invoices through the Stripe Customer Portal.'],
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
        ['2. 计费方式、自动续费与随时取消', '付费方案以美元（USD）通过 Stripe 按月或按年自动续费订阅（Pro $19/月或 $149/年，Team $39/月或 $299/年）。付款确认后，系统将在数秒内将专属 API Key 发送至下单邮箱。订阅用户可随时通过 Stripe 客户门户自主取消续费、换卡或下载收据/发票；到期后账号自动降级为免费版，不删除已登记项目配置。'],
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
      description: 'ArchRay Security Guard 14-day no-questions-asked refund policy for Pro and Team monthly and annual subscriptions via Stripe.',
      h1: 'Refund Policy',
      sections: [
        ['1. 14-Day No-Questions-Asked Refund', 'If ArchRay Security Guard Pro or Team does not fit your workflow, email pro@archray.dev within 14 calendar days of your initial monthly or annual subscription charge (or legacy 1-Year Pass purchase), and we will issue a full 100% refund back to your original payment method via Stripe.'],
        ['2. How to Request a Refund', 'Send a short message to pro@archray.dev from the email address used at checkout (or include your Stripe receipt number). Most refunds are processed within 2 business days; Stripe typically reflects the credit on your card or payment method within 5–10 business days.'],
        ['3. Self-Serve Cancellation', 'Open the Stripe Customer Portal and click Cancel subscription anytime to stop future renewals (Pro $19/mo or $149/yr; Team $39/mo or $299/yr); your plan stays active through the end of the already-paid period.'],
      ],
    },
    zh: {
      title: '退款政策 · 14 天无理由退款保障 · ArchRay',
      description: 'ArchRay Security Guard Pro 与 Team 月付及年付 Stripe 订阅的 14 天无理由全额退款政策与自助随时取消说明。',
      h1: '退款政策',
      sections: [
        ['1. 14 天无理由全额退款', '首次开通月付或年付订阅（含早期一年通行证）后的 14 个自然日内，如果 ArchRay Security Guard Pro 或 Team 未能满足你的预期，只需发邮件至 pro@archray.dev，我们将通过 Stripe 原路退还 100% 款项，不设门槛。'],
        ['2. 申请方式与到账时效', '请使用下单时填写的邮箱致信 pro@archray.dev（或在邮件中附上 Stripe 收据编号）。我们通常会在 2 个工作日内完成退款操作，Stripe 原支付渠道一般 5–10 个工作日内到账。'],
        ['3. 随时自助取消', 'Pro（$19/月或 $149/年）与 Team（$39/月或 $299/年）订阅用户如需关闭下期自动续费，无需联系客服，直接打开 Stripe 客户门户即可一键取消，当期已付费权益会完整保留至周期结束。'],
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
  const docDate = doc.updated || TODAY;
  const url = legalUrl(doc.slug, lang);
  const legalPair = { en: legalUrl(doc.slug, 'en'), zh: legalUrl(doc.slug, 'zh') };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'ArchRay', inLanguage: ['en', 'zh-CN'] },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: d.title, description: d.description, inLanguage: meta.code, datePublished: INITIAL_PUBLISHED, dateModified: docDate, isPartOf: { '@id': `${ORIGIN}/#website` } },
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
      <p class="legal-meta">${lang === 'zh' ? `最后更新：${docDate} · 联系邮箱：pro@archray.dev` : `Last updated: ${docDate} · Contact: pro@archray.dev`}</p>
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
  const html = head({ lang: 'en', title, description: desc, url, pair, graph: schema, noindex: true });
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
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:(?:zh|ja|ko|de|es)\/)?pro\/<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, '');
  xml = xml.replace(/\s*<url><loc>https:\/\/archray\.dev\/(?:zh\/)?legal\/(?:terms|privacy|refund)\/<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, '');
  const proEntries = LANG_ORDER.map((l) => `  <url><loc>${proUrl(l)}</loc><lastmod>${TODAY}</lastmod></url>`);
  const legalEntries = LEGAL_PAGES.flatMap((doc) => ['en', 'zh'].map((l) => `  <url><loc>${legalUrl(doc.slug, l)}</loc></url>`));
  writeFileSync(file, xml.replace('</urlset>', `${[...proEntries, ...legalEntries].join('\n')}\n</urlset>`));
}

function updateLlms() {
  for (const [name, isZh] of [['llms.txt', false], ['llms-zh.txt', true]]) {
    const file = path.join(SITE, name);
    let text = readFileSync(file, 'utf8');
    const start = '<!-- pro:start -->';
    const end = '<!-- pro:end -->';
    const section = `${start}\n## ${isZh ? 'Pro 与团队方案' : 'Pro and Team plans'}\n\n${isZh ? 'AI 项目上线与 PR 级安全/供应链门禁、云端威胁情报快照与可交付审计报告（Pro $19/月或 $149/年；Team $39/月或 $299/年），随时可取消。' : 'Pre-launch & PR-level AI security/supply-chain gate, fresh threat intel & deliverable audit reports (Pro $19/mo or $149/yr; Team $39/mo or $299/yr), cancel anytime.'}\n\n${LANG_ORDER.map((l) => `- ${proUrl(l)}`).join('\n')}\n${end}`;
    const blockRe = new RegExp(`${start}[\\s\\S]*?${end}`);
    if (blockRe.test(text)) {
      text = text.replace(blockRe, section);
    } else if (text.includes('<!-- advisories:start -->')) {
      text = text.replace('<!-- advisories:start -->', `${section}\n\n<!-- advisories:start -->`);
    } else {
      text = `${text.trimEnd()}\n\n${section}\n`;
    }
    text = text.replace(/\n{3,}/g, '\n\n');
    writeFileSync(file, `${text.trimEnd()}\n`);
  }
}

updateSitemap();
updateLlms();
console.log(`gen-pro: wrote 6 /pro/ pages, 6 /legal/ pages, /pro/success/; sitemap/llms updated`);
