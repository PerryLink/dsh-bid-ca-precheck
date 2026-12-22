# dsh-bid-ca-precheck 配置与规则参考

## 插件配置项（Schemastery `Config`）

在 `cordis.patch.yml` 或宿主配置中覆盖以下字段（定义于 `src/config.ts`）：

| 键 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `rulesFile` | `string` | `rules/bid-ca-precheck.yaml` | 规则库文件路径（相对插件根目录） |
| `disabledRules` | `string[]` | `[]` | 停用的规则 ID 列表；停用项会显式列入 `skipped` |
| `onlyRules` | `string[]` | `[]` | 仅执行指定的规则 ID；留空表示执行全部规则 |
| `skipNotes` | `string` | `""` | 附加到每条 `skipped` 说明后的备注文本 |
| `timeoutMs` | `number` | `120000` | 工具协作式超时预算（毫秒） |

## 规则一览（BC-001…BC-006）

| 规则 | 核对内容 | 严重级 | 依据类别 | 说明 |
|---|---|---|---|---|
| `BC-001` | 每条招标要求都有记录在案的投标响应（`response`） | `warn` | `direct` | 仅核对是否填写，不判定实质性满足 |
| `BC-002` | 响应结论（`verdict`）取自本机构配置的取值清单（`values`） | `info` | `institutional-configuration` | 出厂 `values` 为空，未配置时记入 `skipped` |
| `BC-003` | 条款号（`clause`）在同一台账内唯一（忽略空白字符） | `warn` | `derived-from-principle` | 防止重复登记或条款号抄错 |
| `BC-004` | 台账表头声明招标项目（`project`）与投标人（`bidder`） | `warn` | `derived-from-principle` | 保障审核可追溯性 |
| `BC-005` | 命中高风险关键词（`highRiskKeywords`）的行填写证明材料（`evidence`） | `warn` | `direct` | 出厂关键词为空，未配置时记入 `skipped` |
| `BC-006` | 招标要求栏（`requirement`）不残留 `【`、`】`、`{{`、`}}`、`XXX`、`待填`、`TBD` 等占位符 | `warn` | `derived-from-principle` | 占位符词表可按项目模板调整 |

## 依据法规与边界

- 《中华人民共和国招标投标法》（BC-001、BC-003、BC-004、BC-005、BC-006）。
- 《中华人民共和国招标投标法实施条例》（国务院令第 613 号，BC-002）。
- 本插件所有规则严重级均不设为 `error`，仅在台账层面标注缺漏与自洽差异。
