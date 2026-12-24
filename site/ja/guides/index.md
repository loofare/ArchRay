# ArchRay ガイドと技術リファレンス

- **Canonical URL**: https://archray.dev/ja/guides/
- **Summary**: ArchRay 公式ガイド集：実ソースからの3D/2Dアーキテクチャ可視化、Claude Code・Cursor・MCPセキュリティ監査、Supabase RLS検査、Snyk比較を網羅。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

実ソースコードからのオフライン 3D/2D アーキテクチャ生成、AI コード・MCP サプライチェーン PR セキュリティゲート、ツール比較を体系的に解説。

全 17 本の実践ガイド（詳細は英語記事へリンク・EN タグ表示）。ローカル CLI（npx -y @archray/cli check）または /ja/ の 3D サンドボックスから 30 秒で始められます。

関連リソース：[ライブ 3D サンドボックス](https://archray.dev/demo) · [セキュリティ情報](https://archray.dev/ja/advisories/) · [商用プラン](https://archray.dev/ja/pro/) · [Graph v2 Schema](https://archray.dev/schema/v2/graph.json)

## コアワークフローとオンボーディング

- [コードベースから 3D/2D アーキテクチャ図を生成EN sourcePaths の根拠付きでオフライン単一 HTML 構成図を生成する手順。 コア設計2026-12-10 読む →](https://archray.dev/guides/generate-architecture-diagram-from-codebase/)
- [新規参画・健全性ホットスポット・移行計画EN 0–100 スコアと Passport → Clerk の代替移行プロンプトを活用。 コア設計2026-12-10 読む →](https://archray.dev/guides/codebase-onboarding-health-migration/)
- [オフライン構成監査とモノレポ実測ベンチマークEN 7,712 ファイルの cal.com などを 196ms でローカル解析する検証。 コア設計2026-12-10 読む →](https://archray.dev/guides/offline-codebase-architecture-audit/)

## アーキテクチャ図・セキュリティツール比較

- [ArchRay vs Snyk・Dependabot・Semgrep（AI コード & PR セキュリティゲート比較）EN 66% CVE ノイズ削減、Supabase RLS 欠落・MCP 汚染検出、ソース送信ゼロ比較。 比較2026-12-24 読む →](https://archray.dev/compare/snyk-dependabot-semgrep/)
- [ArchRay vs Mermaid・Structurizr・Eraser・Draw.io ソース根拠、決定論的 ELK レイアウト、オフライン性の徹底比較。 比較2026-12-24 読む →](https://archray.dev/ja/compare/mermaid-structurizr-eraser/)
- [ArchRay vs PlantUML・D2・IcePanelEN テキスト DSL とクラウド C4 ツールとの適用境界を整理。 比較2026-12-24 読む →](https://archray.dev/compare/plantuml-d2-icepanel/)

## AI コーディングエージェント実践ガイド

- [Claude Code アーキテクチャ図ガイド（/archray）EN Claude Code に /archray スキルを組み込み L0–L9 スライス出力。 コア設計2026-12-10 読む →](https://archray.dev/guides/claude-code-architecture-diagram/)
- [Cursor コードベース可視化ガイド（/archray）EN MDC ルールとスラッシュコマンドで巨大リポジトリを高速把握。 コア設計2026-12-10 読む →](https://archray.dev/guides/cursor-codebase-visualization/)
- [Codex・Pi・Antigravity 統合ガイドEN 5大ホスト間の同一グラフ互換と RPC 検証手順を解説。 コア設計2026-12-10 読む →](https://archray.dev/guides/codex-pi-antigravity/)

## 仕様・スキーマ・リリース履歴

- [標準 10 層 (L0–L9)・19 種ノード・Graph v2 リファレンスEN 正規化レイヤー、14 種プロトコル、4 視覚テーマの公式仕様。 仕様と履歴2026-12-10 読む →](https://archray.dev/guides/architecture-layers-reference/)
- [ArchRay 更新履歴（v0.8.0）と互換性マトリクスEN CLI PR セキュリティゲート（18 AI/MCP/RLS ルール）、SARIF 2.1.0、UTF-8 厳格検証。 仕様と履歴2026-12-24 読む →](https://archray.dev/changelog/)

## セキュリティ・MCP・継続的ガード

- [Claude Code・Cursor・MCP サーバーセキュリティ監査（19 OSS リポ実測）EN SKILL.md ステガノグラフィ、未固定 MCP 依存、漏洩鍵を CI で自動ブロック。 セキュリティ2026-12-24 読む →](https://archray.dev/guides/claude-code-cursor-mcp-security/)
- [Supabase RLS 欠落と service_role 露出を CI で防ぐ方法EN SQL マイグレーション横断で RLS 無効テーブルをデプロイ前に検出。 セキュリティ2026-12-24 読む →](https://archray.dev/guides/supabase-rls-security-audit/)
- [アーキテクチャ認識セキュリティアップグレード監査EN 公開面トリアージで 66% の誤検知を削減し最小安全版を特定。 セキュリティ2026-12-10 読む →](https://archray.dev/guides/architecture-aware-security-upgrade/)
- [Local Stdio & Remote HTTP MCP セットアップEN @archray/mcp と mcp.archray.dev の接続・認証設定。 セキュリティ2026-12-10 読む →](https://archray.dev/guides/local-remote-mcp-setup/)
- [5 行 GitHub Action SBOM 継続ガードEN ソース送信なしで日次 P0 即時通知と週次ダイジェストを受信。 セキュリティ2026-12-10 読む →](https://archray.dev/guides/ci-sbom-continuous-guard/)
- [AI 依存アップグレード防越境ガードレールEN git push 禁止・秘密情報保護を含む安全な AI 修復パック設計。 セキュリティ2026-12-10 読む →](https://archray.dev/guides/ai-dependency-upgrade-guardrails/)
