# Project Plan Index

> PA 项目方案包的唯一入口。`/PADO`、`/PATS`、`/PATD` 优先读取本文件定位其余文档，并按状态执行。

> 模板说明：本文件仅作骨架；按项目实际填写，删除不适用的行与章节，禁止保留空字段或占位内容。模板版本：3.1.0（与包 `VERSION` 同步，由 `scripts/verify-pack.mjs` 校验）。

## Project metadata
- Project name:
- Generated date:
- Plan version: 1
- Revision history (version, changed DEC / AC IDs, summary):
- Project type:
- Scope tier: small / standard / large
- Existing project or greenfield:

## Project profile
- Platform: Web / 移动 App / 桌面端 / 小程序 / 其他
- Surface & form（页面 / 屏幕 / 窗口 / 其他）:
- Stack / rendering:
- Target devices / OS / browsers:
- Constraints（品牌、设备、时间、上架或分发限制等）:
- Available verification tools（浏览器、模拟器或真机、截图、测试框架）:
- Platform preview spec applied: `references/platforms/<platform>.md` 或 none

## Plan status
- Status: `draft` / `ready-for-review` / `approved`
- Last reviewed:
- User approval / decision note:

## Selected design
- Design approach: reuse / single / compare
- Reused component or behavior (reuse only):
- Selected direction:
- Preview entry: `design-previews/index.html`
- Preview 形态（页面 / 手机壳屏幕流 / 窗口壳）:
- Selected Preview file:
- User-confirmed design decisions:
- Pending design decisions:

## Technical baseline
- Framework / rendering:
- Routing / navigation:
- Styling or theme / component system:
- State / data strategy:
- Existing assets to reuse:

## Source-of-truth documents
> 标准档文档为推荐清单而非强制清单：未生成的可选文档在本表写明“并入哪份文档”或“为何不需要”；中型项目可合并为一份决策密度高的 `docs/PLAN.md`。通用质量基线来自 Skill 的 `references/QUALITY_STANDARD.md` 与平台 Preview 规范，不在项目内重复拷贝。

| Document | Path | Status / notes |
|---|---|---|
| Product Brief | `docs/PRODUCT_BRIEF.md` or `docs/PLAN.md` | |
| Design Directions | `docs/DESIGN_DIRECTIONS.md` | |
| Design System | `docs/DESIGN_SYSTEM.md` | |
| Architecture | `docs/ARCHITECTURE.md` or `docs/PLAN.md` | |
| Implementation Plan | `docs/IMPLEMENTATION_PLAN.md` | |
| Quality baseline deltas（通用基线不拷贝） | `docs/DESIGN_SYSTEM.md` 或 `docs/PLAN.md` 对应章节 | |
| Acceptance Checklist | `docs/ACCEPTANCE_CHECKLIST.md` | |
| Formal Spec (`/PATS`, optional) | `docs/specs/<slug>.md` or Issue URL | |
| Ticket Breakdown (`/PATD`, optional) | `docs/tickets/INDEX.md` or Issue list | |

## Decisions
| ID | Decision | Status (confirmed / recommended / pending) | Rationale / owner |
|---|---|---|---|
| DEC-01 | | | |

## Scope boundaries
- Acceptance criteria (AC ID and observable behavior, if inline):
- Must:
- Later:
- Out of scope:
- Assumptions:
- Risks / blockers:

## Execution handoff
- Single-session implementation: `/PADO`
- Multi-session formal spec (optional): `/PATS`
- Multi-session task split (optional): `/PATD`
- Multi-session ticket execution: `/PADO <ticket-id | issue | path>`
- First milestone / frontier ticket:
- Known prerequisites:
- Do not change without approval:

## Implementation status
- Status: not started / in progress / blocked / complete
- Last implementation update:
- Deviations from plan:
- Outstanding acceptance items:
