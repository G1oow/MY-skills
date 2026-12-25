# Next-Step Routing — `/PADO`, `/PATD`, `/PATS`

> `/PA` 与 `/PADO` 共用的下一步路线推荐规则唯一来源（本文件在引用它的技能中随包携带字节一致副本；不要在 SKILL.md 中复述）。

## 命令分工

- `/PADO`：在当前会话执行已确认方案；或传入 Ticket（`/PADO <ticket>`）执行一个单会话纵向切片。
- `/PATD`：把方案或正式 Spec 拆成适配单会话的纵向 Ticket（带真实 `Blocked by` 依赖），发布到 Issue Tracker 或本地 `docs/tickets/<NN>-<slug>.md`；每个 Ticket 各创建 1 个 Issue。
- `/PATS`：把已确认方案冻结为一份正式需求规格（Formal Spec / Decision Record），确认测试/验收接缝后发布到 Issue Tracker 或本地 `docs/specs/<slug>.md`；创建 1 个 Spec Issue。

## 按 scope tier 推荐

| 项目规模（scope tier） | 推荐路径 | 另一选项的适用条件 |
|---|---|---|
| 小型 `small`（单会话可完成） | `/PADO` | 仅在用户明确需要可追踪任务时选 `/PATD` |
| 中型 `standard`（跨会话，决策已集中） | `/PATD` → 每个 Ticket 各开新会话 `/PADO <ticket>` | 需要先对外冻结决策、确认验证接缝或发布正式规格时改选 `/PATS`（可再接 `/PATD`） |
| 大型 / 跨团队 / 需正式规格或 Issue Tracker 发布 | `/PATS` → `/PATD` → 每个 Ticket 各开新会话 `/PADO <ticket>` | — |

## 必须遵守

- 给出**一个明确推荐并附理由**，写明当前 scope tier，同时说明另一选项的适用条件，由用户选择；用户已明确指定 `/PATS` 或 `/PATD` 时直接遵从，不重复劝说。
- 推荐 `/PATS` 或 `/PATD` 时必须讲清 Issue 提交行为：`/PATS` 提交 1 个 Spec Issue，`/PATD` 每个 Ticket 各 1 个 Issue；发布前先展示完整草案/清单并取得用户确认；未配置 Tracker 或无写权限时只写本地文件，不虚报已发布。
