# Screenshot Storyboard — `dsh-bid-ca-precheck`

## Existing Visual Assets

- `docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png` — Tool card showcase.
- `docs/assets/quickstart.png` — Quickstart execution screenshot on `samples/quickstart/input/BC-001-unsafe.json`.
- `docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg` — Read-only rule evaluation workflow diagram.

## Recommended Capture Frames (1440×900, Sanitized)

1. **Frame 1 — Quickstart Discrepancy Report**: Run `bid_ca_precheck` on `samples/quickstart/input/BC-001-unsafe.json` showing the 1 `warn` finding, exact row/column locator, and `skipped: 2` summary (`BC-002`, `BC-005`).
2. **Frame 2 — Custom Vocabulary & Placeholder Catch**: Demonstrate a sanitized ledger catching `BC-003` whitespace-normalized duplicate clause IDs and `BC-006` leftover placeholders (`TBD` / `待填`).
3. **Frame 3 — Non-Binding Disclaimer & R0 Boundary**: Highlight the mandatory evaluation-committee disclaimer and offline R0 read-only badge.
