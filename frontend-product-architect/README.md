# Frontend Product Architect — Four-command Skill Pack

Version: **1.6.1**

This package separates discovery/planning, formal spec freezing, multi-session task decomposition, and implementation into four independently invokable Skills. Instead of relying on bloated fill-in-the-blank templates, it drives quality through **concise frontend engineering standards** (layout, tokens, theming, motion, Core Web Vitals, accessibility) plus **compact golden examples** (plan-summary and ticket examples), keeping only the 3 minimal contract templates needed for cross-session handoff.

- **`/FPA`** → `skills/fpa/SKILL.md`: progressive discovery, distinct visual directions with independent HTML previews, architecture proposal, and a right-sized plan package. Does **not** implement production code.
- **`/FPATS`** → `skills/fpats/SKILL.md`: freezes the approved FPA plan into a single formal specification (decision record), confirms testing/verification seams, and publishes to an Issue Tracker or `docs/specs/<slug>.md`. Analogous to Matt Pocock's `/to-spec`.
- **`/FPATD`** → `skills/fpatd/SKILL.md`: splits the plan or formal spec into vertical tracer-bullet tickets sized for one fresh context window each, marks real `Blocked by` edges, quizzes the user before publishing, and writes to an Issue Tracker or `docs/tickets/`. Analogous to Matt Pocock's `/to-tickets`.
- **`/FPADO`** → `skills/fpado/SKILL.md`: executes either the full approved plan (single-session) or one specific ticket (multi-session), verifies engineering + visual + motion + performance baselines, and updates handoff records.

## Package structure

```text
frontend-product-architect/
├── README.md
├── VERSION
├── scripts/
│   ├── check-quality-standard-sync.mjs        # Verifies every shipped baseline copy is byte-identical (--sync to fix)
│   └── verify-pack.mjs                        # Verifies VERSION, frontmatter, template versions and in-pack path references
├── skills/
│   ├── fpa/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── FRONTEND_QUALITY_STANDARD.md   # Single authoritative frontend baseline
│   │   │   └── GOLDEN_EXAMPLE.md              # Plan-summary density reference
│   │   └── templates/
│   │       └── PROJECT_PLAN_INDEX.md          # Routing anchor only
│   ├── fpats/
│   │   ├── SKILL.md
│   │   └── templates/FORMAL_SPEC.md           # Decision-record contract
│   ├── fpatd/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   └── GOLDEN_EXAMPLE.md              # Ticket density reference
│   │   └── templates/TICKET.md                # Single-session ticket contract
│   └── fpado/
│       ├── SKILL.md
│       └── references/
│           └── FRONTEND_QUALITY_STANDARD.md   # Synced copy for standalone install
└── slash-commands/
    ├── FPA.md
    ├── FPATS.md
    ├── FPATD.md
    └── FPADO.md
```

## Recommended usage

| Scenario | Workflow |
|---|---|
| Small change / fits in 1 session | `/FPA` → `/FPADO` |
| Approved plan, too big for 1 session | `/FPA` → `/FPATD` → new session per `/FPADO <ticket>` |
| Large project / need formal spec issue first | `/FPA` → `/FPATS` → `/FPATD` → new session per `/FPADO <ticket>` |

## Install as Skills

Install the four skill folders separately into your Coding Agent's Skills directory (e.g. `.agents/skills/{fpa,fpats,fpatd,fpado}`), keeping each folder's `references/` and `templates/` alongside its `SKILL.md`. Optionally copy `slash-commands/*.md` into your agent's project command directory.

## Maintainer check

`skills/fpa/references/FRONTEND_QUALITY_STANDARD.md` is the single source of truth for the frontend quality baseline; the other skills reference it instead of restating it, and project docs record only project-specific deltas/exceptions. Every other skill whose `SKILL.md` points at `references/FRONTEND_QUALITY_STANDARD.md` must ship a byte-identical copy (currently `skills/fpado/references/`) so it can be installed standalone. After editing the baseline or any skill, run:

```bash
node scripts/check-quality-standard-sync.mjs          # verify copies (exits 1 on drift)
node scripts/check-quality-standard-sync.mjs --sync   # copy the fpa baseline into every skill that ships a copy
node scripts/verify-pack.mjs                          # verify VERSION / README version / template versions / frontmatter names / in-pack path references
```

The two scripts are the manual gate for this package; run them before committing changes to it.

## Tool capability and truthfulness

A Skill defines workflow and quality standards; it does not grant terminal, browser, screenshot, filesystem, deployment, or external Issue Tracker permissions. When no external tracker is configured or writable, `/FPATS` and `/FPATD` fall back cleanly to local Markdown files (`docs/specs/` and `docs/tickets/`). Never claim an unverified operation succeeded.
