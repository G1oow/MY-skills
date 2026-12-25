# Product Architect — Four-command Skill Pack

Version: **3.1.0**

This package separates discovery/planning, formal spec freezing, multi-session task decomposition, and implementation into four independently invokable Skills. It is **platform-agnostic**: the same workflow covers Web products, mobile apps, desktop apps, mini-programs and other front-end surfaces. Instead of relying on bloated fill-in-the-blank templates, it drives quality through **concise cross-platform engineering standards**, **platform preview specs**, plus **compact golden examples** (plan-summary and ticket examples), keeping only the 3 minimal contract templates needed for cross-session handoff.

- **`/PA`** → `skills/pa/SKILL.md`: progressive discovery, project profile, optional visual directions with independent HTML previews rendered in the platform-appropriate form, architecture proposal, and a right-sized plan package. Does **not** implement production code.
- **`/PATS`** → `skills/pats/SKILL.md`: freezes the approved PA plan into a single formal specification (decision record), confirms testing/verification seams, and publishes to an Issue Tracker or `docs/specs/<slug>.md`. Analogous to Matt Pocock's `/to-spec`.
- **`/PATD`** → `skills/patd/SKILL.md`: splits the plan or formal spec into vertical tracer-bullet tickets sized for one fresh context window each, marks real `Blocked by` edges, quizzes the user before publishing, and writes to an Issue Tracker or `docs/tickets/`. Analogous to Matt Pocock's `/to-tickets`.
- **`/PADO`** → `skills/pado/SKILL.md`: executes either the full approved plan (single-session) or one specific ticket (multi-session), verifies engineering + visual + motion + performance baselines for the target platform, and updates handoff records.

## Platform adapters

The package never assumes a platform:

| Layer | Where it lives | Who decides |
|---|---|---|
| Project profile | `docs/PROJECT_PLAN_INDEX.md` → `Project profile` | `/PA` during discovery (platform, surfaces, constraints, available verification tools) |
| Quality baseline | `skills/pa/references/QUALITY_STANDARD.md` | Cross-platform source of truth, copied byte-identically into every skill that references it |
| Platform preview spec | `skills/pa/references/platforms/{web,mobile-app,desktop}.md` | Preview form per platform is normative (closer to the shipped product than the comparison HTML preview); quality focus and evidence tips are a reference — the agent keeps only what applies and records a one-line reason for deviations |
| Preview form | `/PA` §3 | Web → page at desktop + narrow viewport; mobile app → phone frame with a tappable screen flow; desktop → window chrome |

Previews are always standalone `.html` files openable in a browser; the platform only changes the shell and content organisation.

## Package structure

```text
product-architect/
├── README.md
├── VERSION
├── scripts/
│   ├── check-quality-standard-sync.mjs        # Verifies every shipped shared-reference copy is byte-identical (--sync to fix)
│   └── verify-pack.mjs                        # Verifies VERSION, frontmatter, template versions and in-pack path references
├── skills/
│   ├── pa/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── product-discovery.md
│   │   │   ├── visual-exploration.md
│   │   │   ├── QUALITY_STANDARD.md            # Single authoritative cross-platform baseline
│   │   │   ├── NEXT_STEP_ROUTING.md           # Shared scale routing + Issue Tracker rules (/PA, /PADO)
│   │   │   ├── PLAN_HANDOFF.md                # Shared plan version + status gate rules (all four commands)
│   │   │   ├── platforms/
│   │   │   │   ├── web.md
│   │   │   │   ├── mobile-app.md
│   │   │   │   └── desktop.md
│   │   │   └── GOLDEN_EXAMPLE.md              # Plan-summary density reference
│   │   └── templates/
│   │       └── PROJECT_PLAN_INDEX.md          # Routing anchor only
│   ├── pats/
│   │   ├── SKILL.md
│   │   └── templates/FORMAL_SPEC.md           # Decision-record contract
│   ├── patd/
│   │   ├── scripts/check-handoff.mjs
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   └── GOLDEN_EXAMPLE.md              # Ticket density reference
│   │   └── templates/TICKET.md                # Single-session ticket contract
│   └── pado/
│       ├── SKILL.md
│       └── references/                        # Synced copies for standalone install
│           ├── QUALITY_STANDARD.md
│           ├── NEXT_STEP_ROUTING.md
│           ├── PLAN_HANDOFF.md
│           └── platforms/{web,mobile-app,desktop}.md
└── slash-commands/
    ├── PA.md
    ├── PATS.md
    ├── PATD.md
    └── PADO.md
```

## 3.1 workflow

Reuse an established component for routine changes. Create a single prototype to validate a known design or compare independent previews for open design choices. Explicit user scope wins. A compact index can carry the whole plan.

Keep Plan version stable for progress edits. On material changes, increment it and record affected decisions and acceptance criteria. Reconcile older tickets against the current plan before implementation.

From a project root with Node.js 18+, pass the installed script path, index and local ticket directory:

```sh
node /path/to/skills/patd/scripts/check-handoff.mjs docs/PROJECT_PLAN_INDEX.md docs/tickets
```

Use one Markdown file per ticket with a heading like `# T01: Search`, and list fields for Status, Source plan version and Blocked by (None or comma-separated local IDs). The read-only check skips INDEX.md. It reports structural errors, outdated active tickets and tasks with completed prerequisites. Check external Issue dependencies manually. Plan approval and semantic review still apply.

