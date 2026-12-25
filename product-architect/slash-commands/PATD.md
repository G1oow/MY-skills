# /PATD — Split PA Plan or Spec into Executable Tickets

Activate the `patd` skill and follow its `SKILL.md` as the source of truth.

Locate the PA plan package (`docs/PROJECT_PLAN_INDEX.md` or `docs/PLAN.md`) and/or formal spec produced by `/PATS`. Break the work into vertical tracer-bullet tickets sized to fit a single fresh coding-agent context window, explicitly declare real `Blocked by` dependencies, order any required prefactoring first, and quiz the user on granularity and blocking edges before publishing.

Publish approved tickets to the configured Issue Tracker (using native blocking/sub-issue links when supported) or to local numbered Markdown files under `docs/tickets/` (or `.scratch/<feature>/issues/`). Do not implement production code in this command.
