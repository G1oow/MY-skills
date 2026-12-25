# /PADO — Execute the PA Project Plan or a Single Ticket

Activate the `pado` skill and follow its `SKILL.md` as the source of truth.

Locate and read either:
- the specific ticket passed as an argument (e.g., `/PADO T01`, issue URL/number, or `docs/tickets/01-*.md`) when running in multi-session ticket mode (check source plan version and approval, verify its `Blocked by` dependencies first and read only its referenced context slice); or
- the project plan package produced by `/PA` (prefer `docs/PROJECT_PLAN_INDEX.md`; for small projects use `docs/PLAN.md`) when executing directly in one session.

Inspect the current repository before changing code. Execute the approved scope and selected design direction, follow the documented architecture and shared quality standard plus the platform preview spec that matches the project profile, run available checks, inspect real runtime rendering for the target platform (browser, simulator/device, or desktop window) when tools permit, fix issues, and update implementation, ticket handoff, and acceptance records.

Do not restart the full discovery interview or silently change confirmed requirements. If no plan package/ticket exists, a blocking dependency is incomplete, or a critical decision is unresolved, explain the blocker and ask only the minimum necessary question. Never claim a test, screenshot, runtime check, deployment, or external action succeeded unless it actually did.
