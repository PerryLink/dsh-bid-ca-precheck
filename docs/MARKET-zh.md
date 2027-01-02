# 投标符合性预检（`dsh-bid-ca-precheck`）

## 核心价值

在封标递交或初审前，按随包版本化规则包（`BC-001`…`BC-006`）对 JSON/YAML 投标符合性响应台账进行纯本地只读预检，逐行定位空响应、重复条款号、高风险缺佐证与模板占位符残留，输出可逐条修补的差异清单。

## 适用场景

- **投标专员封标前自查**：检查响应表是否存在漏填、重复条款号或 `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`TBD` 等残留占位符。
- **招标代理机构台账初核**：快速确认项目与投标人表头齐备，以及高风险条款是否附带证明材料。
- **企业口径定制**：在 `rules/bid-ca-precheck.yaml` 中按机构模板配置 `BC-002`（`values` 结论词表）与 `BC-005`（`highRiskKeywords` 高风险关键词），无需改代码。

## 核心能力与边界

- **6 条声明式规则（`BC-001`…`BC-006`）**：覆盖响应填写、结论词表、条款号唯一性（自动忽略空白字符）、表头完整性、高风险条款佐证及模板占位符排查。
- **零 `error` 越权裁决**：严格区分台账自洽预检与评标委员会裁决——测试断言无任何规则输出 `error`（`derived-from-principle` 封顶 `warn`，`institutional-configuration` 封顶 `info`）。
- **未配置清单显式 `skipped`**：`BC-002` 与 `BC-005` 出厂为空，未配置时自报 `skipped` 而不静默放行。
- **纯本地只读（R0）**：零网络请求、不修改原台账、不调用外部模型，保障标书机密不出本机。

## 快速试用

安装插件：

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

插件将读取自带样例 `samples/quickstart/input/BC-001-unsafe.json`，输出命中结果（1 条 `warn`、`skipped: 2`）及对应行号与栏名。

## 关键配置

支持在 `cordis.patch.yml` 中按需覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。详见 `docs/configuration.md`。
