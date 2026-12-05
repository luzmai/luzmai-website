---
name: web-auto
description: >-
  Run the issue loop for the workflow line and open a PR. with spec includes
  propose through archive. without spec does not. Stops at an open pull
  request with green CI. Use for /web-auto.
---

# Autonomous loop (`/web-auto`)

One issue. The orchestrator reviews the evidence and enables auto-merge.

## Sequence

Run `/web-start` first. It resolves the workflow line (`.rulesync/rules/openspec-workflow.md`). Follow that line. A missing line is `with spec`.

### `with spec`

1. `/web-start` — includes the skill selection, piece by piece, from `skills-lock.json`.
2. `/web-recon` — an empty section stops the loop. A new surface adds its row to the selection.
3. `/opsx:propose` — read the brief first. `design.md` names the pieces. Each task in `tasks.md` names its piece-map row.
4. `/opsx:apply` — re-read the brief. Before each task, load its row: sources, rules, and skills. Run each task's verification before checking it.
5. `/opsx:verify` once. If it fails, fix in scope and continue.
6. `/opsx:sync` when delta specs exist, then `/opsx:archive` on this same branch.
7. `/web-review`. Needs work: one in-scope fix, then one fresh review. A second Needs work stops.
8. `/web-open-pr`.

### `without spec`

1. `/web-start`.
2. `/web-recon`. An empty section stops the loop. Do not create `openspec/changes/<name>/`.
3. Implement from the issue, the design, and the four recon sections. Before each piece, load its row from the selection: sources, rules, and skills. Do not write `proposal.md`, specs, design, or tasks.
4. `/web-review`. Same stop rule as above.
5. `/web-open-pr`. The pull request carries the four recon sections.

Do not propose, apply, verify, sync, or archive on a `without spec` issue. If start replaced the line with `with spec`, follow that sequence.

## Evidence on the final head

Before `/web-open-pr`, on a clean tree: `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm test` (once the script exists), `pnpm check:reference`, all exit 0. A change to a page or a component adds the screenshots at 1440 and 390 (Playwright MCP) and Lighthouse. A local server uses the port the orchestrator assigned.

## Never

- Commit or push on `main`. Rebase, force-push, or `git stash`.
- Merge, approve, or enable auto-merge.
- Mark the Linear issue Done.
- Weaken a check, a test, or a rule to make it pass. Stop and say what failed.
- Add a skill that is not in `skills-lock.json`.
- Write a piece before its skills are read.
- Invent copy or a claim. Edit files another open issue owns.

Work on a `luzweb-<id>-*` branch only. If the checkout is `main`, create the branch before the first edit.
