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

`pnpm sync:rules` runs all three: rulesync, then OpenSpec, then the stack skills. `pnpm exec rulesync generate --check` says whether the rule output is current. Rulesync runs with `delete: false` (`rulesync.jsonc`): its delete would also remove OpenSpec's commands, the stack-skill links, and `CLAUDE.local.md`. So a rule, command, or skill that is renamed or removed leaves its old output behind; delete that file from `.claude/` and `.cursor/` by hand.

The output is not committed, except `CLAUDE.md` (so a session that has not synced still reads the rules) and `.claude/settings.json` (the read-only commands agents may run without asking). Do not edit generated files by hand. Run `pnpm sync:rules` after `pnpm install` on a fresh clone. After that, the git hooks in `.githooks/` (`pnpm install` turns them on) run it after a pull, a merge, or a branch switch.

**Skill selection is the first step of `/web-start`.** The only skills an agent may read are keys of `skills-lock.json`. The table is `openspec/references/agent-skills-routing.md`. `pnpm sync:stack-skills` installs exactly the locked skills, from autoskills' audited registry, and fails when a lock entry does not match it. A skill is added or removed by editing `skills-lock.json` in a pull request.

`CLAUDE.local.md` is local and gitignored. It names the Main Reference App and holds the pattern `pnpm check:reference` reads (`.rulesync/rules/reference-app.md`). A worktree under `.worktrees/` reads the main checkout's copy.

`/opsx:*` come from OpenSpec 1.x, which still writes command files. Which workflows it installs follows the person's OpenSpec profile (`openspec config profile`); the loop below needs `verify` and `sync` in it.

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

| Command                | Runs in CI                                     |
| ---------------------- | ---------------------------------------------- |
| `pnpm check`           | yes                                            |
| `pnpm lint`            | yes                                            |
| `pnpm build`           | yes                                            |
| `pnpm test`            | yes, once the test runner lands (LUZWEB-4)     |
| `pnpm check:reference` | no: it needs `CLAUDE.local.md`; run it locally |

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
