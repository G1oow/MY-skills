# release-notes-skills

Agent 技能集合仓库。目前提供 `release-notes` 技能：把最近的提交记录（或你指定的版本 / 范围）整理成分组的发布说明，用于回答「这个版本改了什么」「帮我写 release notes / changelog」。

## 包含的技能

| 技能 | 用途 | 位置 |
| --- | --- | --- |
| `release-notes` | 把提交记录整理为 Added / Changed / Fixed / Removed / Security 分组的发布说明 | [`release-notes/SKILL.md`](release-notes/SKILL.md) |

### release-notes

- **触发方式**：由用户显式调用（`disable-model-invocation: true`），参数为 `[version-or-range]`。
- **参数规则**：
  - 含 `..` 的范围 → 直接按该范围取日志，如 `v1.2.0..v1.3.0`；
  - 已存在的 tag / 版本 → 取上一个 tag 到该 tag 的提交；
  - 尚未存在的版本名 → 取最新 tag 到 `HEAD` 的提交；
  - 命令失败或范围内无提交时直接停止，不编造发布内容。
- **输出**：一个 fenced Markdown 代码块，按 Added → Changed → Fixed → Removed → Security 顺序分组（空分组省略；中文请求使用 # 新增 / # 变更 / # 修复 / # 移除 / # 安全），有破坏性变更时追加 `# 升级说明`（Upgrade notes）；不主动修改 `CHANGELOG.md`。
- **权限**：只读的 `git log`、`git describe`，不会改动工作区。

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

技能会在目标仓库中执行 `git log`，过滤掉重构、依赖升级、纯测试、CI 与内部文档等用户不可见的改动，再按 Conventional Commits 语义归类为对使用者可读的条目。

> [!NOTE]
> 该技能只读，不会提交或修改仓库文件。需要写入 `CHANGELOG.md` 时请明确要求。

## 仓库结构

```text
.
├── release-notes/
│   └── SKILL.md   # 技能定义与指令
├── AGENTS.md      # 项目约定与渲染示例 note
└── README.md
```
