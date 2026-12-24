# MY-skills — Agent 技能集合

Agent 技能集合仓库。目前提供 `release-notes` 技能：把最近的提交记录（或你指定的版本 / 范围）整理成分组的发布说明，用于回答「这个版本改了什么」「帮我写 release notes / changelog」。同时收录 `frontend-product-architect` 前端产品架构四命令技能包（`/FPA` → `/FPATS` → `/FPATD` → `/FPADO`），覆盖从需求发现、正式规格、任务拆分到实施验证的完整流程。

## 包含的技能

| 技能 | 用途 | 位置 |
| --- | --- | --- |
| `release-notes` | 把提交记录整理为 Added / Changed / Fixed / Removed / Security 分组的发布说明 | [`release-notes/SKILL.md`](release-notes/SKILL.md) |
| `fpa` | 渐进式需求发现、视觉方向与前端架构规划，产出项目方案包（`/FPA`） | [`frontend-product-architect/skills/fpa/SKILL.md`](frontend-product-architect/skills/fpa/SKILL.md) |
| `fpats` | 将方案包冻结为正式需求规格并确认测试/验收接缝（`/FPATS`） | [`frontend-product-architect/skills/fpats/SKILL.md`](frontend-product-architect/skills/fpats/SKILL.md) |
| `fpatd` | 将方案包或正式规格拆为带 `Blocked by` 依赖的纵向单会话 Ticket（`/FPATD`） | [`frontend-product-architect/skills/fpatd/SKILL.md`](frontend-product-architect/skills/fpatd/SKILL.md) |
| `fpado` | 执行已确认的方案包或单个 Ticket，完成验证并回写交付记录（`/FPADO`） | [`frontend-product-architect/skills/fpado/SKILL.md`](frontend-product-architect/skills/fpado/SKILL.md) |

### release-notes

- **触发方式**：由用户显式调用（`disable-model-invocation: true`），参数为 `[version-or-range]`。
- **参数规则**：
  - 含 `..` 的范围 → 直接按该范围取日志，如 `v1.2.0..v1.3.0`；
  - 已存在的 tag / 版本 → 取上一个 tag 到该 tag 的提交；
  - 尚未存在的版本名 → 取最新 tag 到 `HEAD` 的提交；
  - 命令失败或范围内无提交时直接停止，不编造发布内容。
- **输出**：一个 fenced Markdown 代码块，按 Added → Changed → Fixed → Removed → Security 顺序分组（空分组省略；中文请求使用 # 新增 / # 变更 / # 修复 / # 移除 / # 安全），有破坏性变更时追加 `# 升级说明`（Upgrade notes）；不主动修改 `CHANGELOG.md`。
- **权限**：只读的 `git log`、`git describe`，不会改动工作区。

### frontend-product-architect

前端产品架构四命令技能包（版本见 [`frontend-product-architect/VERSION`](frontend-product-architect/VERSION)），把「想法 → 方案 → 正式规格 → 纵向任务 → 实施验证」拆成四个可独立调用的 Skill，并共用一份权威前端质量标准：

| 命令 | Skill | 职责 |
| --- | --- | --- |
| `/FPA` | `fpa` | 项目侦察、渐进式访谈、2–3 个独立 HTML 视觉方向、架构方案与按规模裁剪的方案包；不写正式业务代码 |
| `/FPATS` | `fpats` | 将方案包收敛为正式需求规格，先确认测试/验收接缝，再发布到 Issue Tracker 或 `docs/specs/` |
| `/FPATD` | `fpatd` | 拆解为单会话可完成的纵向 Ticket，标注真实 `Blocked by` 依赖，确认后发布到 Issue Tracker 或 `docs/tickets/` |
| `/FPADO` | `fpado` | 按已确认方案或单个 Ticket 实施，运行验证、视觉审查、修复并同步交付记录 |

- **推荐流程**：小型任务 `/FPA → /FPADO`；跨会话 `/FPA → /FPATD → /FPADO <ticket>`；大型项目 `/FPA → /FPATS → /FPATD → /FPADO <ticket>`。
- **安装**：将 `frontend-product-architect/skills/` 下的四个目录（`fpa`、`fpats`、`fpatd`、`fpado`）分别复制到 Agent 技能目录，保持各自 `references/`、`templates/` 与 `SKILL.md` 同级；可选把 `frontend-product-architect/slash-commands/*.md` 复制到项目命令目录。
- **说明**：详细安装、维护检查（质量基线同步脚本与包一致性校验脚本）与版本信息见 [`frontend-product-architect/README.md`](frontend-product-architect/README.md)。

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
│   └── SKILL.md                          # release-notes 技能定义与指令
├── frontend-product-architect/           # 前端产品架构四命令技能包
│   ├── README.md
│   ├── VERSION
│   ├── scripts/                          # check-quality-standard-sync.mjs（基线副本同步）、verify-pack.mjs（包一致性校验）
│   ├── skills/{fpa,fpats,fpatd,fpado}/   # 四个独立 Skill（各含 SKILL.md 与 references/templates）
│   └── slash-commands/                   # 可选 /FPA /FPATS /FPATD /FPADO 命令封装
├── AGENTS.md                             # 项目约定与渲染示例 note
└── README.md
```
