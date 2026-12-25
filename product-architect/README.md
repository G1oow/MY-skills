# Product Architect — Four-command Skill Pack

Version: **3.0.0**

This package separates discovery/planning, formal spec freezing, multi-session task decomposition, and implementation into four independently invokable Skills. It is **platform-agnostic**: the same workflow covers Web products, mobile apps, desktop apps, mini-programs and other front-end surfaces. Instead of relying on bloated fill-in-the-blank templates, it drives quality through **concise cross-platform engineering standards**, **platform preview specs**, plus **compact golden examples** (plan-summary and ticket examples), keeping only the 3 minimal contract templates needed for cross-session handoff.

- **`/PA`** → `skills/pa/SKILL.md`: progressive discovery, project profile, distinct visual directions with independent HTML previews rendered in the platform-appropriate form, architecture proposal, and a right-sized plan package. Does **not** implement production code.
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
| Preview form | `/PA` §3.3 | Web → page at desktop + narrow viewport; mobile app → phone frame with a tappable screen flow; desktop → window chrome |

Previews are always standalone `.html` files openable in a browser; the platform only changes the shell and content organisation.

## Package structure

```text
product-architect/
├── README.md
├── VERSION
├── scripts/
│   ├── check-quality-standard-sync.mjs        # Verifies every shipped baseline + platform-preview-spec copy is byte-identical (--sync to fix)
│   └── verify-pack.mjs                        # Verifies VERSION, frontmatter, template versions and in-pack path references
├── skills/
│   ├── pa/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── QUALITY_STANDARD.md            # Single authoritative cross-platform baseline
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
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   └── GOLDEN_EXAMPLE.md              # Ticket density reference
│   │   └── templates/TICKET.md                # Single-session ticket contract
│   └── pado/
│       ├── SKILL.md
│       └── references/                        # Synced copies for standalone install
│           ├── QUALITY_STANDARD.md
│           └── platforms/{web,mobile-app,desktop}.md
└── slash-commands/
    ├── PA.md
    ├── PATS.md
    ├── PATD.md
    └── PADO.md
```

## Recommended usage

| Scenario | Workflow |
|---|---|
| Small change / fits in 1 session | `/PA` → `/PADO` |
| Approved plan, too big for 1 session | `/PA` → `/PATD` → new session per `/PADO <ticket>` |
| Large project / need formal spec issue first | `/PA` → `/PATS` → `/PATD` → new session per `/PADO <ticket>` |

## Install as Skills

Install the four skill folders separately into your Coding Agent's Skills directory (e.g. `.agents/skills/{pa,pats,patd,pado}`), keeping each folder's `references/` and `templates/` alongside its `SKILL.md`. Optionally copy `slash-commands/*.md` into your agent's project command directory.

## Maintainer check

`skills/pa/references/QUALITY_STANDARD.md` is the single source of truth for the cross-platform quality baseline, and `skills/pa/references/platforms/*.md` are the platform preview specs. The other skills reference them instead of restating them, and project docs record only project-specific deltas/exceptions. Every other skill whose `SKILL.md` points at `references/QUALITY_STANDARD.md` must ship byte-identical copies of the baseline **and** the platform preview specs (currently `skills/pado/references/`) so it can be installed standalone. After editing the baseline, a preview spec or any skill, run:

```bash
node scripts/check-quality-standard-sync.mjs          # verify copies (exits 1 on drift)
node scripts/check-quality-standard-sync.mjs --sync   # copy the pa baseline + platform preview specs into every skill that ships copies
node scripts/verify-pack.mjs                          # verify VERSION / README version / template versions / frontmatter names / in-pack path references
```

The two scripts are the manual gate for this package; run them before committing changes to it.

## Migration from 1.x

Version 2.0.0 generalises the former `frontend-product-architect` package:

- Package folder and name: `frontend-product-architect` → `product-architect`.
- Commands: `/FPA` → `/PA`, `/FPATS` → `/PATS`, `/FPATD` → `/PATD`, `/FPADO` → `/PADO`; skill folders `fpa`/`fpats`/`fpatd`/`fpado` → `pa`/`pats`/`patd`/`pado`.
- Baseline: `FRONTEND_QUALITY_STANDARD.md` → `QUALITY_STANDARD.md` (cross-platform) + `references/platforms/*.md` (platform preview specs).
- Project docs: `docs/FRONTEND_PLAN.md` → `docs/PLAN.md`, `docs/FRONTEND_ARCHITECTURE.md` → `docs/ARCHITECTURE.md`. The skills still read the legacy file names when a project already has them.

## Tool capability and truthfulness

A Skill defines workflow and quality standards; it does not grant terminal, browser, screenshot, filesystem, deployment, or external Issue Tracker permissions. When no external tracker is configured or writable, `/PATS` and `/PATD` fall back cleanly to local Markdown files (`docs/specs/` and `docs/tickets/`). Never claim an unverified operation succeeded.
