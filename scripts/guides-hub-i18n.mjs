/**
 * Localized Guides Hub definitions for ja / ko / de / es.
 * Keeps chrome, headings, filters and all 14 card summaries native while
 * tagging linked deep-article pages with an honest `EN` pill.
 */
import { LASTMOD } from './guides-data.mjs';

export const HUB_UI = {
  en: {
    eyebrow: 'Documentation & Playbooks',
    by: 'By David Yin', updated: 'Updated', sandbox: 'Open 3D Sandbox ↗',
    summaryLabel: 'Direct Summary · Key Takeaway', direct: 'Direct resources: ',
    read: 'Read →', all: 'All', core: 'Core & AI hosts', security: 'Security & guard',
    comparison: 'Comparisons', release: 'Specs & releases',
    catLabels: { core: 'Core architecture', security: 'Security', comparison: 'Comparison', release: 'Specs & releases' },
  },
  zh: {
    eyebrow: '指南与架构参考',
    by: '作者：David Yin', updated: '更新于', sandbox: '打开 3D 沙盒 ↗',
    summaryLabel: '核心概要 · 速览', direct: '直达资源：',
    read: '阅读 →', all: '全部', core: '核心架构与 AI 宿主', security: '安全升级与持续守护',
    comparison: '工具对比', release: '规范与版本',
    catLabels: { core: '核心架构', security: '安全升级', comparison: '工具对比', release: '规范与版本' },
  },
  ja: {
    eyebrow: 'ドキュメントと実践ガイド',
    by: '作者：David Yin', updated: '更新日', sandbox: '3D サンドボックスを開く ↗',
    summaryLabel: '要点サマリー', direct: '関連リソース：',
    read: '読む →', all: 'すべて', core: 'コアと AI ホスト', security: 'セキュリティと監視',
    comparison: 'ツール比較', release: '仕様とリリース',
    catLabels: { core: 'コア設計', security: 'セキュリティ', comparison: '比較', release: '仕様と履歴' },
  },
  ko: {
    eyebrow: '문서 및 실전 플레이북',
    by: '작성자: David Yin', updated: '업데이트', sandbox: '3D 샌드박스 열기 ↗',
    summaryLabel: '핵심 요약', direct: '바로가기 리소스: ',
    read: '읽기 →', all: '전체', core: '핵심 & AI 호스트', security: '보안 & 지속 가드',
    comparison: '도구 비교', release: '스펙 & 릴리스',
    catLabels: { core: '핵심 아키텍처', security: '보안 업그레이드', comparison: '도구 비교', release: '스펙 및 릴리스' },
  },
  de: {
    eyebrow: 'Dokumentation & Playbooks',
    by: 'Von David Yin', updated: 'Aktualisiert', sandbox: '3D-Sandbox öffnen ↗',
    summaryLabel: 'Kurzfassung · Überblick', direct: 'Direkte Ressourcen: ',
    read: 'Lesen →', all: 'Alle', core: 'Kern & AI-Hosts', security: 'Security & Guard',
    comparison: 'Vergleiche', release: 'Specs & Releases',
    catLabels: { core: 'Kernarchitektur', security: 'Sicherheit', comparison: 'Vergleich', release: 'Specs & Releases' },
  },
  es: {
    eyebrow: 'Documentación y Guías',
    by: 'Por David Yin', updated: 'Actualizado', sandbox: 'Abrir Sandbox 3D ↗',
    summaryLabel: 'Resumen Directo', direct: 'Recursos directos: ',
    read: 'Leer →', all: 'Todos', core: 'Núcleo y Hosts IA', security: 'Seguridad y Guardia',
    comparison: 'Comparativas', release: 'Specs y Versiones',
    catLabels: { core: 'Arquitectura base', security: 'Seguridad', comparison: 'Comparativa', release: 'Specs y versiones' },
  },
};

const RELEASE_TODAY = '2026-12-24';

