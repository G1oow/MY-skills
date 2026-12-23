---
name: release-notes
description: Turns the recent commits, or a range you name, into grouped release notes in Added, Changed, Fixed, Removed and Security sections, and can also draft a CHANGELOG.md section, a PR release body, or a product-focused Slack announcement. Use when the user asks for release notes, a changelog entry, what changed in a version, or a release announcement.
argument-hint: [version-or-range]
disable-model-invocation: true
allowed-tools: Bash(git log *), Bash(git describe *), Bash(git diff *), Bash(git tag *), Bash(git show *), Bash(gh api *)
---

## Recent commits

!`git log --no-merges --oneline -30`

## Instructions

### 1. Choose the commits

1. Read the list above. Choose the commits to summarize:
   - If $ARGUMENTS names a range (it contains `..`), run `git log --no-merges --oneline <range>` and use its output instead.
   - If it names a single version or tag `<ref>`:
     - If `git log --no-merges --oneline -1 <ref>` succeeds, `<ref>` exists. Find the previous tag with `git describe --tags --abbrev=0 <ref>^`: when that succeeds, log `<prev>..<ref>`; when it fails (no earlier tag), log `<ref>`.
     - If `git log --no-merges --oneline -1 <ref>` fails, treat `<ref>` as the upcoming version name. Find the latest tag with `git describe --tags --abbrev=0`: when that succeeds, log `<latest>..HEAD`; when it fails (no tags yet), log the full history with `git log --no-merges --oneline`.
   - If a log command fails, report the bad range and stop; do not invent a release.
2. If the chosen log has no commits, say there is nothing to release for that range and stop. Do not invent changes.
3. Keep only commits a user of the project would notice. Drop refactors, dependency bumps, test-only changes, CI and internal docs. Merge several commits about the same change into one bullet. If nothing remains, say so and stop.
4. Enrich the remaining commits with PR context when available:
   - For commits that reference a PR (for example `(#123)`), fetch PR details with `gh api repos/{owner}/{repo}/pulls/<number>` (title, description, labels); `gh api repos/{owner}/{repo}/commits/<sha>/pulls` also lists PRs for a commit. Substitute `{owner}` and `{repo}` from `git remote -v`.
   - Use PR titles, descriptions and labels to categorize and merge changes.
   - Also collect related issue references from commit messages and PR descriptions (for example `fixes #456`, `closes #456`, or `#456`).
   - If `gh` is unavailable, unauthenticated, or the API call fails, continue with commit messages only and state that PR context was unavailable. Do not block.

### 2. Categorize and transform

- Map Conventional Commits to sections: `feat` → Added; `fix` → Fixed; `perf` and user-visible behavior changes → Changed; deprecated or removed features → Removed; security fixes → Security. Strip the `type(scope):` prefix from the bullet text. When the user's request is in Chinese, use the Chinese headings `新增`, `变更`, `修复`, `移除` and `安全`.
- Treat breaking changes (`!` or `BREAKING CHANGE:`) as changes needing an `Upgrade notes` entry.
- Drop non-user-facing work: `refactor`, `chore`, `docs`, `test` and `style` commits, dependency bumps, CI changes and internal docs. If a refactor or style change has a user-visible effect, describe that effect instead and include it.
- Convert technical language into product language using the transformation table below.

### 3. Group and write

1. Group what remains under these headings, in this order, and leave out any heading with nothing under it. Use the headings in the same language as the user's request; when the request is in Chinese, use `新增`, `变更`, `修复`, `移除` and `安全`:
   - Added / 新增
   - Changed / 变更
   - Fixed / 修复
   - Removed / 移除
   - Security / 安全
2. Write one bullet per user-visible change, in the present tense, naming the feature rather than the file. Write the bullets in the same language as the user's request. When a bullet corresponds to a PR, append the PR reference like `(#123)` (multiple: `(#123, #456)`); omit the PR reference only when no PR is available. When the change also fixes or relates to an issue, include the issue reference in the same parentheses, for example `(#123, fixes #456)` or `(#123, #456)`; use `fixes` or `closes` when the commit or PR says it resolves the issue.
3. Add a short `Upgrade notes` section (`升级说明` in Chinese) after the headings when a change needs action (`!` or `BREAKING CHANGE:` in a commit, a removed/renamed API, or a required database migration), naming what breaks and what to do instead.
4. Separate each subsequent section with a Markdown horizontal rule (`---`) on its own line before the section heading. Do not put a separator at the top of the body or before the first section heading.
5. Start the body directly with the first section heading (for example `### 新增` or `### Added`); do not put a title line, intro paragraph, version line, or summary before it. The release title supplied by the platform (for example a GitHub Release title) already shows the version, so do not repeat it in the body.

### 4. Check database migrations

Before finalizing, check for new migration files since the last release tag:

```bash
git diff <last-tag>..HEAD --name-only -- ':(top,glob)**/migrations/**'
```

