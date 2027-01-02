# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

核對投標符合性響應台帳的齊備與自洽，按版本化規則包（BC-001…BC-006）逐行定位空響應、重複條款號、高風險缺佐證與範本佔位符殘留。

![dsh-bid-ca-precheck 工具卡片](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## 簡介

`dsh-bid-ca-precheck` 是面向投標專員與招標代理機構的 DeepSeek Harness（DSH）純本地台帳預檢外掛。它唯讀解析 JSON/YAML 投標符合性響應台帳（自動適配中英文欄位名），依據隨包規則包 `rules/bid-ca-precheck.yaml` 逐行檢查每條招標要求是否填寫響應、結論口徑是否合規、條款號是否唯一、表頭專案與投標人是否齊備、高風險條款是否附帶證明材料，以及招標要求欄是否存在未替換的範本佔位符。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. 使用自帶範例試跑

在 DeepSeek Harness 對話中直接輸入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

外掛將讀取自帶範例 `samples/quickstart/input/BC-001-unsafe.json`，輸出命中條目（1 條 `warn`、`skipped: 2`）及對應行號與欄名。

![dsh-bid-ca-precheck 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **6 條資料化預檢規則（BC-001…BC-006）**：全部聲明在 `rules/bid-ca-precheck.yaml`，支援依專案範本自訂佔位符詞表與高風險關鍵字，無需修改程式碼。
- **零 `error` 越權裁決**：嚴格區分台帳預檢與評標委員會裁決——自動化測試斷言無任何規則輸出 `error`，`derived-from-principle` 封頂 `warn`，`institutional-configuration` 封頂 `info`。
- **佔位符與重複條款攔截**：`BC-003` 忽略空白字元檢查條款號唯一性；`BC-006` 自動抓出 `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`TBD` 等殘留佔位符。
- **未配置清單顯式 `skipped`**：`BC-002`（結論取值清單 `values`）與 `BC-005`（`highRiskKeywords`）出廠為空，未配置時明確回報 `skipped` 而不靜默放行。

## 工作原理

外掛以純 ESM 本地唯讀模式執行，無網路請求、不呼叫外部模型：讀取台帳 JSON/YAML 後，依序執行 `BC-001…BC-006` 核對各欄欄位並輸出 `issues`、`skipped`、`warnings` 與免責聲明。

![dsh-bid-ca-precheck 工作流程圖](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `bid_ca_precheck` | R0（唯讀） | 讀取投標符合性響應台帳 JSON/YAML，執行 BC-001…BC-006 並回傳結構化核對報告 |

6 條規則詳情、法規依據與參數配置見 [docs/configuration.md](docs/configuration.md)。

## 配置

預設開箱即用，載入 `rules/bid-ca-precheck.yaml`。可在 `cordis.patch.yml` 中依需求覆寫 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 與 `timeoutMs`（預設 `120000`）。完整配置表見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地唯讀**：僅讀取使用者交出的 JSON/YAML 台帳，不修改原件、不連網、不上傳標書機密。
- **僅作台帳自洽預檢**：不判定投標是否有效、是否構成實質性偏離或應當否決，相關裁決專屬評標委員會。
- **輸入格式說明**：原生支援 JSON/YAML 台帳；若原始台帳為 Excel，可先在對話中轉換後再執行核對。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 純本地唯讀規則核查

## 擴充與進階

- 配置 `BC-002` 的 `values` 與 `BC-005` 的 `highRiskKeywords`，即可啟用企業專屬結論口徑與高風險證明材料核查。
- 可與 `dsh-bid-qual-check`、`dsh-tender-matrix` 等透過 `dsh-check-pack` 一鍵分域安裝（`./install-pack.sh --pack tender`）。

## FAQ

**Q：為什麼 `BC-002` 和 `BC-005` 預設出現在 `skipped` 中？**
A：兩者分別依賴本機構的響應結論詞表（`values`）與高風險條款關鍵字（`highRiskKeywords`），出廠為空以避免替使用者預設口徑，配置後即自動生效。

**Q：台帳條款號 `3.2` 和 ` 3.2 ` 會被判為重複嗎？**
A：會，`BC-003` 比較條款號時會自動忽略前後及中間空白字元。

**Q：外掛會判斷我填的投標響應是否滿足招標要求嗎？**
A：不會，`BC-001` 僅核對 `response` 欄是否填寫，實質性滿足與否由審核人或評標委員會判斷。

## 生態與互通

- 屬於 `dsh-check-pack` 的 `tender`（招投標）分域成員之一。
- 瀏覽全部 PerryLink 外掛請見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 將依序執行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本倉庫採用 [Apache-2.0](LICENSE) 授權條款開源。
