---
name: release-notes
description: Turns the recent commits, or a range you name, into grouped release notes in Added, Changed, Fixed, Removed and Security sections. Use when the user asks for release notes, a changelog entry, or what changed in a version.
argument-hint: [version-or-range]
disable-model-invocation: true
allowed-tools: Bash(git log *), Bash(git describe *)
---

## Recent commits

!`git log --no-merges --oneline -30`

## Instructions

1. Read the list above. Choose the commits to summarize:
   - If $ARGUMENTS names a range (it contains `..`), run `git log --no-merges --oneline <range>` and use its output instead.
   - If it names a single version or tag `<ref>`:
     - If `git log --no-merges --oneline -1 <ref>` succeeds, `<ref>` exists. Find the previous tag with `git describe --tags --abbrev=0 <ref>^`: when that succeeds, log `<prev>..<ref>`; when it fails (no earlier tag), log `<ref>`.
     - If `git log --no-merges --oneline -1 <ref>` fails, treat `<ref>` as the upcoming version name. Find the latest tag with `git describe --tags --abbrev=0`: when that succeeds, log `<latest>..HEAD`; when it fails (no tags yet), log the full history with `git log --no-merges --oneline`.
   - If a log command fails, report the bad range and stop; do not invent a release.
2. If the chosen log has no commits, say there is nothing to release for that range and stop. Do not invent changes.
3. Keep only commits a user of the project would notice. Drop refactors, dependency bumps, test-only changes, CI and internal docs. Merge several commits about the same change into one bullet. If nothing remains, say so and stop.
4. Map Conventional Commits to sections: `feat` → Added; `fix` → Fixed; `perf` and user-visible behavior changes → Changed; deprecated or removed features → Removed; security fixes → Security. Strip the `type(scope):` prefix from the bullet text.
5. Group what remains under these headings, in this order, and leave out any heading with nothing under it. When the user's request is in Chinese, use the Chinese headings with a leading hashtag followed by a space, e.g. `### # 新增`, `### # 变更`, `### # 修复`, `### # 移除` and `### # 安全`:
   - Added / # 新增
   - Changed / # 变更
   - Fixed / # 修复
   - Removed / # 移除
   - Security / # 安全
6. Write one bullet per user-visible change, in the present tense, naming the feature rather than the file. Write the bullets in the same language as the user's request.
7. Add a short Upgrade notes section (`### # 升级说明` in Chinese) after the headings when a change needs action (`!` or `BREAKING CHANGE:` in a commit, or a removed/renamed API), naming what breaks and what to do instead.
8. Do not add a title line, a separate version line (such as `版本 v1.3.0（versionCode 148）`), or an opening intro paragraph in the body; start directly with the first section heading (`### Added` or its localized equivalent).

Format the notes as one fenced markdown block, starting directly with the first section heading:

```markdown
### Added
- ...
```

Do not edit CHANGELOG.md unless the user asks.
