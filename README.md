# MY-skills

> 一套可直接放进 Coding Agent 技能目录的 Agent Skills：把提交记录整理成发布说明，以及把前端想法一路推到可执行、可交付的四命令前端产品架构工作流。

| 技能 | 一句话作用 |
| --- | --- |
| [`release-notes`](release-notes/SKILL.md) | 读取 `git log`，输出按分组整理的发布说明 / Changelog 草稿 |
| [`frontend-product-architect`](frontend-product-architect/README.md) | `/FPA` → `/FPATS` → `/FPATD` → `/FPADO` 四命令，覆盖需求发现、正式规格、任务拆分到实施验证 |

## release-notes

把「这个版本改了什么」变成可直接粘贴的发布说明。由用户显式调用（`disable-model-invocation: true`），只使用只读的 `git log` / `git describe`。

```text
/release-notes
/release-notes v1.3.0
/release-notes v1.2.0..v1.3.0
```

- **参数规则**：含 `..` 的范围直接取日志；已存在的 tag 取上一 tag 到该 tag；尚未存在的版本名取最新 tag 到 `HEAD`；命令失败或范围内无提交时直接停止，不编造内容。
- **筛选与归类**：过滤重构、依赖升级、纯测试、CI 与内部文档等用户不可见改动；按 Conventional Commits 映射到 Added → Changed → Fixed → Removed → Security，同一改动的多条提交合并为一条。
- **输出**：一个 fenced Markdown 代码块，直接从首个分组标题开始；中文请求使用中文分组标题（`### # 新增` 等），有破坏性变更时追加升级说明。

> [!NOTE]
> 该技能默认只读，不会创建或修改 `CHANGELOG.md`；需要写入文件时请明确说明。

## frontend-product-architect

当前版本 **1.6.1**（见 [`frontend-product-architect/VERSION`](frontend-product-architect/VERSION)）。把「想法 → 方案 → 正式规格 → 纵向任务 → 实施验证」拆成四个可独立调用的 Skill，共用同一份前端质量标准，并按项目规模裁剪流程。

| 命令 | Skill | 职责 |
| --- | --- | --- |
| `/FPA` | [`fpa`](frontend-product-architect/skills/fpa/SKILL.md) | 项目侦察、渐进式访谈、2–3 个独立 HTML 视觉方向、前端架构与方案包；不写正式业务代码 |
| `/FPATS` | [`fpats`](frontend-product-architect/skills/fpats/SKILL.md) | 把方案包冻结为正式需求规格（Decision Record），先确认测试/验收接缝，再发布到 Issue Tracker 或 `docs/specs/` |
| `/FPATD` | [`fpatd`](frontend-product-architect/skills/fpatd/SKILL.md) | 拆成适配单会话的纵向 Ticket，标注真实 `Blocked by` 依赖，确认粒度后发布到 Issue Tracker 或 `docs/tickets/` |
| `/FPADO` | [`fpado`](frontend-product-architect/skills/fpado/SKILL.md) | 按已确认方案或单个 Ticket 实施，运行检查、视觉审查、修复并同步交付记录 |

选择哪条路径取决于规模：

| 场景 | 流程 |
| --- | --- |
| 小改动，单会话能做完 | `/FPA` → `/FPADO` |
| 方案已确认，但单会话做不完 | `/FPA` → `/FPATD` → 每个 Ticket 新开会话 `/FPADO <ticket>` |
| 大型项目，需要先固化正式规格 | `/FPA` → `/FPATS` → `/FPATD` → 每个 Ticket 新开会话 `/FPADO <ticket>` |

> [!IMPORTANT]
> Skill 只定义工作流与质量标准，不授予终端、浏览器、截图、文件系统或外部 Issue Tracker 权限。未配置或不可写的 Tracker 会回退到本地 `docs/specs/` 与 `docs/tickets/`；未实际执行的验证不会被声明为通过。

详细结构、安装说明与维护命令见 [`frontend-product-architect/README.md`](frontend-product-architect/README.md)。

## 安装

`release-notes` 为单文件技能，整个目录复制到 Agent 技能目录即可：

```powershell
# Windows
Copy-Item -Recurse .\release-notes "$HOME\.agents\skills\release-notes"
```

```bash
# macOS / Linux
cp -R ./release-notes ~/.agents/skills/release-notes
```

`frontend-product-architect` 需把 `skills/` 下的四个目录分别复制到技能目录，保持各自的 `SKILL.md` 与 `references/`、`templates/` 同级：

```powershell
# Windows
foreach ($s in 'fpa','fpats','fpatd','fpado') {
  Copy-Item -Recurse "./frontend-product-architect/skills/$s" "$HOME/.agents/skills/$s"
}
```

```bash
# macOS / Linux
for s in fpa fpats fpatd fpado; do
  cp -R "./frontend-product-architect/skills/$s" ~/.agents/skills/$s
done
```

可选：把 `frontend-product-architect/slash-commands/*.md` 复制到项目的命令目录，即可使用 `/FPA`、`/FPATS`、`/FPATD`、`/FPADO`。

## 维护命令

修改 `frontend-product-architect` 后运行以下两条命令，二者是技能包的提交门禁（需要 Node.js）：

```bash
node frontend-product-architect/scripts/check-quality-standard-sync.mjs   # 校验质量标准副本字节一致，加 --sync 同步
node frontend-product-architect/scripts/verify-pack.mjs                   # 校验 VERSION、README 版本、frontmatter、模板版本与包内路径引用
```

## 仓库结构

```text
.
├── release-notes/
│   └── SKILL.md                          # release-notes 技能定义与指令
├── frontend-product-architect/           # 前端产品架构四命令技能包
│   ├── README.md                         # 包内详细说明与维护命令
│   ├── VERSION
│   ├── scripts/                          # check-quality-standard-sync.mjs、verify-pack.mjs
│   ├── skills/{fpa,fpats,fpatd,fpado}/   # 四个独立 Skill（各含 SKILL.md 与 references/templates）
│   └── slash-commands/                   # 可选 /FPA /FPATS /FPATD /FPADO 命令封装
├── AGENTS.md                             # 项目约定与 release-notes 渲染示例 note
└── README.md
```
