# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

バージョン管理されたルールパック（BC-001…BC-006）に基づき、入札適合性回答台帳の網羅性と整合性を事前チェックし、空欄回答・重複条項番号・高リスク条項の証跡欠落・テンプレートのプレースホルダ残存を行単位で検出します。

![dsh-bid-ca-precheck ツールカード](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## 概要

`dsh-bid-ca-precheck` は入札担当者および入札代理機関向けの DeepSeek Harness（DSH）ローカル読み取り専用プラグインです。JSON/YAML 形式の入札適合性回答台帳（中国語・英語の列名に対応）を読み取り、同梱の `rules/bid-ca-precheck.yaml` に従って回答入力漏れ、判定語彙の逸脱、条項番号の重複、案件・入札者ヘッダの欠落、高リスク条項の証跡不足、未置換プレースホルダを検出します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. 同梱サンプルで試す

DeepSeek Harness のチャットで次のように入力します：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

プラグインは `samples/quickstart/input/BC-001-unsafe.json` を読み込み、検出結果（`warn` 1 件、`skipped: 2`）を行番号・列名付きで出力します。

![dsh-bid-ca-precheck クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **6 つの宣言的ルール（BC-001…BC-006）**：`rules/bid-ca-precheck.yaml` に定義されており、コードを変更せずにプレースホルダ語彙や高リスクキーワードを調整できます。
- **`error` 判定を出さない安全設計**：自動テストにより `error` を一切出力しないことを保証（`derived-from-principle` は `warn` 上限、`institutional-configuration` は `info` 上限）。入札の有効性判断は評価委員会に委ねます。
- **重複条項・プレースホルダ検出**：`BC-003` は空白を無視して条項番号の一意性を確認し、`BC-006` は `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`TBD` などの残存トークンを検出します。
- **未設定リストの明示的な `skipped`**：`BC-002`（`values`）と `BC-005`（`highRiskKeywords`）は初期状態で空になっており、設定されるまで暗黙通過せず `skipped` を報告します。

## 仕組み

ネットワーク通信や外部 LLM 呼び出しを行わない純粋なローカル ESM として動作し、台帳を解析して `BC-001…BC-006` を評価し、`issues`・`skipped`・`warnings` と免責事項を返します。

![dsh-bid-ca-precheck ワークフロー](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール名 | リスクレベル | 用途 |
|---|---|---|
| `bid_ca_precheck` | R0（読み取り専用） | JSON/YAML 入札適合性台帳に対し BC-001…BC-006 を実行し構造化レポートを返却 |

6 ルールの詳細、根拠、設定キーは [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

初期状態で `rules/bid-ca-precheck.yaml` を読み込みます。必要に応じて `cordis.patch.yml` で `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes`、`timeoutMs`（既定 `120000`）を上書きできます。詳細は [docs/configuration.md](docs/configuration.md) をご覧ください。

## セキュリティ境界・権限・既知の制限

- **完全ローカル・読み取り専用**：元台帳を変更せず、外部通信も行わないため機密性の高い入札資料をローカルに保持できます。
- **台帳の事前点検に限定**：入札の有効性、実質的逸脱、失格判断は行いません（評価委員会の専権事項です）。
- **入力形式**：JSON/YAML をネイティブにサポートします。Excel 台帳は事前にチャット等で変換してから実行してください。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 既定モード対応） · Node.js `^24.22.3 || >=26.13.1` · オフライン読み取り専用ルールチェッカー

## 拡張と応用

- `BC-002` の `values` と `BC-005` の `highRiskKeywords` を設定することで、組織固有の判定語彙および証跡チェックを有効化できます。
- `dsh-check-pack` を通じて `tender` パック一式（`./install-pack.sh --pack tender`）として導入できます。

## FAQ

**Q：`BC-002` と `BC-005` が初期状態で `skipped` になるのはなぜですか？**
A：組織固有の判定語彙（`values`）と高リスクキーワード（`highRiskKeywords`）が必要なため初期値は空になっており、設定すると自動で有効になります。

**Q：条項番号 `3.2` と ` 3.2 ` は重複とみなされますか？**
A：はい。`BC-003` は前後および途中の空白を無視して比較します。

**Q：`BC-001` は回答内容が要件を実質的に満たしているか判定しますか？**
A：いいえ。`response` 列が入力されているかのみを確認します。

## エコシステムと相互運用

- `dsh-check-pack` の `tender` ドメインパックに所属しています。
- PerryLink プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` を実行します。

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
