/**
 * Native ja / ko / de / es comparison pages for /compare/mermaid-structurizr-eraser/.
 * Keeps 6-way hreflang parity and embeds all verified quantitative metrics in static HTML.
 */
import { INSTALL_CMD_BASE, LASTMOD } from './guides-data.mjs';
import { BRAND_ICON_COUNT, FIRST_PUBLISHED, VERSION } from './seo-schema.mjs';

const FIG_3D_EN = {
  src: '/images/demo-3d-en.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 3D Spatial Atrium interactive architecture map of FreshMart Commerce (5 layers, 16 modules, 19 directed edges)',
  caption: 'ArchRay 3D Spatial Atrium (5 canonical layers, 16 modules, 19 directed edges) in an offline single-file HTML viewer.',
};

export const COMPARE_I18N_UI = {
  en: {
    toc: 'On this page', faqLabel: 'FAQ', faqHeading: 'Frequently Asked Questions',
    answerLabel: 'Direct Answer · Key Takeaway', relatedHeading: 'Related Guides & Reference',
    readGuide: 'Read guide →', by: 'By David Yin', updated: 'Updated',
    ctaTitle: 'Try ArchRay on your repository in 30 seconds',
    ctaDesc: '100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.',
    ctaInstall: 'Install ArchRay', ctaDemo: 'Open Live Sandbox',
  },
  zh: {
    toc: '本页目录', faqLabel: '常见问题', faqHeading: '常见问题',
    answerLabel: '核心结论 · 速览', relatedHeading: '继续阅读相关指南',
    readGuide: '查看详情 →', by: '作者：David Yin', updated: '更新于',
    ctaTitle: '30 秒装入你的仓库实测',
    ctaDesc: '纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。',
    ctaInstall: '获取安装命令', ctaDemo: '体验 3D 沙盒',
  },
  ja: {
    toc: '目次', faqLabel: 'FAQ', faqHeading: 'よくある質問',
    answerLabel: '結論サマリー', relatedHeading: '関連ページ',
    readGuide: '開く →', by: '作者：David Yin', updated: '更新日',
    ctaTitle: '30秒でリポジトリに導入して比較する',
    ctaDesc: 'ソース送信ゼロのローカル CLI と単一オフライン HTML。Claude Code・Cursor・Codex に対応。',
    ctaInstall: '導入手順を見る', ctaDemo: '3D サンドボックス',
  },
  ko: {
    toc: '목차', faqLabel: 'FAQ', faqHeading: '자주 묻는 질문',
    answerLabel: '핵심 요약', relatedHeading: '관련 페이지',
    readGuide: '보기 →', by: '작성자: David Yin', updated: '업데이트',
    ctaTitle: '30초 만에 저장소에 설치해 비교하기',
    ctaDesc: '소스 업로드 없는 100% 로컬 CLI 및 단일 오프라인 HTML. Claude Code, Cursor, Codex 지원.',
    ctaInstall: '설치 명령 보기', ctaDemo: '3D 샌드박스',
  },
  de: {
    toc: 'Inhalt', faqLabel: 'FAQ', faqHeading: 'Häufige Fragen',
    answerLabel: 'Kurzantwort · Überblick', relatedHeading: 'Weiterführende Seiten',
    readGuide: 'Öffnen →', by: 'Von David Yin', updated: 'Aktualisiert',
    ctaTitle: 'ArchRay in 30 Sekunden lokal testen',
    ctaDesc: '100 % lokale CLI und Offline-HTML ohne Upload für Claude Code, Cursor, Antigravity, Pi und Codex.',
    ctaInstall: 'Installation', ctaDemo: 'Live-Sandbox',
  },
  es: {
    toc: 'En esta página', faqLabel: 'FAQ', faqHeading: 'Preguntas frecuentes',
    answerLabel: 'Respuesta Directa', relatedHeading: 'Páginas relacionadas',
    readGuide: 'Abrir →', by: 'Por David Yin', updated: 'Actualizado',
    ctaTitle: 'Prueba ArchRay en tu repositorio en 30 segundos',
    ctaDesc: 'CLI 100 % local y HTML offline sin subir código para Claude Code, Cursor, Antigravity, Pi y Codex.',
    ctaInstall: 'Ver instalación', ctaDemo: 'Sandbox en vivo',
  },
};

const COMPARE_UPDATED = '2026-12-24';

