# Working on SWE OS

This repo is the SWE OS itself. Read [PROJECT.md](PROJECT.md) for what's in progress and what's deferred. If you were sent here to build a different project, work from that project's folder instead: this file and PROJECT.md only cover changing SWE OS.

- Use the SWE OS skills on this repo too. Start at [skills/README.md](skills/README.md).
- The Markdown in `core/`, `profile/`, `skills/`, and `templates/` is the content. `src/` only renders it. Never copy content into `src/`.
- Each idea lives in one place: principles for judgment, concerns for risks, guides for teaching, skills for workflow, profile for Tommy's preferences. Link instead of repeating.
- All writing follows [profile/voice.md](profile/voice.md) and [profile/writing.md](profile/writing.md). Read both before editing any page.
- Guides you draft stay `status: draft` until Tommy reviews them.
- Agents merge their own tooling, harness, and eval PRs once the gate in [rule 14](skills/README.md#rules-for-every-task) passes. Changes to `profile/`, the track, guides, or the rules wait for Tommy's approval.
- Prefer deleting guidance that doesn't help over adding more. Agent guidance covers only what models don't do well by default, plus Tommy's preferences. Prefer outcomes and limits over step-by-step procedure. A rule stays if evals show it helps; rerun them on each new model and delete what stops helping.
- Use Node from `.nvmrc` (`nvm use`). Run `npm run check`. For site changes, also run `npm run test:browser` and look at the pages at phone and desktop widths.
- `npm run dev` live-reloads Markdown edits. The sidebar is built from the file list at startup, so restart it after adding or removing a page.
- Public repo: no employer code, internal names, credentials, private incidents, or personal details (real email addresses, phone numbers, addresses, account IDs). Examples use reserved domains like `example.com`. Never paste a real key into a file, a commit, or the chat. The pre-commit hook and CI scan for secrets, and the hooks also check Tommy's private terms list, including what Claude Code posts with `gh`. Never bypass them with `--no-verify`.
- To release: bump the version in `package.json` and `.claude-plugin/plugin.json` (validate checks they match), move CHANGELOG's Unreleased notes under the new version, merge, then `gh release create vX.Y.Z --target main`. Installed plugins update only when the version changes.
- PROJECT.md is the tracker. Update its Next list, Decisions, and Gaps in the same PR as the work that changes them. Don't claim eval results nobody ran.
- When a session hits friction caused by SWE OS guidance, fix the file that caused it or note it in PROJECT.md. The OS improves from real use, including by deleting rules.
