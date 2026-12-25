# Golden Example — 合格产出的密度与标准参考

> 本文件只展示“什么是好方案摘要”的体量与具体度，不要照抄业务内容。若同级安装了 `patd` 技能，纵向切片 Ticket 的范例见该技能的 `references/GOLDEN_EXAMPLE.md`；单独安装 `pa` 时忽略此提示即可。

## 示例 1：精简方案摘要（小型 SaaS 列表页改版 · Web）
- **目标与范围**：让运营在 3 秒内按状态筛选并批量停用异常任务。Must：搜索、状态筛选、批量停用（带确认与撤销 Toast）、窄屏卡片切换。Out of Scope：任务新建编辑器、历史审计导出。
- **Project profile**：Platform = Web；目标为现代桌面与移动浏览器；验证工具 = Playwright + 截图。
- **已选方向**：Direction A（高密度工具台，左侧筛选栏在 `< 768px` 收纳为底部抽屉），参考 `design-previews/direction-a.html`；拒绝 Direction B（大卡片画廊，单屏信息量过低）。
- **Token 与性能约定**：使用 `--surface / --border / --text-muted / --status-danger` 语义变量（兼容暗色模式）；表格行数字启用 `tabular-nums`；图标统一 `lucide-react` 16px；批量操作栏入/退场用 `transform + opacity`（200ms / 150ms），不动画 `height`；首屏不引入图表库，筛选状态写入 URL query。
- **核心验证接缝（SEAM-01）**：Playwright 在 1280×800 与 390×844 下跑通“筛选 → 选中 2 项 → 确认停用 → 撤销恢复”，并检查 `error` 与 `empty` 状态及无横向溢出。

## 示例 2：精简方案摘要（移动 App 记账首页 · iOS）
- **目标与范围**：让用户在 10 秒内记完一笔支出并看到本月剩余。Must：首页概览、一键记账表单、类别选择、空列表与校验失败状态。Out of Scope：多币种、账单导入、家庭共享。
- **Project profile**：Platform = 移动 App（iOS，SwiftUI）；目标 iOS 16+、iPhone 竖屏；验证工具 = 模拟器截图 + 单元测试。
- **已选方向**：Direction A（单一主数字 + 底部 Tab：概览 / 流水 / 记一笔），参考 `design-previews/direction-a.html`（手机壳 + 屏幕流：概览 → 记一笔 → 完成）；拒绝 Direction B（列表优先，首次打开看不到月度结论）。
- **Token 与平台适配**：Token 走 Asset Catalog Color Set（`surface / primary / danger`）；金额使用等宽数字；主操作固定在拇指可达区，触控目标 ≥ 44pt；尊重安全区与 Dynamic Type。
- **核心验证接缝（SEAM-01）**：`design-previews/direction-a.html` 的屏幕流可点通；模拟器跑“概览 → 记一笔 → 返回概览”并保存三张截图，同时检查空列表、金额校验失败与权限拒绝状态。
