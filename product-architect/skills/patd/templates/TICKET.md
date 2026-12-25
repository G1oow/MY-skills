# <ID>: <Short Descriptive Title>

- Status: `ready-for-agent` / `in-progress` / `done` / `blocked`
- Source Spec / Plan: `<Issue # or docs/specs/<slug>.md or docs/PROJECT_PLAN_INDEX.md or docs/PLAN.md>`
- Blocked by: `None (can start immediately)` or `<T01, T02 / #issue>`
- Blocks: `<T03 / #issue>` or `None`
- Target session budget: 1 fresh `/PADO` session（≤ 3 个主要页面/屏幕/窗口或组件区域 · ≤ 2 个 AC · 无新架构决策）
- 模板说明：本文件仅作骨架；按实际填写并删除不适用的行与章节，禁止保留空字段或占位内容。模板版本：3.0.0（与包 `VERSION` 同步，由 `scripts/verify-pack.mjs` 校验）

## What it delivers (vertical slice)
Describe the end-to-end user-observable or independently verifiable behavior this ticket makes work. Do not write a horizontal layer-by-layer checklist.

## Minimal context to read
> 只列实际存在的文件；缺少独立文档时回退到 `docs/PLAN.md` 对应章节，不要引用不存在的文件。

- Platform / Preview 形态: <Web 页面 / 移动 App 手机壳屏幕流 / 桌面窗口壳 …>
- Design preview: `design-previews/<file>.html` (relevant section: )
- Design tokens: `docs/DESIGN_SYSTEM.md` 或 `docs/PLAN.md` (section: )
- Architecture / routes / navigation: `docs/ARCHITECTURE.md` 或 `docs/PLAN.md` (section: )
- Quality baseline: `pa` / `pado` 技能携带的 `references/QUALITY_STANDARD.md` (key dimensions for this slice: ) + platform preview spec `references/platforms/<platform>.md`（适用时）+ 项目级增量/例外（如有）；未安装时写 `unavailable`
- Related IDs: `DEC-XX`, `SEAM-XX`, `AC-XX`

## Definition of Done
- [ ] Core end-to-end behavior works and can be verified on its own.
- [ ] Applicable states handled (`loading`, `empty`, `error`, `disabled`, `focus-visible`, etc.).
- [ ] Target-platform form verified for the touched surface（Web 视口 / 模拟器或真机 / 窗口…），or noted if the tool is unavailable.
- [ ] Relevant lint / typecheck / tests / build pass and commands are recorded.
- [ ] Ticket status updated and progress logged for the next session.

## Out of scope for this ticket
- <填写本 Ticket 明确不做的事项；无则删除本节>

## Handoff log (filled by `/PADO`)
- Changed files:
- Commands & results:
- Verification tier (`implemented` / `build-verified` / `test-verified` / `runtime-verified` / `visually-reviewed`):
- Notes / follow-ups for next ticket:
