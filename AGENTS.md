# 项目约定（AGENTS.md）

本仓库维护 Agent 技能，目前包含 `release-notes`（见 `release-notes/SKILL.md`）与 `product-architect` 产品架构四命令技能包（`pa` / `pats` / `patd` / `pado`，见 `product-architect/README.md`，Web / 移动 App / 桌面端等平台通用）。

`product-architect` 的共享参考（跨平台质量基线 `QUALITY_STANDARD.md`、平台 Preview 规范 `platforms/`、下一步路由 `NEXT_STEP_ROUTING.md`、方案版本与状态门禁 `PLAN_HANDOFF.md`）唯一来源是其 `skills/pa/references/`；SKILL.md 中按路径引用质量基线的其它技能必须随包携带字节一致的副本。修改技能包后运行 `node product-architect/scripts/check-quality-standard-sync.mjs`（或追加 `--sync` 同步副本），并运行 `node product-architect/scripts/verify-pack.mjs`（校验 VERSION、README 版本、frontmatter、模板版本与包内路径引用）。

## 渲染示例 note

修改 `release-notes` 技能的输出格式或渲染相关规则时，使用下面这篇 note 作为标准渲染示例，对比修改前后的渲染产物：

- 修改前：按当前 `SKILL.md` 的输出约定生成并渲染这篇 note。
- 修改后：按新规则生成并渲染同一篇 note，直观列出可见差异（标题、分组、列表、行内代码等）。

示例 note（`v1.3.0`）原文如下：

````markdown
版本 `v1.3.0`（versionCode 148）

APK 由 GitHub Actions 使用项目自有密钥签名，可直接下载覆盖安装；
应用内的「检查更新」会读取这个 Release。

## Added

- 搜索新增「最旧」排序以及年份、月份筛选（内置 / 混合模式）
- 每日签到展示金币与经验奖励回执，支持查看补签额度并选择不晚于今天的日期补签
- 签到页新增签到历史，按年份查看月份卡片，有图片时加载展示
- 漫画评论页与「我的评论」支持删除本人发布的顶层评论与回复，确认后刷新列表
- 屏蔽标签页新增「JM 账号屏蔽标签（服务端）」，展示编辑权限、等级、锁定原因、冷却与下次可编辑时间及确认预览，支持全量保存或清空并在保存后重新核对
- 设置页分组支持点击标题折叠与展开，并保留折叠状态

## Changed

- 内置数据源适配 JM App 3 接口，官方 APP API 版本对齐 2.1.15 并遵循库内置与服务端下发的动态版本
- 收藏列表改用原生排序，在「收藏时间」与「漫画更新时间」之间切换，缓存按排序、文件夹与登录会话隔离
- 每周必看改为按期数、分栏与页码请求服务端分页，使用服务端返回的当前页与总数，跨页去重并在空页、无新增或累计达到总数时停止
- 搜索的排序、年份、月份或搜索词变化时从第一页重新加载；修改搜索词重置年份与月份，分类排行不受年份与月份影响

## Fixed

- 修复内置接口页码小于 1 时触发异常的问题
- 修复每周必看仅取第一期后在客户端切片、无法浏览整期及越界重复页导致重复条目或无限加载的问题
- 修复签到日历初始月份错误与跨月日期标记异常的问题

## Security

- 内置登录会话与 Cookie 改由客户端托管，支持 JWT / AVS Cookie、自动续登与同源隔离；登录失败不覆盖现有会话，跨数据源按 Cookie 变化同步，退出登录清理服务端会话与本地 Cookie

## Upgrade notes

- 如需使用年份 / 月份筛选、补签、签到历史、删除评论或账号级屏蔽标签，请切换到「内置 API」或「混合」数据源；网络模式下这些入口隐藏或提示不支持
- 本地屏蔽标签与备份格式保持不变，无需迁移
````
