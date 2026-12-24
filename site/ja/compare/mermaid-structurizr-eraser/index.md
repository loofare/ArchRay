# ArchRay vs Mermaid・Structurizr・Eraser

- **Canonical URL**: https://archray.dev/ja/compare/mermaid-structurizr-eraser/
- **Summary**: ArchRay・Mermaid・Structurizr・Eraser・Excalidrawを比較。7,712ファイル196msのELKレイアウト、66%脆弱性ノイズ削減、完全ローカル実行と$0 MIT / Pro $19月額プラン。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

設計図は用途によって適したツールが異なります。軽量なテキスト図、手動 C4 統治、ホワイトボード、そして実ソース検証済みマップの使い分けを整理します。

エンジニアリング用途別の選択基準：PR 内の 5 ステップ図が必要 -> Mermaid を選択。厳格な手動 C4 DSL 統治が必要 -> Structurizr を選択。クラウド AI ホワイトボードが必要 -> Eraser を選択。コード前の自由手描きが必要 -> Excalidraw を選択。実ソースの検証（calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層を 196ms の決定的 ELK ローカルレイアウトで生成）、ソース送信ゼロの単一 HTML、依存脆弱性ノイズ 66% 削減（5,025 依存 -> 710 OSV 検出 -> 到達可能 P0 9 件）、Open-Core 価格（$0 MIT ローカル永続無料、Pro $19/月 または $149/年）が必要 -> ArchRay を選択。

## 機能比較マトリクス

ArchRay は AI コーディングエージェントによる実ソースの読み取り（.archray/graph.json 出力）と、ELK による決定的ローカル座標計算を完全に分離します。

| 比較項目 | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| ソース根拠 | sourcePaths と file:line 根拠を強制記録 | 手動テキスト（コード非連動） | 手動 DSL 定義 | プロンプトまたはクラウド解析 | 手動図形 |
| 大規模リポ実測 | calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層 · 196ms ELK | 15 ノード超で交差・崩れやすい | ビューごとに手動または自動配置 | クラウド配置エンジン | 手動ドラッグ整列 |
| AI ホスト連携 | 5 大宿主ネイティブ対応（/archray・$archray） | 汎用テキスト出力 | 外部スクリプト変換が必要 | Web UI / IDE 拡張 | 手動または個別プラグイン |
| レイヤー切替 | L0–L9 単層・複数組み合わせ＋1ホップ表示 | 複数コードブロックに分割 | DSL 内でスコープ事前定義 | 単一平面キャンバス | 手動レイヤー分け |
| 依存脆弱性トリアージ | 66% ノイズ削減：5,025 依存 -> 710 OSV -> 到達可能 P0 9 件 | なし | なし | なし | なし |
| オフライン性と機密 | ソース送信ゼロ · 単一 HTML (file:// 実行) | Markdown / CLI でローカル表示 | ローカル Docker またはクラウド | SaaS サーバー必須 | ローカルまたは Web 保存 |
| 価格とライセンス | $0 MIT ローカル永続無料 · Pro $19/月 ($149/年) | MIT オープンソース | Apache 2.0 DSL / クラウド有料 | SaaS サブスク制 | OSS / 有料プラン |

## エンジニアリング用途別の明確な選び方

コードの有無や管理方針に応じて、最適なツールを次のように切り分けられます。

- PR や README に 5 ステップの軽量シーケンス図を埋め込みたい -> Mermaid を選択。
- 企業全体で厳格な手動 C4 DSL 統治モデルを維持したい -> Structurizr を選択。
- チームでクラウド上の AI ホワイトボード共有を行いたい -> Eraser を選択。
- ソースコードが存在しない初期構想を手描きしたい -> Excalidraw を選択。
- Java/CI で .puml や UML 仕様書を維持したい -> PlantUML を選択。宣言的なテキスト図を CLI で出力したい -> D2 を選択。長期運用用の SaaS C4 カタログが欲しい -> IcePanel を選択。
- 実コード検証済みマップ（calcom/cal.com 7,712 ファイル -> 33 モジュール / 75 エッジ / 7 層、196ms 決定的 ELK ローカルレイアウト）、ソース送信ゼロの単一オフライン HTML、依存脆弱性 66% ノイズ削減（5,025 依存 -> 710 OSV 検出 -> 到達可能 P0 9 件）、Open-Core 定価（$0 MIT ローカル永続無料、Pro $19/月 または $149/年）が必要 -> ArchRay を選択。

## 30秒でリポジトリに導入して試す

アプリケーションのソースを一切変更せず .archray/tool 内にローカル導入できます。

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# AI セッション内で実行：
/archray
# レイヤーを指定してオフライン再描画：
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## よくある質問

### Markdown の PR レビューで Mermaid を完全に置き換えるものですか？

役割が補完関係にあります。数行のシーケンス図は Mermaid のまま残し、サービス全体の依存関係や移行計画のレビューには ArchRay の全景 PNG エクスポートや単一 HTML を添付するのが効果的です。

### Structurizr のような階層ドリルダウンは可能ですか？

はい。Graph v2 の parent フィールドにより子モジュールを自動グループ化し、俯瞰ズームでは +N バッジに折りたたんで詳細確認時に展開できます。

### ソースコードが外部サーバーに送信されることはありませんか？

ありません。ローカルの CLI と 3D/2D ビューアは 100% オフライン（file://）で動作し、Pro ガードを有効化した場合も公開パッケージ名とバージョンのみが送信されます。

### ArchRay の無料範囲と Pro の価格を教えてください。

ローカル CLI（18 の AI/MCP/RLS ルール）、3D/2D ビューア、健全性評価、Stdio MCP は MIT ライセンスで社内商用も $0 永続無料です。PR 自動ゲート・最新クラウド脅威フィード・署名付き監査レポートは Pro $19/月（年額 $149・いつでも解約可）または Team $39/月（年額 $299・最大 25 リポ）で利用できます。

## 30秒でリポジトリに導入して比較する

ソース送信ゼロのローカル CLI と単一オフライン HTML。Claude Code・Cursor・Codex に対応。

## 関連ページ