- If migration files are found, show a prominent alert before the notes: list the migration files and the action required before deployment (for example, run the project's migration command).
- If the command succeeds and lists no files, show: `✅ [OK] No database migrations required`.
- If there is no previous tag or the command fails, show: `[NOT CHECKED] Database migrations: <reason>`. Never claim there are none in this case.
- The pathspec only covers folders named `migrations`. If the project keeps migrations elsewhere (for example `db/migrate/`), add that path to the check, or report `[NOT CHECKED]` if you cannot tell where they live.

Example alert format:

> [!CAUTION]
> **Database migrations required**
> - `20251210123456_add_feature_description`
> Action required before deployment: `<migration-command>`

### 5. Show a short summary

If you include a compact summary, place it after the release notes, never before the first section heading. Keep it short with the counts you found: commits, PRs merged (when available), features, bug fixes, improvements, and the database migration status.

### 6. Output formats

Default to the grouped release notes below when the user does not name a format. Output normal Markdown (headings, lists, inline code) directly; do not wrap the whole output in a fenced code block. Use the section headings in the same language as the request (`新增`, `变更`, `修复`, `移除`, `安全`, `升级说明` in Chinese), include each bullet's related PR and issue references like `(#123)` or `(#123, fixes #456)` when available, and start directly with the first section heading: do not add a title line, separator, intro paragraph, version line, or summary before it.

#### Grouped release notes (default)

Start directly with the first section heading:

```markdown
### Added
- ... (#123)

---

### Changed
- ... (#123)
```

#### CHANGELOG.md section (technical, for developers)

When the user asks for a changelog entry or CHANGELOG.md section:

```markdown
## [<version>]

### Objective
<1-2 sentence summary>

### New Features
#### <Feature Name> (#PR)
- **Description**: ...
- **Impact**: ...

### Bug Fixes
- **<Module>**: <description> (#issue, [error-tracker] ISSUE-XX)

### Technical Improvements
#### Performance / UI/UX / Architecture
- <description>

### Database Migrations
- <migration details, only if applicable>

### Statistics
- PRs: X
- Features: Y
- Bugs: Z
```

#### PR release body (semi-technical)

When the user asks for a PR release body, draft it in this shape. If `.github/PULL_REQUEST_TEMPLATE/release.md` exists in the target repository, follow that template instead.

- Objective summary
- Features with spec links
- Bug fixes with issue / error-tracker references
- Improvements by category
- Migration instructions
- Deployment checklist

#### Slack announcement (product-focused)

When the user asks for a Slack announcement, draft a non-technical message. If `.github/COMMUNICATION_TEMPLATE/slack-release.md` exists in the target repository, follow that template instead.

- Non-technical language aimed at end users, admins and stakeholders
- Focus on user impact
- Include the PR link for traceability
- Include a short statistics summary
- Use emojis sparingly for readability

#### Preview only

If the user asks to preview release notes without writing files, show the requested outputs and do not write anything.

### 7. Scope and workflow rules

This skill only reads git history and drafts text. It writes `CHANGELOG.md` only after the user explicitly confirms. It never commits, tags, pushes, or opens a PR itself; the surrounding release workflow (version bump, release PR, tag, announcement) is performed by the maintainer.

Do not edit `CHANGELOG.md` unless the user asks.

## Tech-to-product transformation

| Technical | Product |
| --- | --- |
| "N+1 query optimization with DataLoader" | "Faster list loading" |
| "AI embeddings implementation with pgvector" | "New intelligent search" |
| "Fix scope permissions in getPermissionScope()" | "Fixed access permissions bug" |
| "Migration webpack -> Turbopack" | *Do not communicate* |
| "React hooks refactoring" | *Do not communicate* |
| "Fix N+1 in user loaders" | "Performance improvement" |
| "Add retry logic for DB connection errors" | "Better connection stability" |

## Commit categories

| Prefix | Category | Release notes section | Include in Slack? |
| --- | --- | --- | --- |
| `feat:` | New Features | Added | Yes |
| `fix:` | Bug Fixes | Fixed | Yes (if user-facing) |
| `perf:` | Performance | Changed | Yes (simplified) |
| `security:` | Security | Security | Yes |
| `refactor:` | Architecture | Changed only if user-visible, otherwise drop | No |
| `chore:` | Maintenance | Drop | No |
| `docs:` | Documentation | Drop | No |
| `test:` | Tests | Drop | No |
| `style:` | Style | Drop | No |

## Commands used

```bash
# Get the last release tag
git tag --sort=-v:refname | head -n 1

# List commits since a tag
git log <tag>..HEAD --oneline --no-merges

# Fetch PR details ({owner}/{repo} from git remote -v)
gh api repos/{owner}/{repo}/pulls/<number>

# Inspect a commit
git show --stat <sha>

# Detect database migrations since the last tag
git diff <last-tag>..HEAD --name-only -- ':(top,glob)**/migrations/**'
```

## Tips

- Run from the repository root and ensure `gh` CLI is authenticated when PR context is wanted.
- Review generated content before publishing; adjust product language for the audience.
- Use the preview mode when the user wants to see output without writing files.
