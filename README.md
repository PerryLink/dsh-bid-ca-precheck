# dsh-bid-ca-precheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

核对投标符合性响应台账的齐备与自洽，按版本化规则包（BC-001…BC-006）逐行定位空响应、重复条款号、高风险缺佐证与模板占位符残留。

![dsh-bid-ca-precheck 工具卡片](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)


### 装完后第一句试试

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

## 简介

`dsh-bid-ca-precheck` 是面向投标专员与招标代理机构的 DeepSeek Harness（DSH）纯本地台账预检插件。它只读解析 JSON/YAML 投标符合性响应台账（自动适配中英文列名），依据随包规则包 `rules/bid-ca-precheck.yaml` 逐行检查每条招标要求是否填写响应、结论口径是否合规、条款号是否唯一、表头项目与投标人是否齐备、高风险条款是否附带证明材料，以及招标要求栏是否存在未替换的模板占位符。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

插件将读取自带样例 `samples/quickstart/input/BC-001-unsafe.json`，输出命中条目（1 条 `warn`、`skipped: 2`）及对应行号与栏名。

![dsh-bid-ca-precheck 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **6 条数据化预检规则（BC-001…BC-006）**：全部声明在 `rules/bid-ca-precheck.yaml`，支持按项目模板定制占位符词表与高风险关键词，无需改代码。
- **零 `error` 越权裁决**：严格区分台账预检与评标委员会裁决——有测试断言本插件没有任何规则输出 `error`，`derived-from-principle` 封顶 `warn`，`institutional-configuration` 封顶 `info`。
- **占位符与重复条款拦截**：`BC-003` 忽略空白字符检查条款号唯一性；`BC-006` 自动揪出 `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`TBD` 等残留占位符。
- **未配置清单显式 `skipped`**：`BC-002`（结论取值清单 `values`）与 `BC-005`（`highRiskKeywords`）出厂为空，未配置时自报 `skipped` 而不静默放行。

## 工作原理

插件以纯 ESM 本地只读模式运行，无网络请求、不调用外部模型：读取台账 JSON/YAML 后，依次运行 `BC-001…BC-006` 核对各列字段并输出 `issues`、`skipped`、`warnings` 与免责声明。

![dsh-bid-ca-precheck 工作流程图](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `bid_ca_precheck` | R0（只读） | 读取投标符合性响应台账 JSON/YAML，运行 BC-001…BC-006 并返回结构化核对报告 |

6 条规则详情、法规依据与参数配置见 [docs/configuration.md](docs/configuration.md)。

## 配置

默认开箱即用，加载 `rules/bid-ca-precheck.yaml`。可在 `cordis.patch.yml` 中按需覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。完整配置表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读**：仅读取用户交出的 JSON/YAML 台账，不修改原件、不联网、不上传标书机密。
- **仅作台账自洽预检**：不判定投标是否有效、是否构成实质性偏离或应当否决，相关裁决专属评标委员会。
- **输入格式说明**：原生支持 JSON/YAML 台账；若源台账为 Excel，可先在对话中转换后再执行核对。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 纯本地只读规则核查
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**6,214**（2026-10-07 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-ca-precheck)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 配置 `BC-002` 的 `values` 与 `BC-005` 的 `highRiskKeywords`，即可开启企业专属结论口径与高风险证明材料核查。
- 可与 [dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)、[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix) 等通过 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 一键分域安装（`./install-pack.sh --pack tender`）。

## FAQ

**Q：为什么 `BC-002` 和 `BC-005` 默认出现在 `skipped` 里？**
A：两者分别依赖本机构的响应结论词表（`values`）和高风险条款关键词（`highRiskKeywords`），出厂为空以避免替用户预设口径，配置后即自动生效。

**Q：台账条款号 `3.2` 和 ` 3.2 ` 会被判重复吗？**
A：会，`BC-003` 比较条款号时会自动忽略前后及中间空白字符。

**Q：插件会判断我填的投标响应是否满足招标要求吗？**
A：不会，`BC-001` 仅核对 `response` 栏是否填写，实质性满足与否由审核人或评标委员会判断。

## 生态与互操作

- 属于 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 的 `tender`（招投标）分域成员之一。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