export const EXTRA_HUBS = [
  {
    langKey: 'ja',
    lang: 'ja',
    rel: '/ja/guides/',
    dateModified: RELEASE_TODAY,
    title: 'ArchRay ガイド — 3D/2D 構成図・AI 宿主設定・ツール比較・脆弱性監査',
    description: 'ArchRay 公式ガイド集：実ソースからの3D/2Dアーキテクチャ可視化、Claude Code・Cursor・MCPセキュリティ監査、Supabase RLS検査、Snyk比較を網羅。',
    h1: 'ArchRay ガイドと技術リファレンス',
    lead: '実ソースコードからのオフライン 3D/2D アーキテクチャ生成、AI コード・MCP サプライチェーン PR セキュリティゲート、ツール比較を体系的に解説。',
    tldr: '全 17 本の実践ガイド（詳細は英語記事へリンク・EN タグ表示）。ローカル CLI（npx -y @archray/cli check）または /ja/ の 3D サンドボックスから 30 秒で始められます。',
    crumbs: [{ label: 'ArchRay', href: '/ja/' }, { label: 'ガイド' }],
    extraLinks: [
      { label: 'ライブ 3D サンドボックス', href: '/demo' },
      { label: 'セキュリティ情報', href: '/ja/advisories/' },
      { label: '商用プラン', href: '/ja/pro/' },
      { label: 'Graph v2 Schema', href: '/schema/v2/graph.json' },
    ],
    sections: [
      {
        cat: 'core',
        heading: 'コアワークフローとオンボーディング',
        rows: [
          { href: '/guides/generate-architecture-diagram-from-codebase/', title: 'コードベースから 3D/2D アーキテクチャ図を生成', desc: 'sourcePaths の根拠付きでオフライン単一 HTML 構成図を生成する手順。', date: LASTMOD },
          { href: '/guides/codebase-onboarding-health-migration/', title: '新規参画・健全性ホットスポット・移行計画', desc: '0–100 スコアと Passport → Clerk の代替移行プロンプトを活用。', date: LASTMOD },
          { href: '/guides/offline-codebase-architecture-audit/', title: 'オフライン構成監査とモノレポ実測ベンチマーク', desc: '7,712 ファイルの cal.com などを 196ms でローカル解析する検証。', date: LASTMOD },
        ],
      },
      {
        cat: 'comparison',
        heading: 'アーキテクチャ図・セキュリティツール比較',
        rows: [
          { href: '/compare/snyk-dependabot-semgrep/', title: 'ArchRay vs Snyk・Dependabot・Semgrep（AI コード & PR セキュリティゲート比較）', desc: '66% CVE ノイズ削減、Supabase RLS 欠落・MCP 汚染検出、ソース送信ゼロ比較。', date: RELEASE_TODAY },
          { href: '/ja/compare/mermaid-structurizr-eraser/', isNative: true, title: 'ArchRay vs Mermaid・Structurizr・Eraser・Draw.io', desc: 'ソース根拠、決定論的 ELK レイアウト、オフライン性の徹底比較。', date: RELEASE_TODAY },
          { href: '/compare/plantuml-d2-icepanel/', title: 'ArchRay vs PlantUML・D2・IcePanel', desc: 'テキスト DSL とクラウド C4 ツールとの適用境界を整理。', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'core',
        heading: 'AI コーディングエージェント実践ガイド',
        rows: [
          { href: '/guides/claude-code-architecture-diagram/', title: 'Claude Code アーキテクチャ図ガイド（/archray）', desc: 'Claude Code に /archray スキルを組み込み L0–L9 スライス出力。', date: LASTMOD },
          { href: '/guides/cursor-codebase-visualization/', title: 'Cursor コードベース可視化ガイド（/archray）', desc: 'MDC ルールとスラッシュコマンドで巨大リポジトリを高速把握。', date: LASTMOD },
          { href: '/guides/codex-pi-antigravity/', title: 'Codex・Pi・Antigravity 統合ガイド', desc: '5大ホスト間の同一グラフ互換と RPC 検証手順を解説。', date: LASTMOD },
        ],
      },
      {
        cat: 'release',
        heading: '仕様・スキーマ・リリース履歴',
        rows: [
          { href: '/guides/architecture-layers-reference/', title: '標準 10 層 (L0–L9)・19 種ノード・Graph v2 リファレンス', desc: '正規化レイヤー、14 種プロトコル、4 視覚テーマの公式仕様。', date: LASTMOD },
          { href: '/changelog/', title: 'ArchRay 更新履歴（v0.8.0）と互換性マトリクス', desc: 'CLI PR セキュリティゲート（18 AI/MCP/RLS ルール）、SARIF 2.1.0、UTF-8 厳格検証。', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'security',
        heading: 'セキュリティ・MCP・継続的ガード',
        rows: [
          { href: '/guides/claude-code-cursor-mcp-security/', title: 'Claude Code・Cursor・MCP サーバーセキュリティ監査（19 OSS リポ実測）', desc: 'SKILL.md ステガノグラフィ、未固定 MCP 依存、漏洩鍵を CI で自動ブロック。', date: RELEASE_TODAY },
          { href: '/guides/supabase-rls-security-audit/', title: 'Supabase RLS 欠落と service_role 露出を CI で防ぐ方法', desc: 'SQL マイグレーション横断で RLS 無効テーブルをデプロイ前に検出。', date: RELEASE_TODAY },
          { href: '/guides/architecture-aware-security-upgrade/', title: 'アーキテクチャ認識セキュリティアップグレード監査', desc: '公開面トリアージで 66% の誤検知を削減し最小安全版を特定。', date: LASTMOD },
          { href: '/guides/local-remote-mcp-setup/', title: 'Local Stdio & Remote HTTP MCP セットアップ', desc: '@archray/mcp と mcp.archray.dev の接続・認証設定。', date: LASTMOD },
          { href: '/guides/ci-sbom-continuous-guard/', title: '5 行 GitHub Action SBOM 継続ガード', desc: 'ソース送信なしで日次 P0 即時通知と週次ダイジェストを受信。', date: LASTMOD },
          { href: '/guides/ai-dependency-upgrade-guardrails/', title: 'AI 依存アップグレード防越境ガードレール', desc: 'git push 禁止・秘密情報保護を含む安全な AI 修復パック設計。', date: LASTMOD },
        ],
      },
    ],
  },
  {
    langKey: 'ko',
    lang: 'ko',
    rel: '/ko/guides/',
    dateModified: RELEASE_TODAY,
    title: 'ArchRay 가이드 — 3D/2D 맵, AI 호스트 연동, 도구 비교 및 보안 감사',
    description: 'ArchRay 공식 가이드 허브: 실제 소스 기반 3D/2D 시각화, Claude Code·Cursor·MCP 보안 게이트, Supabase RLS 감사, Snyk 비교 안내.',
    h1: 'ArchRay 가이드 및 기술 레퍼런스',
    lead: '실제 소스 코드 기반의 오프라인 3D/2D 아키텍처 맵 생성, AI 코드·MCP 공급망 PR 보안 게이트, 다이어그램 및 보안 도구 비교를 정리했습니다.',
    tldr: '총 17개 실전 가이드(상세 문서는 영문 원문으로 연결되며 EN 배지로 표시됩니다). 로컬 CLI(npx -y @archray/cli check)나 /ko/의 3D 샌드박스로 30초 만에 시작해 보세요.',
    crumbs: [{ label: 'ArchRay', href: '/ko/' }, { label: '가이드' }],
    extraLinks: [
      { label: '라이브 3D 샌드박스', href: '/demo' },
      { label: '보안 인텔리전스', href: '/ko/advisories/' },
      { label: '상용 플랜', href: '/ko/pro/' },
      { label: 'Graph v2 Schema', href: '/schema/v2/graph.json' },
    ],
    sections: [
      {
        cat: 'core',
        heading: '핵심 워크플로우 & 온보딩',
        rows: [
          { href: '/guides/generate-architecture-diagram-from-codebase/', title: '코드베이스에서 3D/2D 아키텍처 다이어그램 생성', desc: 'sourcePaths 근거가 연결된 단일 오프라인 HTML 맵 빌드 가이드.', date: LASTMOD },
          { href: '/guides/codebase-onboarding-health-migration/', title: '코드베이스 온보딩, 헬스 핫스팟 및 마이그레이션', desc: '0–100 점수와 Passport → Clerk 대체 프롬프트 활용법.', date: LASTMOD },
          { href: '/guides/offline-codebase-architecture-audit/', title: '오프라인 아키텍처 감사 & 모노레포 벤치마크', desc: '7,712개 파일 규모의 cal.com을 196ms 만에 로컬 분석한 실측 결과.', date: LASTMOD },
        ],
      },
      {
        cat: 'comparison',
        heading: '아키텍처 및 보안 도구 비교',
        rows: [
          { href: '/compare/snyk-dependabot-semgrep/', title: 'ArchRay vs Snyk, Dependabot & Semgrep (AI 코드 PR 보안 게이트 비교)', desc: '66% CVE 노이즈 제거, Supabase RLS 누락 및 MCP 오염 탐지 비교.', date: RELEASE_TODAY },
          { href: '/ko/compare/mermaid-structurizr-eraser/', isNative: true, title: 'ArchRay vs Mermaid, Structurizr, Eraser & Draw.io', desc: '소스 증거, 결정론적 ELK 레이아웃, 오프라인 프라이버시 비교.', date: RELEASE_TODAY },
          { href: '/compare/plantuml-d2-icepanel/', title: 'ArchRay vs PlantUML, D2 & IcePanel', desc: '텍스트 DSL 및 호스팅 C4 모델링 도구와의 적합성 비교.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'core',
        heading: 'AI 코딩 에이전트 플레이북',
        rows: [
          { href: '/guides/claude-code-architecture-diagram/', title: 'Claude Code 아키텍처 다이어그램 가이드 (/archray)', desc: '/archray 스킬 설치 및 L0–L9 계층 슬라이스 출력 방법.', date: LASTMOD },
          { href: '/guides/cursor-codebase-visualization/', title: 'Cursor 코드베이스 시각화 가이드 (/archray)', desc: 'MDC 규칙과 슬래시 명령으로 대형 저장소를 빠르게 파악.', date: LASTMOD },
          { href: '/guides/codex-pi-antigravity/', title: 'Codex, Pi & Antigravity 연동 가이드', desc: '5대 호스트 간 동일 그래프 호환성 및 검증 방법.', date: LASTMOD },
        ],
      },
      {
        cat: 'release',
        heading: '스펙, 스키마 & 릴리스 내역',
        rows: [
          { href: '/guides/architecture-layers-reference/', title: '표준 10계층(L0–L9), 19종 노드 & Graph v2 레퍼런스', desc: '계층 분류, 14종 프로토콜, 4가지 시각 스타일 공식 명세.', date: LASTMOD },
          { href: '/changelog/', title: 'ArchRay 변경 내역 (v0.8.0) & 호스트 호환성', desc: 'CLI PR 보안 게이트(18개 AI/MCP/RLS 규칙), SARIF 2.1.0 및 UTF-8 검증.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'security',
        heading: '보안, MCP & 지속 가드',
        rows: [
          { href: '/guides/claude-code-cursor-mcp-security/', title: 'Claude Code, Cursor & MCP 서버 보안 감사 (19개 오픈소스 실측)', desc: 'SKILL.md 은닉 주입, 미고정 MCP 의존성, 유출 키 CI 자동 차단.', date: RELEASE_TODAY },
          { href: '/guides/supabase-rls-security-audit/', title: 'Supabase RLS 누락 및 service_role 노출 CI 사전 차단 가이드', desc: '다중 SQL 마이그레이션을 재생해 RLS 비활성 테이블을 배포 전 차단.', date: RELEASE_TODAY },
          { href: '/guides/architecture-aware-security-upgrade/', title: '아키텍처 기반 보안 업그레이드 감사', desc: '노출면 필터링으로 오탐 66%를 제거하고 최소 안전 버전을 도출.', date: LASTMOD },
          { href: '/guides/local-remote-mcp-setup/', title: 'Local Stdio & Remote HTTP MCP 설정', desc: '@archray/mcp 및 mcp.archray.dev 연동과 API 키 구성.', date: LASTMOD },
          { href: '/guides/ci-sbom-continuous-guard/', title: '5줄 GitHub Action SBOM 지속 가드', desc: '소스 업로드 없이 일일 P0 즉시 알림과 주간 리포트 수신.', date: LASTMOD },
          { href: '/guides/ai-dependency-upgrade-guardrails/', title: 'AI 의존성 업그레이드 가드레일', desc: 'git push 금지 및 시크릿 보호가 포함된 안전한 AI 수정 팩.', date: LASTMOD },
        ],
      },
    ],
  },
  {
    langKey: 'de',
    lang: 'de',
    rel: '/de/guides/',
    dateModified: RELEASE_TODAY,
    title: 'ArchRay Leitfäden — 3D/2D-Karten, AI-Hosts, Tool-Vergleich & Security',
    description: 'ArchRay Leitfäden: 3D/2D-Architekturkarten aus echtem Code, Claude Code/Cursor/MCP-Security-Gate, Supabase-RLS-Prüfung und Snyk-Vergleich.',
    h1: 'ArchRay Leitfäden & Technische Referenz',
    lead: 'Praxisnahe Anleitungen für Offline-3D/2D-Architekturkarten, KI-Code- & MCP-PR-Security-Gates, Tool-Vergleiche und expositionsbewusste Sicherheitsaudits.',
    tldr: 'Alle 17 Leitfäden im Überblick (Vertiefungsartikel verlinken mit EN-Badge auf die englische Vollversion). Starten Sie direkt über npx -y @archray/cli check oder die Live-Sandbox.',
    crumbs: [{ label: 'ArchRay', href: '/de/' }, { label: 'Leitfäden' }],
    extraLinks: [
      { label: 'Live-3D-Sandbox', href: '/demo' },
      { label: 'Sicherheitslage', href: '/de/advisories/' },
      { label: 'Pro-Pläne', href: '/de/pro/' },
      { label: 'Graph v2 Schema', href: '/schema/v2/graph.json' },
    ],
    sections: [
      {
        cat: 'core',
        heading: 'Kern-Workflows & Onboarding',
        rows: [
          { href: '/guides/generate-architecture-diagram-from-codebase/', title: 'Architekturdiagramm aus Codebasis erzeugen (3D/2D)', desc: 'Vom Repository zu einer offline nutzbaren HTML-Karte mit sourcePaths-Nachweisen.', date: LASTMOD },
          { href: '/guides/codebase-onboarding-health-migration/', title: 'Codebase-Onboarding, Hotspots & Migrationsplanung', desc: '0–100 Health Score sowie fertige Passport-zu-Clerk-Migrations-Prompts.', date: LASTMOD },
          { href: '/guides/offline-codebase-architecture-audit/', title: 'Offline-Architekturaudit & Monorepo-Benchmarks', desc: 'Reale Messwerte von cal.com (7.712 Dateien in 196 ms lokal analysiert).', date: LASTMOD },
        ],
      },
      {
        cat: 'comparison',
        heading: 'Vergleich von Security- & Diagramm-Tools',
        rows: [
          { href: '/compare/snyk-dependabot-semgrep/', title: 'ArchRay vs Snyk, Dependabot & Semgrep (KI-Code PR Security Gate)', desc: '66 % weniger CVE-Rauschen, Supabase-RLS- & MCP-Poisoning-Schutz ohne Code-Upload.', date: RELEASE_TODAY },
          { href: '/de/compare/mermaid-structurizr-eraser/', isNative: true, title: 'ArchRay vs Mermaid, Structurizr, Eraser & Draw.io', desc: 'Quellcode-Nachweise, deterministisches ELK-Layout und Offline-Betrieb.', date: RELEASE_TODAY },
          { href: '/compare/plantuml-d2-icepanel/', title: 'ArchRay vs PlantUML, D2 & IcePanel', desc: 'Wann Text-DSL oder Cloud-C4 besser passt und wo ArchRay punktet.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'core',
        heading: 'Playbooks für AI-Coding-Agents',
        rows: [
          { href: '/guides/claude-code-architecture-diagram/', title: 'Claude Code Architekturdiagramm-Guide (/archray)', desc: '/archray Skill einrichten und L0–L9-Layer gezielt schneiden.', date: LASTMOD },
          { href: '/guides/cursor-codebase-visualization/', title: 'Cursor Codebase-Visualisierung (/archray)', desc: 'MDC-Regeln und Slash-Befehle für schnelle Monorepo-Übersicht.', date: LASTMOD },
          { href: '/guides/codex-pi-antigravity/', title: 'Codex, Pi & Antigravity Integration', desc: 'Einheitliches Graph-v2-Format über alle fünf Coding-Hosts.', date: LASTMOD },
        ],
      },
      {
        cat: 'release',
        heading: 'Spezifikationen, Schemas & Releases',
        rows: [
          { href: '/guides/architecture-layers-reference/', title: 'Kanonische Layer (L0–L9), 19 Node-Typen & Graph v2', desc: 'Referenz für Layer-Taxonomie, 14 Protokolle und vier visuelle Stile.', date: LASTMOD },
          { href: '/changelog/', title: 'ArchRay Changelog (v0.8.0) & Host-Kompatibilität', desc: 'CLI PR-Security-Gate (18 KI/MCP/RLS-Regeln), SARIF 2.1.0 und strikte UTF-8-Prüfung.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'security',
        heading: 'Security, MCP & Continuous Guard',
        rows: [
          { href: '/guides/claude-code-cursor-mcp-security/', title: 'Claude Code, Cursor & MCP-Server Security Audit (19 OSS-Repos gemessen)', desc: 'SKILL.md-Prompt-Injection, ungepinnte MCP-Pakete und geleakte Keys in CI blockieren.', date: RELEASE_TODAY },
          { href: '/guides/supabase-rls-security-audit/', title: 'Fehlende Supabase-RLS & service_role-Leaks in CI erkennen', desc: 'SQL-Migrationen lokal abspielen und ungeschützte public-Tabellen vor dem Merge stoppen.', date: RELEASE_TODAY },
          { href: '/guides/architecture-aware-security-upgrade/', title: 'Architekturbewusstes Security-Upgrade-Audit', desc: '66 % weniger Fehlalarme dank Expositions-Triage und Blast Radius.', date: LASTMOD },
          { href: '/guides/local-remote-mcp-setup/', title: 'Local Stdio & Remote HTTP MCP einrichten', desc: '@archray/mcp lokal und mcp.archray.dev für Pro/Team konfigurieren.', date: LASTMOD },
          { href: '/guides/ci-sbom-continuous-guard/', title: '5-Zeilen-GitHub-Action SBOM Guard', desc: 'Tägliche P0-Alarme und wöchentliche Digests ohne Quellcode-Upload.', date: LASTMOD },
          { href: '/guides/ai-dependency-upgrade-guardrails/', title: 'KI-Leitplanken für Dependency-Upgrades', desc: 'Sichere Patch-Prompts ohne git push, Secrets-Zugriff oder Blind-Updates.', date: LASTMOD },
        ],
      },
    ],
  },
  {
    langKey: 'es',
    lang: 'es',
    rel: '/es/guides/',
    dateModified: RELEASE_TODAY,
    title: 'Guías ArchRay — Mapas 3D/2D, Hosts IA, Comparativas y Seguridad',
    description: 'Guías oficiales de ArchRay: puerta de seguridad PR para Claude Code, Cursor y MCP, auditoría Supabase RLS, comparativa Snyk y mapas 3D/2D offline.',
    h1: 'Guías y Referencia Técnica de ArchRay',
    lead: 'Guías prácticas para bloquear brechas en código IA y servidores MCP, auditar Supabase RLS, comparar herramientas y generar mapas 3D/2D offline.',
    tldr: 'Las 17 guías clave en un solo lugar (los artículos extensos enlazan a la versión completa con etiqueta EN). Prueba npx -y @archray/cli check o la sandbox 3D en 30 segundos.',
    crumbs: [{ label: 'ArchRay', href: '/es/' }, { label: 'Guías' }],
    extraLinks: [
      { label: 'Sandbox 3D en vivo', href: '/demo' },
      { label: 'Avisos de seguridad', href: '/es/advisories/' },
      { label: 'Planes Pro', href: '/es/pro/' },
      { label: 'Graph v2 Schema', href: '/schema/v2/graph.json' },
    ],
    sections: [
      {
        cat: 'core',
        heading: 'Flujos Principales y Onboarding',
        rows: [
          { href: '/guides/generate-architecture-diagram-from-codebase/', title: 'Generar un diagrama de arquitectura 3D/2D desde código', desc: 'De un repositorio real a un HTML offline único con evidencia sourcePaths.', date: LASTMOD },
          { href: '/guides/codebase-onboarding-health-migration/', title: 'Onboarding, puntos calientes y planificación de migración', desc: 'Usa el Health Score 0–100 y prompts de reemplazo Passport → Clerk.', date: LASTMOD },
          { href: '/guides/offline-codebase-architecture-audit/', title: 'Auditoría offline y benchmarks en monorepos', desc: 'Benchmarks reales sobre cal.com (7.712 archivos analizados en 196 ms).', date: LASTMOD },
        ],
      },
      {
        cat: 'comparison',
        heading: 'Comparativas de Seguridad y Diagramas',
        rows: [
          { href: '/compare/snyk-dependabot-semgrep/', title: 'ArchRay vs Snyk, Dependabot y Semgrep (Puerta PR para Código IA)', desc: '66 % menos ruido CVE, detección de Supabase RLS y MCP envenenados sin subir código.', date: RELEASE_TODAY },
          { href: '/es/compare/mermaid-structurizr-eraser/', isNative: true, title: 'ArchRay vs Mermaid, Structurizr, Eraser y Draw.io', desc: 'Comparativa de evidencia en código, layout ELK determinista y modo offline.', date: RELEASE_TODAY },
          { href: '/compare/plantuml-d2-icepanel/', title: 'ArchRay vs PlantUML, D2 e IcePanel', desc: 'Cuándo elegir DSL de texto, C4 en la nube o extracción con agentes IA.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'core',
        heading: 'Guías para Agentes de Código IA',
        rows: [
          { href: '/guides/claude-code-architecture-diagram/', title: 'Guía de diagramas en Claude Code (/archray)', desc: 'Instala el skill /archray y filtra capas L0–L9 en segundos.', date: LASTMOD },
          { href: '/guides/cursor-codebase-visualization/', title: 'Visualización de código en Cursor (/archray)', desc: 'Reglas MDC y comandos slash para entender repositorios grandes.', date: LASTMOD },
          { href: '/guides/codex-pi-antigravity/', title: 'Integración con Codex, Pi y Antigravity', desc: 'Mismo esquema Graph v2 y validación en los cinco hosts compatibles.', date: LASTMOD },
        ],
      },
      {
        cat: 'release',
        heading: 'Especificaciones, Esquemas y Versiones',
        rows: [
          { href: '/guides/architecture-layers-reference/', title: 'Capas canónicas (L0–L9), 19 tipos de nodo y Graph v2', desc: 'Referencia completa de taxonomía, 14 protocolos y 4 estilos visuales.', date: LASTMOD },
          { href: '/changelog/', title: 'Historial de cambios (v0.8.0) y compatibilidad', desc: 'Puerta PR CLI (18 reglas AI/MCP/RLS), SARIF 2.1.0 y validación estricta UTF-8.', date: RELEASE_TODAY },
        ],
      },
      {
        cat: 'security',
        heading: 'Seguridad, MCP y Guardia Continua',
        rows: [
          { href: '/guides/claude-code-cursor-mcp-security/', title: 'Auditoría de Seguridad Claude Code, Cursor y MCP (19 repos OSS medidos)', desc: 'Bloquea inyección en SKILL.md, paquetes MCP sin fijar y claves filtradas en CI.', date: RELEASE_TODAY },
          { href: '/guides/supabase-rls-security-audit/', title: 'Detectar tablas Supabase sin RLS y fugas service_role en CI', desc: 'Reproduce migraciones SQL localmente antes de fusionar un Pull Request.', date: RELEASE_TODAY },
          { href: '/guides/architecture-aware-security-upgrade/', title: 'Auditoría de actualizaciones con contexto de arquitectura', desc: 'Reduce 66 % de falsos positivos y fija versiones mínimas seguras.', date: LASTMOD },
          { href: '/guides/local-remote-mcp-setup/', title: 'Configuración de Local Stdio y Remote HTTP MCP', desc: 'Conecta @archray/mcp en local y mcp.archray.dev para Pro/Team.', date: LASTMOD },
          { href: '/guides/ci-sbom-continuous-guard/', title: 'Guardia continua SBOM en 5 líneas de GitHub Action', desc: 'Alertas P0 al instante y resúmenes semanales sin subir código fuente.', date: LASTMOD },
          { href: '/guides/ai-dependency-upgrade-guardrails/', title: 'Barreras IA para actualizar dependencias sin riesgos', desc: 'Prompts acotados que prohíben git push, npm publish y acceso a secretos.', date: LASTMOD },
        ],
      },
    ],
  },
];
