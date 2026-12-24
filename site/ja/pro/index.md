# AI が書いたコードの事故と汚染スキルを、公開前に食い止める。

- **Canonical URL**: https://archray.dev/ja/pro/
- **Summary**: AI 実装コードの公開事故と汚染スキルをゼロ送信で遮断。MIT 永続 $0、Pro（$19/月・$149/年、$0.41/日）、Team（$39/月・$299/年、25リポジトリ定額）。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

MIT ローカル CLI と 3D/2D マップは行番号マスキングなしで永続 $0。Pro（$0.41/日）と Team で PR マージ阻止、--baseline 技術負債固定、最新 MCP/Skill 汚染フィード、署名付き HTML/PDF 監査レポートを解放します。

- ソース送信ゼロ・CI で LLM キー不要
- PR ゲート + SARIF / HTML レポート
- いつでも解約可・14日間返金保証

## 料金プラン

### Free

$0 · MIT オープンソース

ローカル 3D/2D マップ、18の基本ルール、CLI check と Stdio MCP。企業内でも無料。

- ローカル 3D/2D ビューアと健全性スコア (MIT)
- CLI check（18ルール・file:line 完全表示）
- ローカル Stdio MCP（6ツール）＆ SARIF 2.1.0 出力
- 1 プロジェクトの週次ダイジェスト

### Pro

$19/月 · または $149/年（$0.41/日 · 35% OFF）

最大 5 リポジトリ：PR 阻止 CI ゲート、最新 MCP/Skill 汚染インテル、72h オフライン猶予、HTML/PDF 監査レポート。

- 最大 5 リポジトリを継続監視
- 最新クラウド脅威インテル + MCP/Skill 汚染ルール
- 72時間オフライン猶予 + 署名付き HTML/PDF レポート
- P0 即時メール + Slack/Feishu/DingTalk Webhook

Stripe 自動更新サブスク（Visa · Mastercard · JCB · Apple/Google Pay）· いつでも解約可能 · 14日間返金保証 · Embertide Studio

### Team & Enterprise

$39/月 · または $299/年（25リポジトリ定額・人数課金なし）

最大 25 リポジトリ定額：--baseline 負債固定、署名付き監査レポート一式、SBOM 同期、厳格ゼロメタデータモード。

- 最大 25 リポジトリ定額（人数課金なし）
- --baseline 負債固定 + 納品用監査レポートパック
- 厳格ゼロメタデータモード
- チーム共有キー + 優先トリアージ

Stripe 自動更新サブスク（Visa · Mastercard · JCB · Apple/Google Pay）· いつでも解約可能 · 14日間返金保証 · Embertide Studio

いつでも Stripe カスタマーポータルから解約可能な自動更新サブスクリプションです（年額は 35% 割引）。決済後すぐに API キーをメール送信します： [Stripe カスタマーポータル](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · 規約： [利用規約](https://archray.dev/legal/terms/) · [プライバシー](https://archray.dev/legal/privacy/) · [14日間返金ポリシー](https://archray.dev/legal/refund/).

## ご購入前によくあるご質問

### Pro や Team のサブスクリプションはいつでも解約できますか？

はい。月額（Pro $19 / Team $39）・年額（Pro $149 / Team $299）ともに Stripe カスタマーポータルからいつでも解約できます。

### CI PR ゲートで LLM API キーやソースコード送信は必要ですか？

いいえ。18 の AI/MCP/RLS ルールとロックファイル解析は 100% ローカル/Runner で完結し、LLM キーもソース送信も不要です。

### CI Runner がオフラインになった場合はどうなりますか？

認証済み Pro/Team キーは最新の脅威インテルをキャッシュし、72 時間のオフライン猶予期間中はそのまま利用できます。

### 14日間の全額返金保証はどのように申請しますか？

初回決済から 14 日以内に pro@archray.dev へご連絡いただければ、2営業日以内に Stripe 経由で 100% 返金します。

## 4つの接続方法

### PR / CI セキュリティゲート CLI（LLM キー不要）

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### ローカル Stdio & Remote HTTP MCP

```sh
npx -y @archray/mcp
```

ローカル MCP: `npx -y @archray/mcp` · Remote MCP: `https://mcp.archray.dev/mcp` · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) 対応（`io.github.loofare/archray`）。

### GitHub Action PR ゲート（SARIF + HTML レポート）

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

旧サブパス `loofare/ArchRay/actions/sbom-sync@v0.7.1` も引き続き利用できます。

## 2つのプライバシーモード。ソースはアップロードしません。

| データ | standard | strict |
| --- | --- | --- |
| パッケージ名 + バージョン | ✓ | ✓ |
| スコープ / レイヤー / 露出 | ✓ | – |
| ソースコード、パス、.env、シークレット | – | – |
| プライベートパッケージ名 / レジストリ | – | – |

厳格モードのメールはパスを推測せず、次のようなローカルコマンドのみを出力します `archray audit . --advisory ARC-2026-0110 --prompt`.

## API キーを紛失しましたか？メールで即時再送

決済時のメールアドレスを入力すると、有効な Pro / Team 契約がある場合に alerts@archray.dev からキーと管理リンクを再送します。

カード変更・請求書・解約手続きはこちら： [Stripe カスタマーポータル](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## エンタープライズと提携

50以上のリポジトリ、プライベートハブ、カスタムセキュリティルール、CI展開についてはお気軽にご相談ください。

- メール：[pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions：[github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

無料のローカル基盤はアカウント不要で完全に利用できます。
