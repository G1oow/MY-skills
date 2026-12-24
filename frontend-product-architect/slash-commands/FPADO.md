# /FPADO — Execute the FPA Project Plan or a Single Ticket

Activate the `fpado` skill and follow its `SKILL.md` as the source of truth.

Locate and read either:
- the specific ticket passed as an argument (e.g., `/FPADO T01`, issue URL/number, or `docs/tickets/01-*.md`) when running in multi-session ticket mode (verify its `Blocked by` dependencies first and read only its referenced context slice); or
- the project plan package produced by `/FPA` (prefer `docs/PROJECT_PLAN_INDEX.md`; for small projects use `docs/FRONTEND_PLAN.md`) when executing directly in one session.

Inspect the current repository before changing code. Execute the approved scope and selected design direction, follow the documented architecture and shared frontend quality standard, run available checks, inspect actual browser rendering when tools permit, fix issues, and update implementation, ticket handoff, and acceptance records.

Do not restart the full discovery interview or silently change confirmed requirements. If no plan package/ticket exists, a blocking dependency is incomplete, or a critical decision is unresolved, explain the blocker and ask only the minimum necessary question. Never claim a test, screenshot, browser check, deployment, or external action succeeded unless it actually did.