export const EXTRA_COMPARE_PAGES = [
  {
    langKey: 'ja',
    lang: 'ja',
    rel: '/ja/compare/mermaid-structurizr-eraser/',
    pairKey: 'compare',
    kind: 'article',
    section: 'ツール比較',
    keywords: 'ArchRay Mermaid 比較, Structurizr 比較, Eraser 比較, コードベース可視化ツール比較',
    datePublished: FIRST_PUBLISHED,
    dateModified: COMPARE_UPDATED,
    title: 'ArchRay vs Mermaid・Structurizr・Eraser 比較ガイド',
    description: 'ArchRay・Mermaid・Structurizr・Eraser・Excalidrawを比較。7,712ファイル196msのELKレイアウト、66%脆弱性ノイズ削減、完全ローカル実行と$0 MIT / Pro $19月額プラン。',
    h1: 'ArchRay vs Mermaid・Structurizr・Eraser',
    lead: '設計図は用途によって適したツールが異なります。軽量なテキスト図、手動 C4 統治、ホワイトボード、そして実ソース検証済みマップの使い分けを整理します。',
    tldr: 'エンジニアリング用途別の選択基準：PR 内の 5 ステップ図が必要 -> Mermaid を選択。厳格な手動 C4 DSL 統治が必要 -> Structurizr を選択。クラウド AI ホワイトボードが必要 -> Eraser を選択。コード前の自由手描きが必要 -> Excalidraw を選択。実ソースの検証（calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層を 196ms の決定的 ELK ローカルレイアウトで生成）、ソース送信ゼロの単一 HTML、依存脆弱性ノイズ 66% 削減（5,025 依存 -> 710 OSV 検出 -> 到達可能 P0 9 件）、Open-Core 価格（$0 MIT ローカル永続無料、Pro $19/月 または $149/年）が必要 -> ArchRay を選択。',
    crumbs: [
      { label: 'ホーム', href: '/ja/' },
      { label: 'ガイド', href: '/ja/guides/' },
      { label: 'Mermaid・Structurizr 比較' },
    ],
    blocks: [
      {
        id: 'matrix',
        heading: '機能比較マトリクス',
        paragraphs: [
          'ArchRay は AI コーディングエージェントによる実ソースの読み取り（.archray/graph.json 出力）と、ELK による決定的ローカル座標計算を完全に分離します。',
        ],
        figure: FIG_3D_EN,
        table: {
          caption: `ArchRay v${VERSION} と Mermaid、Structurizr DSL、Eraser、Excalidraw の比較。`,
          headers: ['比較項目', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['ソース根拠', { text: 'sourcePaths と file:line 根拠を強制記録', strong: true }, '手動テキスト（コード非連動）', '手動 DSL 定義', 'プロンプトまたはクラウド解析', '手動図形'],
            ['大規模リポ実測', { text: 'calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層 · 196ms ELK', strong: true }, '15 ノード超で交差・崩れやすい', 'ビューごとに手動または自動配置', 'クラウド配置エンジン', '手動ドラッグ整列'],
            ['AI ホスト連携', { text: '5 大宿主ネイティブ対応（/archray・$archray）', strong: true }, '汎用テキスト出力', '外部スクリプト変換が必要', 'Web UI / IDE 拡張', '手動または個別プラグイン'],
            ['レイヤー切替', { text: 'L0–L9 単層・複数組み合わせ＋1ホップ表示', strong: true }, '複数コードブロックに分割', 'DSL 内でスコープ事前定義', '単一平面キャンバス', '手動レイヤー分け'],
            ['依存脆弱性トリアージ', { text: '66% ノイズ削減：5,025 依存 -> 710 OSV -> 到達可能 P0 9 件', strong: true }, 'なし', 'なし', 'なし', 'なし'],
            ['オフライン性と機密', { text: 'ソース送信ゼロ · 単一 HTML (file:// 実行)', strong: true }, 'Markdown / CLI でローカル表示', 'ローカル Docker またはクラウド', 'SaaS サーバー必須', 'ローカルまたは Web 保存'],
            ['価格とライセンス', { text: '$0 MIT ローカル永続無料 · Pro $19/月 ($149/年)', strong: true }, 'MIT オープンソース', 'Apache 2.0 DSL / クラウド有料', 'SaaS サブスク制', 'OSS / 有料プラン'],
          ],
        },
      },
      {
        id: 'scenario-routing',
        heading: 'エンジニアリング用途別の明確な選び方',
        paragraphs: [
          'コードの有無や管理方針に応じて、最適なツールを次のように切り分けられます。',
        ],
        bullets: [
          'PR や README に 5 ステップの軽量シーケンス図を埋め込みたい -> Mermaid を選択。',
          '企業全体で厳格な手動 C4 DSL 統治モデルを維持したい -> Structurizr を選択。',
          'チームでクラウド上の AI ホワイトボード共有を行いたい -> Eraser を選択。',
          'ソースコードが存在しない初期構想を手描きしたい -> Excalidraw を選択。',
          'Java/CI で .puml や UML 仕様書を維持したい -> PlantUML を選択。宣言的なテキスト図を CLI で出力したい -> D2 を選択。長期運用用の SaaS C4 カタログが欲しい -> IcePanel を選択。',
          '実コード検証済みマップ（calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層、196ms 決定的 ELK ローカルレイアウト）、ソース送信ゼロの単一オフライン HTML、依存脆弱性 66% ノイズ削減（5,025 依存 -> 710 OSV 検出 -> 到達可能 P0 9 件）、Open-Core 定価（$0 MIT ローカル永続無料、Pro $19/月 または $149/年）が必要 -> ArchRay を選択。',
        ],
      },
      {
        id: 'install-switch',
        heading: '30秒でリポジトリに導入して試す',
        paragraphs: [
          'アプリケーションのソースを一切変更せず .archray/tool 内にローカル導入できます。',
        ],
        code: {
          label: '全 AI 宿主対応インストールとレイヤースライス例',
          body: `${INSTALL_CMD_BASE}all\n# AI セッション内で実行：\n/archray\n# レイヤーを指定してオフライン再描画：\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`,
        },
      },
    ],
    faqs: [
      {
        q: 'Markdown の PR レビューで Mermaid を完全に置き換えるものですか？',
        a: '役割が補完関係にあります。数行のシーケンス図は Mermaid のまま残し、サービス全体の依存関係や移行計画のレビューには ArchRay の全景 PNG エクスポートや単一 HTML を添付するのが効果的です。',
      },
      {
        q: 'Structurizr のような階層ドリルダウンは可能ですか？',
        a: 'はい。Graph v2 の parent フィールドにより子モジュールを自動グループ化し、俯瞰ズームでは +N バッジに折りたたんで詳細確認時に展開できます。',
      },
      {
        q: 'ソースコードが外部サーバーに送信されることはありませんか？',
        a: 'ありません。ローカルの CLI と 3D/2D ビューアは 100% オフライン（file://）で動作し、Pro ガードを有効化した場合も公開パッケージ名とバージョンのみが送信されます。',
      },
      {
        q: 'ArchRay の無料範囲と Pro の価格を教えてください。',
        a: 'ローカル CLI（18 の AI/MCP/RLS ルール）、3D/2D ビューア、健全性評価、Stdio MCP は MIT ライセンスで社内商用も $0 永続無料です。PR 自動ゲート・最新クラウド脅威フィード・署名付き監査レポートは Pro $19/月（年額 $149・いつでも解約可）または Team $39/月（年額 $299・最大 25 リポ）で利用できます。',
      },
    ],
    relatedLinks: [
      { label: 'ArchRay ガイド一覧', href: '/ja/guides/' },
      { label: 'セキュリティ更新アドバイザリ', href: '/ja/advisories/' },
      { label: 'ArchRay Pro プラン', href: '/ja/pro/' },
      { label: 'ライブ 3D サンドボックス', href: '/demo' },
    ],
  },
  {
    langKey: 'ko',
    lang: 'ko',
    rel: '/ko/compare/mermaid-structurizr-eraser/',
    pairKey: 'compare',
    kind: 'article',
    section: '도구 비교',
    keywords: 'ArchRay Mermaid 비교, Structurizr 비교, Eraser 비교, 아키텍처 다이어그램 도구 비교',
    datePublished: FIRST_PUBLISHED,
    dateModified: COMPARE_UPDATED,
    title: 'ArchRay vs Mermaid, Structurizr, Eraser 비교 가이드',
    description: 'ArchRay, Mermaid, Structurizr, Eraser, Excalidraw 비교: 7,712개 파일 196ms ELK 레이아웃, 66% 오탐 필터링, 소스 무업로드 오프라인 HTML 및 $0 MIT / Pro 월 $19 요금.',
    h1: 'ArchRay vs Mermaid, Structurizr & Eraser',
    lead: '다이어그램 도구는 용도에 따라 장점이 다릅니다. 가벼운 문서 흐름도, 수동 C4 거버넌스, 화이트보드, 그리고 실제 소스 기반 오프라인 맵의 명확한 기준을 정리합니다.',
    tldr: '명확한 엔지니어링 시나리오별 선택: PR이나 README에 간단한 시퀀스 다이어그램이 필요 -> Mermaid 선택. 엄격한 수동 C4 DSL 거버넌스가 필요 -> Structurizr 선택. 클라우드 AI 화이트보드 협업이 필요 -> Eraser 선택. 코드 없이 자유 손그림 스케치가 필요 -> Excalidraw 선택. AI 코딩 에이전트가 실제 소스를 검증(calcom/cal.com 7,712개 추적 파일 -> 33개 모듈 / 75개 간선 / 7계층, 196ms 결정론적 ELK 로컬 레이아웃)하고, 소스 업로드 없는 오프라인 단일 HTML을 만들며, 의존성 취약점 오탐 66%를 걸러내고(5,025개 의존성 -> 710개 원본 OSV -> 도달 가능 P0 9건), Open-Core 요금($0 MIT 로컬 영구 무료, Pro 월 $19 / 연 $149)을 원함 -> ArchRay 선택.',
    crumbs: [
      { label: '홈', href: '/ko/' },
      { label: '가이드', href: '/ko/guides/' },
      { label: 'Mermaid / Structurizr 비교' },
    ],
    blocks: [
      {
        id: 'matrix',
        heading: '핵심 기능 비교 매트릭스',
        paragraphs: [
          'ArchRay는 AI 코딩 에이전트의 소스 검증(.archray/graph.json 생성)과 ELK 기반 결정론적 로컬 좌표 계산을 분리하여 15개 이상의 노드가 있는 저장소에서도 선 꼬임 없이 출력합니다.',
        ],
        figure: FIG_3D_EN,
        table: {
          caption: `ArchRay v${VERSION}, Mermaid, Structurizr DSL, Eraser, Excalidraw 기능 비교.`,
          headers: ['비교 항목', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['소스 코드 근거', { text: 'sourcePaths 및 file:line 검증 기록', strong: true }, '수동 텍스트(코드 비연동)', '수동 DSL 작성', '프롬프트/클라우드 추론', '수동 도형'],
            ['대규모 모노레포 실측', { text: 'calcom/cal.com 7,712 파일 -> 33 모듈 / 75 간선 / 7계층 · 196ms ELK', strong: true }, '15개 노드 초과 시 얽힘 발생', '뷰별 수동/자동 배치', '클라우드 레이아웃 엔진', '수동 드래그 정렬'],
            ['AI 호스트 통합', { text: '5대 코딩 호스트 네이티브(/archray, $archray)', strong: true }, '일반 텍스트 생성', '외부 DSL 변환 필요', '웹 UI / IDE 플러그인', '수동 또는 개별 플러그인'],
            ['계층 필터링', { text: 'L0–L9 단일/조합 슬라이스 + 1홉 컨텍스트', strong: true }, '파일 분리 필요', 'DSL 뷰 스코프 정의', '단일 평면 캔버스', '수동 페이지/레이어'],
            ['취약점 노이즈 필터링', { text: '66% 오탐 제거: 5,025 의존성 -> 710 OSV -> 도달 가능 P0 9건', strong: true }, '없음', '없음', '없음', '없음'],
            ['오프라인 프라이버시', { text: '소스 업로드 제로 · 단일 HTML (file://)', strong: true }, 'Markdown / CLI 로컬 실행', '로컬 Docker 또는 클라우드', 'SaaS 서버 필수', '로컬 또는 웹 저장소'],
            ['Open-Core 요금제', { text: '$0 MIT 로컬 영구 무료 · Pro 월 $19 ($149/년)', strong: true }, 'MIT 오픈 소스', 'Apache 2.0 DSL / 클라우드 유료', '유료 SaaS 구독', '오픈 소스 / 부분 유료'],
          ],
        },
      },
      {
        id: 'scenario-routing',
        heading: '엔지니어링 시나리오별 선택 기준',
        paragraphs: [
          '현재 팀이 가진 입력 데이터와 배포 제약에 맞춰 도구를 선택할 수 있습니다.',
        ],
        bullets: [
          'PR 설명이나 README에 5단계 시퀀스 다이어그램이 필요 -> Mermaid 선택.',
          '엔터프라이즈 차원의 수동 C4 모델 거버넌스가 필요 -> Structurizr 선택.',
          '클라우드 AI 화이트보드 협업 세션이 필요 -> Eraser 선택.',
          '소스 코드가 없는 초기 아이디어 스케치가 필요 -> Excalidraw 선택.',
          'CI 문서 파이프라인에서 .puml UML 명세가 필요 -> PlantUML 선택. 선언형 텍스트 다이어그램 CLI 출력이 필요 -> D2 선택. 장기 관리형 SaaS C4 카탈로그가 필요 -> IcePanel 선택.',
          '실제 저장소 소스 기반 3D/2D 맵(7,712개 추적 파일 -> 33개 모듈 / 75개 간선 / 7계층, 196ms 결정론적 ELK 로컬 레이아웃), 소스 업로드 없는 오프라인 단일 HTML, 의존성 오탐 66% 제거(5,025개 의존성 -> 710개 원본 OSV -> 도달 가능 P0 9건), Open-Core 요금($0 MIT 로컬 영구 무료, Pro 월 $19 / 연 $149)이 필요 -> ArchRay 선택.',
        ],
      },
      {
        id: 'install-switch',
        heading: '30초 만에 저장소에서 직접 비교하기',
        paragraphs: [
          '비즈니스 소스를 수정하지 않고 .archray/tool 디렉터리에 격리 설치할 수 있습니다.',
        ],
        code: {
          label: '전체 호스트 설치 및 계층별 재렌더링 명령',
          body: `${INSTALL_CMD_BASE}all\n# 새 AI 세션에서 실행:\n/archray\n# 초기 생성 후 특정 계층만 오프라인 슬라이스:\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`,
        },
      },
    ],
    faqs: [
      {
        q: 'Markdown PR에서 Mermaid를 완전히 대체하나요?',
        a: '서로 보완 관계입니다. 간단한 PR 인라인 시퀀스 흐름은 Mermaid로 두고, 전체 서비스 구조나 마이그레이션 영향 반경을 리뷰할 때 ArchRay PNG 또는 단일 HTML을 첨부하는 것이 좋습니다.',
      },
      {
        q: 'Structurizr처럼 계층형 C4 드릴다운을 지원하나요?',
        a: '네. Graph v2의 parent 속성을 통해 복잡한 도메인을 계층화하며 전체 보기에서는 +N 배지로 접어 두고 필요할 때 펼쳐 볼 수 있습니다.',
      },
      {
        q: '소스 코드가 외부 서버로 업로드되나요?',
        a: '절대 업로드되지 않습니다. 로컬 CLI와 3D/2D 뷰어는 100% 오프라인(file://)으로 동작하며, Pro 가드 선택 시에도 공개 패키지명과 버전만 동기화됩니다.',
      },
      {
        q: '무료 MIT 버전과 Pro 유료 플랜의 경계는 어떻게 되나요?',
        a: '로컬 CLI(18개 AI/MCP/RLS 규칙), 3D/2D 뷰어, 헬스 점수, Stdio MCP는 MIT 라이선스로 기업 내부 상업적 사용이 $0 영구 무료입니다. PR 자동 게이트, 최신 클라우드 위협 인텔 및 서명된 감사 보고서는 Pro 월 $19(연 $149, 언제든 해지 가능) 또는 Team 월 $39(연 $299, 최대 25개 저장소)입니다.',
      },
    ],
    relatedLinks: [
      { label: 'ArchRay 가이드 허브', href: '/ko/guides/' },
      { label: '보안 인텔리전스', href: '/ko/advisories/' },
      { label: 'ArchRay Pro 요금제', href: '/ko/pro/' },
      { label: '라이브 3D 샌드박스', href: '/demo' },
    ],
  },
  {
    langKey: 'de',
    lang: 'de',
    rel: '/de/compare/mermaid-structurizr-eraser/',
    pairKey: 'compare',
    kind: 'article',
    section: 'Tool-Vergleich',
    keywords: 'ArchRay vs Mermaid, Structurizr Vergleich, Eraser Alternative, Architekturdiagramm aus Code',
    datePublished: FIRST_PUBLISHED,
    dateModified: COMPARE_UPDATED,
    title: 'ArchRay vs Mermaid, Structurizr & Eraser (Vergleich)',
    description: 'ArchRay vs Mermaid, Structurizr, Eraser & Excalidraw: 7.712 Dateien in 196ms ELK, 66 % CVE-Filterung, Offline-HTML ohne Upload und $0 MIT / Pro $19/Mo.',
    h1: 'ArchRay vs Mermaid, Structurizr & Eraser',
    lead: 'Jedes Diagramm-Tool löst einen anderen Schritt im Engineering-Alltag: kompakte PR-Skizzen, formale C4-Governance, freies Whiteboarding oder quellcodegeprüfte Karten.',
    tldr: 'Wählen Sie nach klarem Szenario: Kurze Inline-Sequenzdiagramme in PRs benötigt -> Mermaid wählen. Strenge manuelle C4-DSL-Governance benötigt -> Structurizr wählen. Cloud-Whiteboarding mit Team benötigt -> Eraser wählen. Freihand-Skizzen vor dem ersten Code benötigt -> Excalidraw wählen. Codegeprüfte 3D/2D-Karten direkt vom KI-Agenten (calcom/cal.com 7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer in 196ms ELK lokal), Offline-HTML ohne Quellcode-Upload, 66 % weniger Dependency-Rauschen (5.025 Abhängigkeiten -> 710 OSV-Treffer -> 9 erreichbare P0) und Open-Core-Preise ($0 MIT lokal dauerhaft gratis, Pro $19/Mo oder $149/Jahr) benötigt -> ArchRay wählen.',
    crumbs: [
      { label: 'Start', href: '/de/' },
      { label: 'Leitfäden', href: '/de/guides/' },
      { label: 'Mermaid & Structurizr Vergleich' },
    ],
    blocks: [
      {
        id: 'matrix',
        heading: 'Funktionsmatrix im Direktvergleich',
        paragraphs: [
          'ArchRay trennt die semantische Code-Analyse im KI-Coding-Agenten (.archray/graph.json) sauber vom deterministischen ELK-Layout im lokalen Browser und CLI (196ms auf einem 7.712-Dateien-Monorepo).',
        ],
        figure: FIG_3D_EN,
        table: {
          caption: `Vergleich von ArchRay v${VERSION}, Mermaid, Structurizr DSL, Eraser und Excalidraw.`,
          headers: ['Kriterium', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['Code-Nachweise', { text: 'Verifizierte sourcePaths & file:line in graph.json', strong: true }, 'Manueller Text ohne Code-Bindung', 'Manuelle DSL-Modelle', 'Prompt-basiert / Cloud', 'Manuelle Formen'],
            ['Monorepo-Messwert', { text: 'calcom/cal.com: 7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer · 196ms ELK', strong: true }, 'Verheddert sich ab ca. 15 Knoten', 'Pro View manuell/auto', 'Cloud-Layout-Engine', 'Manuelles Ausrichten'],
            ['AI-Host-Integration', { text: 'Nativ für 5 Coding-Hosts (/archray & $archray)', strong: true }, 'Generischer Text-Output', 'Externe Skripte nötig', 'Web-UI / IDE-Plugin', 'Manuell oder Plugins'],
            ['Layer-Slicing', { text: 'L0–L9 Einzellayer & Kombis + 1-Hop-Kontext', strong: true }, 'Getrennte Codeblöcke', 'Explizite DSL-Views', 'Flache Leinwand', 'Manuelle Ebenen'],
            ['Dependency-Risikofilter', { text: '66 % Rauschen gefiltert: 5.025 -> 710 OSV -> 9 erreichbare P0', strong: true }, 'Keine', 'Keine', 'Keine', 'Keine'],
            ['Offline-Datenschutz', { text: 'Kein Quellcode-Upload · Offline-HTML (file://)', strong: true }, 'Lokal via Markdown / CLI', 'Lokaler Docker oder Cloud', 'SaaS-Server Pflicht', 'Lokal oder Web-Storage'],
            ['Open-Core-Preise', { text: '$0 MIT lokal dauerhaft gratis · Pro $19/Mo ($149/Jahr)', strong: true }, 'MIT Open Source', 'Apache 2.0 DSL / Cloud kostenpflichtig', 'Freemium SaaS-Abo', 'OSS / Freemium'],
          ],
        },
      },
      {
        id: 'scenario-routing',
        heading: 'Entscheidung nach konkretem Engineering-Szenario',
        paragraphs: [
          'Statt auf vage Rankings zu setzen, entscheidet der reale Workflow im Team:',
        ],
        bullets: [
          'Kompakte 5-Schritt-Sequenzdiagramme direkt in PRs oder READMEs benötigt -> Mermaid wählen.',
          'Unternehmensweite manuelle C4-Governance per DSL benötigt -> Structurizr wählen.',
          'Cloud-Whiteboarding im Browser benötigt -> Eraser wählen.',
          'Freie Ideenskizzen ohne existierenden Code benötigt -> Excalidraw wählen.',
          'Gepflegte .puml- oder UML-Spezifikationen in Java/CI-Pipelines benötigt -> PlantUML wählen. Deklarative Textdiagramme per Go-CLI benötigt -> D2 wählen. Gehostetes Multi-Team-C4-Portal benötigt -> IcePanel wählen.',
          'Quellcodegeprüfte 3D/2D-Karten aus echten Repos (7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer, 196ms deterministisches ELK-Layout), Offline-HTML ohne Upload, 66 % weniger Dependency-Fehlalarme (5.025 -> 710 OSV -> 9 erreichbare P0) und Open-Core-Preise ($0 MIT lokal dauerhaft gratis, Pro $19/Mo oder $149/Jahr) benötigt -> ArchRay wählen.',
        ],
      },
      {
        id: 'install-switch',
        heading: 'In 30 Sekunden im eigenen Repository testen',
        paragraphs: [
          'Alle Dateien liegen isoliert in .archray/tool und berühren keinen produktiven Quellcode.',
        ],
        code: {
          label: 'Installation und Offline-Layer-Slicing',
          body: `${INSTALL_CMD_BASE}all\n# In einer frischen AI-Session:\n/archray\n# Layer lokal ohne Token-Verbrauch filtern:\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`,
        },
      },
    ],
    faqs: [
      {
        q: 'Ersetzt ArchRay Mermaid in Markdown Pull Requests?',
        a: 'Beide ergänzen sich ideal: Nutzen Sie Mermaid für kleine 5-Zeilen-Sequenzen im PR und exportieren Sie mit ArchRay vollständige PNGs oder Offline-HTMLs für System-Reviews.',
      },
      {
        q: 'Unterstützt ArchRay hierarchische C4-Gruppierung wie Structurizr?',
        a: 'Ja. Graph v2 modelliert über parent-Referenzen verschachtelte Subpackages, die in der Übersicht sauber als +N-Badges einklappen.',
      },
      {
        q: 'Werden Quellcode oder Secrets hochgeladen?',
        a: 'Niemals. Alle Architekturkarten und Health Scores entstehen zu 100 % lokal; auch bei Guard-Sync bleiben Code, Pfade und Secrets strikt auf Ihrem Rechner.',
      },
      {
        q: 'Wie sieht das Open-Core-Preismodell genau aus?',
        a: 'CLI (18 KI/MCP/RLS-Regeln), 3D/2D-Viewer, Health Score und lokales Stdio-MCP sind MIT-lizenziert und intern dauerhaft $0 gratis. Pro kostet $19/Mo ($149/Jahr, jederzeit kündbar) und Team $39/Mo ($299/Jahr, bis 25 Repos).',
      },
    ],
    relatedLinks: [
      { label: 'ArchRay Leitfäden', href: '/de/guides/' },
      { label: 'Sicherheits-Advisories', href: '/de/advisories/' },
      { label: 'ArchRay Pro & Preise', href: '/de/pro/' },
      { label: 'Live-3D-Sandbox', href: '/demo' },
    ],
  },
  {
    langKey: 'es',
    lang: 'es',
    rel: '/es/compare/mermaid-structurizr-eraser/',
    pairKey: 'compare',
    kind: 'article',
    section: 'Comparativas',
    keywords: 'ArchRay vs Mermaid, Structurizr comparación, Eraser alternativa, mapas de arquitectura desde código',
    datePublished: FIRST_PUBLISHED,
    dateModified: COMPARE_UPDATED,
    title: 'ArchRay vs Mermaid, Structurizr y Eraser (Comparativa)',
    description: 'Compara ArchRay, Mermaid, Structurizr, Eraser y Excalidraw: 7.712 archivos en 196ms ELK, 66 % menos ruido CVE, HTML offline sin subidas y $0 MIT / Pro $19/mes.',
    h1: 'ArchRay vs Mermaid, Structurizr y Eraser',
    lead: 'Cada herramienta destaca en una etapa distinta: bocetos rápidos en Markdown, gobernanza C4 manual, pizarras libres o mapas verificados desde código fuente real.',
    tldr: 'Elige según tu escenario: Necesitas flujos de secuencia breves en PR o README -> Elige Mermaid. Necesitas modelos C4 formales mantenidos a mano -> Elige Structurizr. Necesitas pizarra IA en la nube -> Elige Eraser. Necesitas bocetos libres antes de escribir código -> Elige Excalidraw. Necesitas mapas 3D/2D verificados desde código real (calcom/cal.com 7.712 archivos rastreados -> 33 módulos / 75 aristas / 7 capas en 196ms layout ELK local), HTML offline sin subir código, filtrar 66 % del ruido de dependencias (5.025 dependencias -> 710 OSV brutos -> 9 P0 alcanzables) y precios Open-Core ($0 MIT local gratis para siempre, Pro $19/mes o $149/año) -> Elige ArchRay.',
    crumbs: [
      { label: 'Inicio', href: '/es/' },
      { label: 'Guías', href: '/es/guides/' },
      { label: 'Comparativa Mermaid / Structurizr' },
    ],
    blocks: [
      {
        id: 'matrix',
        heading: 'Matriz comparativa de capacidades',
        paragraphs: [
          'ArchRay separa la lectura semántica realizada por tu agente de IA (.archray/graph.json) del cálculo geométrico determinista con ELK en local (196ms en monorepos de 7.712 archivos).',
        ],
        figure: FIG_3D_EN,
        table: {
          caption: `Comparativa entre ArchRay v${VERSION}, Mermaid, Structurizr DSL, Eraser y Excalidraw.`,
          headers: ['Capacidad', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['Evidencia en código', { text: 'sourcePaths y citas file:line en graph.json', strong: true }, 'Texto manual sin enlace real', 'Declaraciones DSL manuales', 'Inferencia por prompt / nube', 'Formas manuales'],
            ['Escala verificada', { text: 'calcom/cal.com: 7.712 archivos -> 33 módulos / 75 aristas / 7 capas · 196ms ELK', strong: true }, 'Se enreda tras >15 nodos', 'Manual o auto por vista', 'Motor en la nube', 'Arrastre manual'],
            ['Integración IA', { text: 'Nativo en 5 hosts (/archray y $archray)', strong: true }, 'Texto genérico', 'Scripts externos', 'UI web / extensión IDE', 'Manual o plugins sueltos'],
            ['Filtro por capas', { text: 'L0–L9 y combinaciones + 1 salto', strong: true }, 'Archivos separados', 'Vistas explícitas en DSL', 'Lienzo plano único', 'Páginas manuales'],
            ['Triaje de dependencias', { text: '66 % menos ruido: 5.025 deps -> 710 OSV -> 9 P0 alcanzables', strong: true }, 'Ninguno', 'Ninguno', 'Ninguno', 'Ninguno'],
            ['Privacidad offline', { text: 'Sin subir código · HTML único offline (file://)', strong: true }, 'Local vía Markdown / CLI', 'Docker local o nube', 'Servidor SaaS obligatorio', 'Archivo local o nube'],
            ['Precios Open-Core', { text: '$0 MIT local gratis siempre · Pro $19/mes ($149/año)', strong: true }, 'MIT Open Source', 'Apache 2.0 DSL / Cloud de pago', 'Suscripción SaaS', 'OSS / freemium'],
          ],
        },
      },
      {
        id: 'scenario-routing',
        heading: 'Elige según tu escenario concreto de ingeniería',
        paragraphs: [
          'En lugar de depender de rankings arbitrarios, selecciona la herramienta que encaja con tu flujo real:',
        ],
        bullets: [
          'Necesitas un diagrama de secuencia de 5 pasos dentro de un PR o README -> Elige Mermaid.',
          'Necesitas gobernanza C4 manual mantenida en DSL por arquitectos -> Elige Structurizr.',
          'Necesitas sesiones de pizarra colaborativa en la nube -> Elige Eraser.',
          'Necesitas bocetar ideas a mano alzada cuando aún no hay código -> Elige Excalidraw.',
          'Necesitas diagramas .puml o UML en pipelines Java/CI -> Elige PlantUML. Necesitas diagramas declarativos escritos a mano por CLI -> Elige D2. Necesitas un catálogo C4 alojado para varios equipos -> Elige IcePanel.',
          'Necesitas mapas 3D/2D verificados desde código real (7.712 archivos -> 33 módulos / 75 aristas / 7 capas, 196ms ELK determinista local), HTML único offline sin subir código, reducir 66 % de falsos positivos CVE (5.025 dependencias -> 710 OSV -> 9 P0 alcanzables) y precios Open-Core ($0 MIT local gratis siempre, Pro $19/mes o $149/año) -> Elige ArchRay.',
        ],
      },
      {
        id: 'install-switch',
        heading: 'Pruébalo en tu propio repositorio en 30 segundos',
        paragraphs: [
          'Se instala de forma aislada dentro de .archray/tool sin tocar tu código fuente.',
        ],
        code: {
          label: 'Instalación multihost y filtrado local por capas',
          body: `${INSTALL_CMD_BASE}all\n# En una sesión nueva de tu agente IA:\n/archray\n# Filtra capas offline sin gastar tokens:\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`,
        },
      },
    ],
    faqs: [
      {
        q: '¿Sustituye ArchRay a Mermaid dentro de los Pull Requests en Markdown?',
        a: 'Son complementarios: mantén Mermaid para pequeños flujos inline y adjunta un PNG o HTML único de ArchRay cuando revises la arquitectura completa o planes de migración.',
      },
      {
        q: '¿Soporta ArchRay agrupación jerárquica C4 como Structurizr?',
        a: 'Sí. Graph v2 agrupa submódulos mediante referencias parent y los contrae automáticamente como insignias +N en vista general.',
      },
      {
        q: '¿Se sube mi código fuente o mis secretos a algún servidor?',
        a: 'Nunca. Todo el análisis y generación HTML ocurre localmente sobre file://; incluso el modo Guard solo sincroniza nombres y versiones públicas.',
      },
      {
        q: '¿Cuál es el límite gratuito frente a Pro?',
        a: 'La CLI (18 reglas AI/MCP/RLS), visor 3D/2D, Health Score y Stdio MCP tienen licencia MIT y son $0 gratis para uso comercial interno. Pro cuesta $19/mes ($149/año, cancelable en cualquier momento) y Team $39/mes ($299/año, hasta 25 repos).',
      },
    ],
    relatedLinks: [
      { label: 'Guías de ArchRay', href: '/es/guides/' },
      { label: 'Avisos de seguridad', href: '/es/advisories/' },
      { label: 'Planes ArchRay Pro', href: '/es/pro/' },
      { label: 'Sandbox 3D en vivo', href: '/demo' },
    ],
  },
];
