# Golden Example — /PATD Ticket 密度与标准参考

> 本文件只展示“什么是好的纵向切片 Ticket”的体量与具体度，不要照抄业务内容。若同级安装了 `pa` 技能，方案摘要范例见该技能的 `references/GOLDEN_EXAMPLE.md`；单独安装 `patd` 时忽略此提示即可。文档路径只写实际存在的文件；缺少独立文档时回退到 `docs/PLAN.md` 对应章节。

## 合格的纵向切片 Ticket（Web）
- **T01: 筛选状态与 URL 同步（单条端到端链路）**
 - `Blocked by`: `None (can start immediately)`
 - **交付行为**：用户输入关键词或切换状态标签后，列表实时过滤、URL query 同步、刷新页面保留筛选状态；空结果展示可一键清空的 Empty 状态。
 - **最小上下文**：`design-previews/direction-a.html`（筛选工具栏）、`docs/DESIGN_SYSTEM.md`（语义 Token 与 Input/Chip 状态；若无独立文档则用 `docs/PLAN.md` 对应章节）、`SEAM-01`。
 - **DoD**：桌面与 390px 均可操作且无溢出；聚焦框清晰、键盘可切换标签；`lint / typecheck / build` 与筛选单测通过；状态与 `Handoff log` 已更新。

## 合格的纵向切片 Ticket（移动 App）
- **T02: 记一笔表单的校验与提交（单条端到端链路）**
 - `Blocked by`: `T01`
 - **交付行为**：在“记一笔”屏幕输入金额、选择类别并保存，返回概览后本月剩余立即更新；金额为空或超限时给出内联错误，保存中显示 loading 且禁止重复提交。
 - **最小上下文**：`design-previews/direction-a.html`（手机壳屏幕流中的“记一笔”）、`docs/DESIGN_SYSTEM.md`（颜色 Token 与按钮状态）、`SEAM-01`、`references/platforms/mobile-app.md`（触控目标、键盘避让、安全区）。
 - **DoD**：模拟器上“概览 → 记一笔 → 返回概览”可跑通并附截图；空/错误/加载态均可见；单测与构建通过；Ticket 状态与 `Handoff log` 已更新。

- **反例（禁止横切）**：~~“T01 创建所有类型；T02 写完所有 UI 组件；T03 接全部接口；T04 补移动端和状态。”~~
