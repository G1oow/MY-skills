# Web Lens — 参考镜头（不是强制清单）

> 当 Project Profile 的 Platform 为 Web（网站、Web 应用、管理后台、H5）时按需读取。只采用对项目成立的维度；偏离在方案或验收记录里写一句理由即可。通用判断标准仍以 `references/QUALITY_STANDARD.md` 为准。

## 质量关注点
- **结构**：明确窄屏、中屏、宽屏的结构变化意图，定义导航、表格、图表、筛选器和弹窗的小屏方案；断点前后无跳变、重叠、裁切或非预期横向溢出；至少验证 1 个移动视口与 1 个桌面视口。
- **Token 与主题**：语义 Token 用 CSS Variables / Tailwind `@theme` 等承载；暗色/多主题独立调校。
- **交互**：`focus-visible` 可见焦点、键盘 Tab 顺序、弹窗可退出；Hover 不得成为触屏获取关键信息的唯一方式。
- **动效**：优先 `transform` / `opacity` / `clip-path`，按 `prefers-reduced-motion` 降级；处理退场、连续点击打断与骨架屏切换抖动。
- **性能（默认目标）**：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1（第 75 百分位，移动端视为关键场景）；图片预留宽高、现代格式、非首屏懒加载；字体 `font-display: swap` 与子集/预加载；路由级或重型依赖按需加载。
- **无障碍**：语义化 HTML、可见焦点、表单标签与错误提示、充足触控目标。
- **安全**：外链带 `rel="noopener noreferrer"`；`target="_blank"` 不泄露 `window.opener`；默认不启用 `dangerouslySetInnerHTML` / `v-html` / `innerHTML`。

## 证据方式
- 启动真实项目，在浏览器打开实际运行页面；至少一个桌面视口 + 一个窄屏视口，复杂布局再加关键断点。
- 有 Playwright / 截图工具时跑关键流程并保存截图；动效无法靠截图验证时实际触发进场/退场/连续点击打断并记录，或注明未验证。
- 没有浏览器/截图工具时如实说明，可用构建、测试与静态检查替代，但不得声称已查看截图。

## Preview form
- 每个方向一个独立 `.html` 页面本体，桌面 + 窄屏两个视口即可体现响应式。
- 用内联 CSS/JS/SVG 与本地模拟数据；不依赖必须联网的 CDN。
