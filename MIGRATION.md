# Migration & Consolidation Notice (`dsh-bid-ca-precheck` → `dsh-bid-qual-check`)

> **Status**: Planned consolidation under the PerryLink DSH `0.4.0-alpha.1` A/B/C Three-Tier Operating Model.

## 中文说明

招投标合规预检能力将统一以高下载量标杆包 **`dsh-bid-qual-check`** 为核心入口进行收敛，减少多包并行维护成本。现有本地安装可继续离线运行，新项目建议优先使用 `dsh-bid-qual-check` 或通过 `dsh-check-pack` 的 `tender` 领域包按需加载。

## English Summary

Bid compliance pre-checks in `dsh-bid-ca-precheck` are scheduled to consolidate into **`dsh-bid-qual-check`** (or via the `tender` domain pack in `dsh-check-pack`). Existing local installations continue working offline.
