---
description: Agent verification, scope, skill selection, and the merge policy of this repository
alwaysApply: true
---

# Agent behavior

**Process source:** root `AGENTS.md`. The general process (issue types, Definition of Ready and Done, how an idea is accepted) is `luzmai-core`'s Construction View §6.1–6.4, cut to this site in `openspec/references/`.

## Harness

| Layer         | Source                                                                      | Output                                         |
| ------------- | --------------------------------------------------------------------------- | ---------------------------------------------- |
| Stack skills  | `skills-lock.json` → `pnpm sync:stack-skills`                               | `.agents/skills/`, linked in `.claude/skills/` |
| Project rules | `.rulesync/rules/`                                                          | IDE rules, `CLAUDE.md`                         |
| MCP           | `.rulesync/mcp.json`                                                        | `.mcp.json`, `.cursor/mcp.json`                |
| Process       | `.rulesync/skills/` → `pnpm sync:rules`; `openspec/` → `pnpm sync:openspec` | `/web-*` and `/opsx:*`                         |

**Skill routing:** `openspec/references/agent-skills-routing.md`.

## Before code

1. Split the work into pieces (page, component, styling and tokens, copy, media, SEO, test, script). Take each piece's row from the piece map in the routing doc. Read the `SKILL.md` files that row names. Do not use a skill that is not in the lock file.
2. Before each piece, load its row again: sources, rules, and skills. This applies with or without `/web-*` commands.
3. Open the design artboards the issue builds (`design/README.md`).
4. Before writing Astro code, read the Astro documentation for the installed major version (docs.astro.build). Training data and older examples may be out of date.
5. Stay inside the bound issue. No drive-by refactors. Files another open issue owns are not edited.

## Verification

Run the checks and paste their output into the pull request:

| Command                | What it proves                                                          |
| ---------------------- | ----------------------------------------------------------------------- |
| `pnpm check`           | Types and `.astro` diagnostics                                          |
| `pnpm lint`            | Prettier and ESLint                                                     |
| `pnpm build`           | The site prerenders                                                     |
| `pnpm test`            | The unit tests (Vitest), including the tokens-against-Fundamentos check |
| `pnpm check:reference` | No mention of the Main Reference App                                    |

A change to a page or a component adds the visual evidence: screenshots at 1440 and 390 with the Playwright MCP, next to the artboard, and Lighthouse scores (`.rulesync/rules/performance-media.md`). Do not mark a task done without the command output.

## Merge policy

- The agent never approves and never merges a pull request, and never enables auto-merge. The orchestrator reviews the evidence and enables auto-merge (squash) on the final head.
- The agent never commits or pushes on `main`, never rebases or force-pushes a branch with a pull request, and never runs `git stash`. When `main` moves, merge `origin/main` into the branch.
- The agent does not mark a Linear issue Done. Linear closes it when the pull request merges.
