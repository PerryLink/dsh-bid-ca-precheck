# dsh-bid-ca-precheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Pre-check bid compliance response ledgers for completeness and internal consistency against a versioned rule pack (BC-001…BC-006), flagging blank responses, duplicate clause numbers, missing evidence, and template placeholders.

![dsh-bid-ca-precheck tool card](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## Overview

`dsh-bid-ca-precheck` is a local, read-only DeepSeek Harness (DSH) pre-check plugin for bid specialists and tendering agencies. It parses JSON/YAML bid compliance response ledgers (supporting both Chinese and English column headers) and runs `rules/bid-ca-precheck.yaml` to flag missing responses, out-of-vocabulary verdicts, duplicate clause numbers, missing project/bidder headers, unverified high-risk rows, and leftover template placeholders.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### Try this first after install

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Bundled sample: `samples/quickstart/input/BC-001-unsafe.json`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

The plugin evaluates `samples/quickstart/input/BC-001-unsafe.json` and reports matching findings (1 `warn`, `skipped: 2`) with row and column locators.

![dsh-bid-ca-precheck quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **6 declarative rules (BC-001…BC-006)**: Defined in `rules/bid-ca-precheck.yaml` so placeholder lists and high-risk keywords can be tailored without code changes.
- **Zero `error` rulings**: Automated tests assert no rule ever emits `error`; `derived-from-principle` caps at `warn` and `institutional-configuration` caps at `info`, leaving bid evaluation strictly to the evaluation committee.
- **Duplicate & placeholder detection**: `BC-003` checks clause ID uniqueness ignoring whitespace; `BC-006` catches leftover tokens such as `【`, `】`, `{{`, `}}`, `XXX`, `待填`, and `TBD`.
- **No silent passes**: Unconfigured `BC-002` (`values`) and `BC-005` (`highRiskKeywords`) report `skipped` explicitly until populated.

## How It Works

Running purely locally as read-only ESM with zero network or LLM calls, the plugin parses the ledger, evaluates `BC-001…BC-006`, and returns structured `issues`, `skipped`, `warnings`, and a mandatory disclaimer.

![dsh-bid-ca-precheck workflow](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `bid_ca_precheck` | R0 (Read-only) | Evaluates JSON/YAML bid compliance ledgers against BC-001…BC-006 and returns a structured discrepancy report |

See [docs/configuration.md](docs/configuration.md) for all 6 rules, statutory references, and configuration keys.

## Configuration

Works out of the box with `rules/bid-ca-precheck.yaml`. Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. Full details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & offline**: Never alters original ledgers, makes zero network calls, and keeps confidential bid materials local.
- **Ledger pre-check only**: Does not decide bid validity, material deviation, or rejection—those decisions belong solely to the evaluation committee.
- **Input format**: Reads JSON/YAML ledgers natively; convert Excel spreadsheets in chat prior to checking.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **6,214** (2026-10-07 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-bid-ca-precheck); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Configure `BC-002` `values` and `BC-005` `highRiskKeywords` to enforce organization-specific verdict vocabularies and evidence checks.
- Install with the full `tender` suite via [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack tender`).

## FAQ

**Q: Why are `BC-002` and `BC-005` skipped out of the box?**
A: Both require organization-specific lists (`values` and `highRiskKeywords`), which ship empty to avoid guessing; configure them to activate both rules.

**Q: Does `BC-003` treat `3.2` and ` 3.2 ` as duplicates?**
A: Yes. Whitespace is ignored when comparing clause IDs.

**Q: Does `BC-001` judge whether a response substantively satisfies the requirement?**
A: No. It only checks that the `response` column is populated.

## Ecosystem & Interoperability

- Part of the `tender` domain pack in [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
