# Plan Handoff — 方案版本与状态门禁

> `/PA`、`/PATS`、`/PATD`、`/PADO` 共用的方案版本规则与状态门禁唯一来源（由 `skills/pa/references/` 统一维护，随共享参考同步到携带副本的技能，如 `pado`；不要在 SKILL.md 中复述）。

## 1. Plan version 语义

- 方案版本独立于技能包版本，从 `1` 开始或沿用项目已有版本规则。
- 范围、设计、架构或验收条件实质变化时递增版本号，同时追加变更摘要与受影响的 `DEC` / `AC` ID，并重新核对审批状态和关联 Spec、Ticket。
- 进度更新、状态勾选与 Handoff log 补充不改变方案版本。
- 旧方案缺少版本号时记 `unknown`，注明手工核对依据；不编造版本号。

## 2. Source plan version 核对

- 下游产物（Formal Spec、Ticket）写入创建时的 `Source plan version`；执行或更新前与 `docs/PROJECT_PLAN_INDEX.md` 的当前 Plan version 比较。
- 版本不一致、缺失或为 `unknown` 时，先核对受影响的决策、验收项、设计与依赖：
  - 证据充分且判定无影响：记录核对依据并同步来源版本；
  - 无法确认影响：暂停受影响部分并列出待更新内容，其余不受影响的工作可继续，未确认的范围交回用户。
- 不得只改 `Source plan version` 绕过核对；远端更新需授权。

## 3. Plan status 门禁

| Plan status | 含义 | 下游（`/PATS`、`/PATD`、`/PADO`）可执行的动作 |
|---|---|---|
| `approved` | 用户已明确确认完整方案 | 生成并发布正式 Spec；拆分并发布 Ticket；按方案范围直接执行 |
| `ready-for-review` | 方案已交付、尚未获完整确认 | 直接采用 `confirmed` 决策，产出草案与无争议的准备工作；其余按下条处理 |
| `draft` | 方案未成熟 | 不猜测关键决策、不进行大规模实施、不发布正式 Spec 或 Ticket；指出风险并建议先回到 `/PA`，只做明确无争议的准备 |

`ready-for-review` 下拟采用任何 `recommended`（Agent 推荐）决策时，先一次性列出「本次拟采用的推荐决策清单」（范围、设计方向、架构、Token 等）并取得用户一句话确认后才能落地；仍有关键设计/架构决策未选定时暂停该部分，只问最关键的一个问题。不得把推荐项写成已确认，也不得发布为已确认的正式 Spec 或 Ticket。

- `/PA` 交付时默认标记 `ready-for-review`，只有用户明确确认完整方案后才标记 `approved`。
- 用户明确表示“按目前方案开始做”“按你的推荐定”或已确认推荐决策清单后，按用户授权记录并继续，不重复要求确认。
