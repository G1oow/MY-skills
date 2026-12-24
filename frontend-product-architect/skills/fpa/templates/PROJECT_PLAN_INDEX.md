# Project Plan Index

> FPA 项目方案包的唯一入口。`/FPADO`、`/FPATS`、`/FPATD` 优先读取本文件定位其余文档，并按状态执行。

> 模板说明：本文件仅作骨架；按项目实际填写，删除不适用的行与章节，禁止保留空字段或占位内容。模板版本：1.6.1（与包 `VERSION` 同步，由 `scripts/verify-pack.mjs` 校验）。

## Project metadata
- Project name:
- Generated date:
- Plan version:
- Project type:
- Scope tier: small / standard / large
- Existing project or greenfield:

## Plan status
- Status: `draft` / `ready-for-review` / `approved`
- Last reviewed:
- User approval / decision note:

## Selected design
- Selected direction:
- Preview entry: `design-previews/index.html`
- Selected Preview file:
- User-confirmed design decisions:
- Pending design decisions:

## Technical baseline
- Framework / rendering:
- Routing:
- Styling / component system:
- State / data strategy:
- Existing assets to reuse:

## Source-of-truth documents
> 标准档文档为推荐清单而非强制清单：未生成的可选文档在本表写明“并入哪份文档”或“为何不需要”；中型项目可合并为一份决策密度高的 `docs/FRONTEND_PLAN.md`。通用质量基线来自 Skill 的 `references/FRONTEND_QUALITY_STANDARD.md`，不在项目内重复拷贝。

| Document | Path | Status / notes |
|---|---|---|
| Product Brief | `docs/PRODUCT_BRIEF.md` or `docs/FRONTEND_PLAN.md` | |
| Design Directions | `docs/DESIGN_DIRECTIONS.md` | |
| Design System | `docs/DESIGN_SYSTEM.md` | |
| Frontend Architecture | `docs/FRONTEND_ARCHITECTURE.md` | |
| Implementation Plan | `docs/IMPLEMENTATION_PLAN.md` | |
| Quality baseline deltas（通用基线不拷贝） | `docs/DESIGN_SYSTEM.md` 或 `docs/FRONTEND_PLAN.md` 对应章节 | |
| Acceptance Checklist | `docs/ACCEPTANCE_CHECKLIST.md` | |
| Formal Spec (`/FPATS`, optional) | `docs/specs/<slug>.md` or Issue URL | |
| Ticket Breakdown (`/FPATD`, optional) | `docs/tickets/INDEX.md` or Issue list | |

## Decisions
| ID | Decision | Status (confirmed / recommended / pending) | Rationale / owner |
|---|---|---|---|
| DEC-01 | | | |

## Scope boundaries
- Must:
- Later:
- Out of scope:
- Assumptions:
- Risks / blockers:

## Execution handoff
- Single-session implementation: `/FPADO`
- Multi-session formal spec (optional): `/FPATS`
- Multi-session task split (optional): `/FPATD`
- Multi-session ticket execution: `/FPADO <ticket-id | issue | path>`
- First milestone / frontier ticket:
- Known prerequisites:
- Do not change without approval:

## Implementation status
- Status: not started / in progress / blocked / complete
- Last implementation update:
- Deviations from plan:
- Outstanding acceptance items:
