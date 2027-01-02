# Bid Compliance Precheck (`dsh-bid-ca-precheck`)

## Value Proposition

Run a local, read-only pre-check on JSON/YAML bid compliance response ledgers before submission against a versioned 6-rule pack (`BC-001`…`BC-006`). Catch blank responses, duplicate clause numbers, missing high-risk evidence, and leftover template placeholders line by line.

## Key Scenarios

- **Pre-submission bid QA**: Locate empty `response` cells, duplicate clause IDs (whitespace-insensitive), or leftover placeholders (`【`, `】`, `{{`, `}}`, `XXX`, `待填`, `TBD`).
- **Tendering agency intake check**: Confirm project/bidder headers are populated and high-risk clauses carry supporting evidence records.
- **Organization-specific policy checks**: Populate `BC-002` (`values`) and `BC-005` (`highRiskKeywords`) in `rules/bid-ca-precheck.yaml` without changing code.

## Capabilities & Boundaries

- **6 declarative rules (`BC-001`…`BC-006`)**: Defined in `rules/bid-ca-precheck.yaml` with Chinese and English column header support.
- **Zero `error` rulings**: Automated tests enforce that no rule emits `error` (`derived-from-principle` caps at `warn`; `institutional-configuration` caps at `info`); substantive bid validity stays strictly with the evaluation committee.
- **No silent passes**: Unconfigured `BC-002` and `BC-005` report `skipped` explicitly until populated.
- **Offline & read-only (R0)**: Zero network calls, no disk writes, and no external model calls.

## Quick Trial

Install the plugin:

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

Ask DeepSeek Harness in chat:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

The plugin evaluates `samples/quickstart/input/BC-001-unsafe.json` and reports 1 `warn` finding and `skipped: 2` with row and column locators.

## Configuration

Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. See `docs/configuration.md` for full details.