## Recommended usage

| Scenario | Workflow |
|---|---|
| Small change / fits in 1 session | `/PA` → `/PADO` |
| Approved plan, too big for 1 session | `/PA` → `/PATD` → new session per `/PADO <ticket>` |
| Large project / need formal spec issue first | `/PA` → `/PATS` → `/PATD` → new session per `/PADO <ticket>` |

## Install as Skills

Copy all four skill folders into the same Coding Agent Skills directory (e.g. `.agents/skills/{pa,pats,patd,pado}`), keeping each folder's `references/` and `templates/` alongside its `SKILL.md`. Optionally copy `slash-commands/*.md` into your agent's project command directory.

`pa` and `pado` are self-contained and ship the shared references (`QUALITY_STANDARD.md`, `NEXT_STEP_ROUTING.md`, `PLAN_HANDOFF.md`, `platforms/*.md`). `pats` and `patd` do not carry copies; their templates and shared-rule references point at the `pa`/`pado` skill copies. Installing `pats` or `patd` alone still produces local specs/tickets, but the quality-baseline reference cannot be resolved — record it as `unavailable` and tell the user instead of inventing paths.

## Maintainer check

`skills/pa/references/` holds the shared references: `QUALITY_STANDARD.md` (the single source of truth for the cross-platform quality baseline), `platforms/*.md` (platform preview specs), `NEXT_STEP_ROUTING.md` (scale routing + Issue Tracker rules shared by `/PA` and `/PADO`) and `PLAN_HANDOFF.md` (plan version semantics + status gates shared by all four commands). The other skills reference them instead of restating them, and project docs record only project-specific deltas/exceptions. Every other skill whose `SKILL.md` points at `references/QUALITY_STANDARD.md` must ship byte-identical copies of all shared references (currently `skills/pado/references/`) so it can be installed standalone. After editing a shared reference or any skill, run:

```bash
node scripts/check-quality-standard-sync.mjs          # verify copies (exits 1 on drift)
node scripts/check-quality-standard-sync.mjs --sync   # copy all shared references into every skill that ships copies
node scripts/verify-pack.mjs                          # verify VERSION / README version / template versions / frontmatter names / in-pack path references
node --test scripts/check-handoff.test.mjs            # exercise local ticket and dependency checks
```

Run the checks before committing package changes.

### Manual behavior smoke check

Structural scripts cannot catch a model misreading a skill, so keep this check lightweight: after a behavioral change (not needed for doc-only edits), run one short scenario in a temporary project and inspect the artifacts.

1. **Small Web revamp** — run `/PA` on a one-line brief (e.g. add a status filter and bulk archive to an existing list page), confirm the plan, then run `/PADO`:
   - `/PA` records Project profile `Platform: Web` in `docs/PROJECT_PLAN_INDEX.md` and, once you confirm the plan, moves its status from `ready-for-review` to `approved`;
   - with matching components, the index identifies the reuse target, PA creates no HTML and leaves production code untouched;
   - `/PADO` reports validation tiers honestly, updates acceptance/implementation records, and ends with one clear next-step recommendation.
2. **Mobile app brief** — run `/PA` only on an iOS/Android brief: each direction preview applies the normative phone-shell screen flow (not a web page), with one-line reasons for any quality-focus deviations.

## Migration from 2.x

Version 3.0.0 keeps every command, folder and project-doc path unchanged, but tightens platform handling and terminology:

- Terminology: `platform lens` / “平台镜头” → `platform preview spec` / “平台 Preview 规范” across skills, templates and slash commands.
- Platform preview form is now normative: each direction preview must use the target platform's form (Web page at desktop + narrow viewports; mobile app phone shell with a tappable screen flow; desktop window chrome). Quality focus points, reference thresholds and evidence tips remain reference material — deviations need a one-line reason. In 2.x the whole lens was optional reference material.
- `/PATS`, `/PATD` and `/PADO` now also read the legacy `docs/FRONTEND_ARCHITECTURE.md` when a project already has it.

## Migration from 1.x

Version 2.0.0 generalises the former `frontend-product-architect` package:

- Package folder and name: `frontend-product-architect` → `product-architect`.
- Commands: `/FPA` → `/PA`, `/FPATS` → `/PATS`, `/FPATD` → `/PATD`, `/FPADO` → `/PADO`; skill folders `fpa`/`fpats`/`fpatd`/`fpado` → `pa`/`pats`/`patd`/`pado`.
- Baseline: `FRONTEND_QUALITY_STANDARD.md` → `QUALITY_STANDARD.md` (cross-platform) + `references/platforms/*.md` (platform preview specs).
- Project docs: `docs/FRONTEND_PLAN.md` → `docs/PLAN.md`, `docs/FRONTEND_ARCHITECTURE.md` → `docs/ARCHITECTURE.md`. The skills still read the legacy file names when a project already has them.

## Tool capability and truthfulness

A Skill defines workflow and quality standards; it does not grant terminal, browser, screenshot, filesystem, deployment, or external Issue Tracker permissions. When no external tracker is configured or writable, `/PATS` and `/PATD` fall back cleanly to local Markdown files (`docs/specs/` and `docs/tickets/`). Never claim an unverified operation succeeded.
