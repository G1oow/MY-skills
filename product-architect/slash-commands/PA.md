# /PA — Start Product Architect

Activate the `pa` skill and follow its `SKILL.md` as the source of truth.

Start the product discovery and planning workflow. Inspect the existing project when available and identify the target platform (web, mobile app, desktop, mini-program, …). Interview the user progressively, propose genuinely distinct visual directions with one independent HTML Preview per direction rendered in the platform-appropriate form (web page at desktop + narrow viewports, mobile app phone frame with a tappable screen flow, desktop window chrome), recommend an architecture, and produce the appropriately sized project Plan / Handoff package.

Do not implement the production application in this command. The only HTML/CSS/JS files created during this workflow are isolated design previews. Finish by summarizing the package and its approval status, then guide the user to:
- `/PADO` when the full plan fits comfortably in one coding session;
- `/PATS` (freeze formal spec to Issue Tracker or local spec) and/or `/PATD` (split into dependency-tracked vertical tickets) when execution needs multiple sessions.
