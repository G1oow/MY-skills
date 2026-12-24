# /FPATS — Convert FPA Plan Package into a Formal Spec

Activate the `fpats` skill and follow its `SKILL.md` as the source of truth.

Locate the approved FPA plan package (prefer `docs/PROJECT_PLAN_INDEX.md`; for small projects use `docs/FRONTEND_PLAN.md`). Synthesize the already-settled product decisions, selected design direction, architecture boundaries, exclusions, and acceptance criteria into a single formal specification (decision record), confirm the testing/verification seams with the user, and publish it to the configured Issue Tracker (or fall back to a local Markdown spec file when no tracker is configured).

Do not restart the discovery interview, invent unapproved decisions, or start implementing production code. Never publish to an external Issue Tracker without user confirmation of the final spec draft.
