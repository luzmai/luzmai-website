# Agent guidelines — luzmai.com

Instructions for agents working on the public website, and for the person who runs them. The product and its words are decided in `luzmai-core` (the glossary, the claims) and in the design canvas; this file is how work is done here.

## Harness

| Layer               | Committed source                           | Sync                     | Output                                          |
| ------------------- | ------------------------------------------ | ------------------------ | ----------------------------------------------- |
| Project rules       | `.rulesync/rules/`                         | `pnpm sync:rules`        | `CLAUDE.md`, `.claude/rules/`, `.cursor/rules/` |
| Commands and skills | `.rulesync/commands/`, `.rulesync/skills/` | `pnpm sync:rules`        | `/web-*`                                        |
| MCP                 | `.rulesync/mcp.json`                       | `pnpm sync:rules`        | `.mcp.json`, `.cursor/mcp.json`                 |
| OpenSpec            | `openspec/config.yaml`                     | `pnpm sync:openspec`     | `/opsx:*`                                       |
| Stack skills        | `skills-lock.json`                         | `pnpm sync:stack-skills` | `.agents/skills/`, linked in `.claude/skills/`  |

`pnpm sync:agents` runs the three syncs in that order. Run it after `pnpm install` on a fresh clone, and after pulling a change to `openspec/config.yaml` or `skills-lock.json`. The git hooks in `.githooks/` (`pnpm install` turns them on) run only `pnpm sync:rules`, after a pull, a merge, or a branch switch, as in `luzmai-core`; they never run OpenSpec or the skill fetcher. `pnpm exec rulesync generate --check` says whether the rule output is current.

The output is not committed, except `CLAUDE.md` (so a session that has not synced still reads the rules) and `.claude/settings.json` (the read-only commands agents may run without asking). Do not edit generated files by hand.

**Rulesync and stale files.** Rulesync runs with `delete: false` (`rulesync.jsonc`), because its delete also removes OpenSpec's commands, the stack-skill links, and `CLAUDE.local.md`. Instead, `scripts/sync-rules.sh` first removes only what rulesync owns: `.claude/rules/`, `.cursor/rules/`, and the `web-*` commands and skills (a locked stack skill named `web-*`, such as `web-perf`, stays). A renamed or removed rule, command, or skill leaves nothing behind.

**OpenSpec profile.** `/opsx:*` come from OpenSpec 1.x, which still writes command files (2.x does not). OpenSpec reads which workflows to install from a global config, so `scripts/sync-openspec.sh` gives it a config home inside the repository (`.openspec-home/`, gitignored) with the profile `custom` and the workflows `propose`, `explore`, `new`, `continue`, `apply`, `ff`, `sync`, `verify`, `archive`. Every machine gets the same commands, nothing is written to the person's home, and the sync fails if `/opsx:verify` is missing. Telemetry is off (`OPENSPEC_TELEMETRY=0`) in the script and in `.claude/settings.json`.

**Stack skills.** Skill selection is the first step of `/web-start`. The only skills an agent may read are keys of `skills-lock.json`; the table is `openspec/references/agent-skills-routing.md`. Each lock entry pins a GitHub repository, a full commit SHA, the skill's folder, its licence (read from the repository's licence file), and the sha256 of every file. `scripts/sync-stack-skills.mjs`, with no dependency, downloads a skill only when it is missing or its files differ, refuses any file whose hash differs, links it into `.claude/skills/`, and removes a skill that left the lock. A skill is added, updated, or removed by editing `skills-lock.json` in a pull request, with the new commit looked up (never a branch name) and its licence checked: only licences a company may use (MIT, Apache-2.0, and the like; never a non-commercial one).

`CLAUDE.local.md` is local and gitignored. It names the Main Reference App and holds the pattern `pnpm check:reference` reads (`.rulesync/rules/reference-app.md`). A worktree under `.worktrees/` reads the main checkout's copy.

## Sources

| When                                        | Read                                                  |
| ------------------------------------------- | ----------------------------------------------------- |
| Layout, hierarchy, copy of a page           | `design/` and `design/README.md`                      |
| Values: color, type, spacing, radii, shadow | The tokens in `src/styles/`, written from Fundamentos |
| What the site may claim                     | `docs/claims-and-words.md`                            |
| The words, in Spanish and English           | `luzmai-core`, `docs/design/glossary.md`              |
| What to build                               | The LUZWEB issue in Linear (team Luzmai Website)      |

## Loop

```text
/web-start LUZWEB-###
  → /web-recon
  → /opsx:propose → /opsx:apply → /opsx:verify → /opsx:sync → /opsx:archive   (with spec only)
  → /web-review
  → /web-open-pr
```

`/web-auto LUZWEB-###` runs that loop and stops at an open pull request with green CI. The issue's `RECOMMENDED WORKFLOW` line decides whether propose through archive run (`.rulesync/rules/openspec-workflow.md`). A missing line means `with spec`.

Once the pull request is open, `/web-pr-review <number> --comment` runs the independent reviewer from a fresh session. It posts a commented review and never approves.

## Checks

| Command                | Runs in CI                                                                                                                                                                                                                        |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check`           | yes                                                                                                                                                                                                                               |
| `pnpm lint`            | yes                                                                                                                                                                                                                               |
| `pnpm build`           | yes                                                                                                                                                                                                                               |
| `pnpm check:built`     | yes, after the build: languages, canonicals and `hreflang`; the analytics beacon, in the default build, production, and production with the beacon forced on; the sitemap, the JSON-LD and the Open Graph images (`tests/built/`) |
| `pnpm test`            | yes                                                                                                                                                                                                                               |
| lychee over `dist/`    | yes, the `links` job, on the production build: every internal link, fragment and asset, and every external link; the exclusions and when each ends are in `lychee.toml`                                                           |
| `pnpm check:reference` | no: it needs `CLAUDE.local.md`; run it locally                                                                                                                                                                                    |

A change to a page or a component adds screenshots at 1440 and 390 (Playwright MCP) next to the artboard, and Lighthouse scores.

## Git

- One issue, one branch: `luzweb-<id>-short-slug`, cut from `origin/main`, usually in its own worktree under `.worktrees/`. A pull request that does only part of an issue uses a branch name without the key and says `Part of LUZWEB-<id>`.
- Pull request into `main`. Squash merge. The branch is deleted on merge.
- Never commit or push on `main`. Never rebase or force-push a branch that has a pull request; merge `origin/main` into it. Never `git stash` in a shared clone.
- Commit messages are Conventional Commits, in English, with the issue key at the end of the subject.

## Done

- The checks above ran on the final head and the pull request shows their output.
- The agent that wrote the change does not approve, merge, or enable auto-merge. The orchestrator checks the evidence and enables auto-merge.
- Linear closes the issue when the pull request merges. The agent does not mark it Done.

## Scope

Stay inside the issue. Do not edit files another open issue owns. Do not commit secrets or personal data. Do not weaken a check or a rule to make it pass. Do not invent copy or a claim.
