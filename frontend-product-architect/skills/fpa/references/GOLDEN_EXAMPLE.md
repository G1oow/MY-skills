# Golden Example — 合格产出的密度与标准参考

> 本文件只展示“什么是好方案摘要”的体量与具体度，不要照抄业务内容。若同级安装了 `fpatd` 技能，纵向切片 Ticket 的范例见该技能的 `references/GOLDEN_EXAMPLE.md`；单独安装 `fpa` 时忽略此提示即可。

## 示例：精简方案摘要（小型 SaaS 列表页改版）
- **目标与范围**：让运营在 3 秒内按状态筛选并批量停用异常任务。Must：搜索、状态筛选、批量停用（带确认与撤销 Toast）、移动端卡片切换。Out of Scope：任务新建编辑器、历史审计导出。
- **已选方向**：Direction A（高密度工具台，左侧筛选栏在 `< 768px` 收纳为底部抽屉），参考 `design-previews/direction-a.html`；拒绝 Direction B（大卡片画廊，单屏信息量过低）。
- **Token 与性能约定**：使用 `--surface / --border / --text-muted / --status-danger` 语义变量（兼容暗色模式）；表格行数字启用 `tabular-nums`；图标统一 `lucide-react` 16px；批量操作栏入/退场用 `transform + opacity`（200ms / 150ms），不动画 `height`；首屏不引入图表库，筛选状态写入 URL query。
- **核心验证接缝（SEAM-01）**：Playwright 在 1280×800 与 390×844 下跑通“筛选 → 选中 2 项 → 确认停用 → 撤销恢复”，并检查 `error` 与 `empty` 状态及无横向溢出。
