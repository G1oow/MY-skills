# release-notes-skills

Agent 技能集合仓库。目前提供 `release-notes` 技能：把最近的提交记录（或你指定的版本 / 范围）整理成分组的发布说明，并支持按需生成 CHANGELOG.md 章节、PR Release Body 与 Slack 公告。

## 包含的技能

| 技能 | 用途 | 位置 |
| --- | --- | --- |
| `release-notes` | 把提交记录整理为 Added / Changed / Fixed / Removed / Security 分组的发布说明，并支持多格式输出与迁移检查 | [`release-notes/SKILL.md`](release-notes/SKILL.md) |

### release-notes

- **触发方式**：由用户显式调用（`disable-model-invocation: true`），参数为 `[version-or-range]`。
- **参数规则**：
  - 含 `..` 的范围 → 直接按该范围取日志，如 `v1.2.0..v1.3.0`；
  - 已存在的 tag / 版本 → 取上一个 tag 到该 tag 的提交；
  - 尚未存在的版本名 → 取最新 tag 到 `HEAD` 的提交；
  - 命令失败或范围内无提交时直接停止，不编造发布内容。
- **PR 信息**：在 `gh` 可用时通过 `gh api` 读取 PR 标题、描述与标签，辅助分类和合并；不可用时仅使用提交信息。
- **输出**：默认直接输出 Markdown（不整体包进围栏代码块），按 Added → Changed → Fixed → Removed → Security 顺序分组（空分组省略；中文请求使用 新增 / 变更 / 修复 / 移除 / 安全），正文直接从首个分组标题开始（不添加标题行、分隔符、引导段或版本号，GitHub 标题已提供版本号），分组之间用 `---` 分隔，每条要点附对应 `#PR` 与相关 issue 引用（如 `(#123)` / `(#123, fixes #456)`，无则省略）；有破坏性变更或迁移时追加 `升级说明`（Upgrade notes）；也支持按需输出 CHANGELOG.md 章节、PR Release Body 和 Slack 公告。
- **迁移检查**：使用 `git diff <last-tag>..HEAD --name-only -- ':(top,glob)**/migrations/**'` 检查新增迁移；发现迁移时在输出前提醒部署前需要执行的操作，无法检查时标记 `[NOT CHECKED]`。
- **权限**：只读的 `git log`、`git describe`、`git diff`、`git tag`、`git show`，以及用于补充 PR 信息的 `gh api`；不会改动工作区。

## 安装

把 `release-notes` 目录复制到你的 Agent 技能目录即可，例如：

```powershell
# Windows
Copy-Item -Recurse .\release-notes "$HOME\.agents\skills\release-notes"
```

```bash
# macOS / Linux
cp -R ./release-notes ~/.agents/skills/release-notes
```

## 使用

在对话中调用技能并提供可选参数：

```text
/release-notes
/release-notes v1.3.0
/release-notes v1.2.0..v1.3.0
```

技能会在目标仓库中执行 `git log`，过滤掉重构、依赖升级、纯测试、CI 与内部文档等用户不可见的改动，再按 Conventional Commits 语义归类为对使用者可读的条目；可按需补充 PR 信息并将技术描述转换为产品语言。可在请求中指定输出格式（CHANGELOG.md 章节、PR Release Body、Slack 公告）或要求仅预览。

> [!NOTE]
> 该技能默认只读，仅在用户明确确认后写入 `CHANGELOG.md`；不会提交、打 tag、推送或创建 PR。

## 仓库结构

```text
.
├── release-notes/
│   └── SKILL.md   # 技能定义与指令
├── AGENTS.md      # 项目约定与渲染示例 note
└── README.md
```
