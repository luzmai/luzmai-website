---
name: web-start
description: >-
  Start a LUZWEB issue. Select locked stack skills, resolve the workflow line,
  check DoR, open the design, cut the branch. Use for /web-start.
---

# Start issue (`/web-start`)

**Input:** `LUZWEB-*`. If omitted, ask once.

## Steps

1. **Select stack skills.** This step is mandatory and happens before DoR.
   - Open `skills-lock.json`. The only legal skill names are its keys.
   - List the pieces the issue needs: page, component, styling and tokens, copy, media, SEO, test, script. Take each piece's row from the piece map in `openspec/references/agent-skills-routing.md`.
   - Read each `.agents/skills/<name>/SKILL.md` those rows name. If `.agents/skills`, or a `SKILL.md` a row names, is missing, run `pnpm sync:stack-skills` and read it. If it is still missing, say so and stop. Do not guess its content.
   - If a piece has no row, or the work needs a skill that is not in the lock file, stop and name it. Do not read it from somewhere else.
2. **Resolve the issue.** Linear MCP `get_issue` in the Luzmai workspace, team Luzmai Website (key `LUZWEB`). Follow `openspec/references/linear-issue-context.md`. If Linear is not connected, or does not show that team, stop and say so. Do not reconstruct the issue from memory.
3. **Workflow line.** `.rulesync/rules/openspec-workflow.md`. Find the line `RECOMMENDED WORKFLOW: …` in the description.
   - Exact `RECOMMENDED WORKFLOW: without spec`: re-check the `with spec` list in that rule. If any item matches, replace only that line with `RECOMMENDED WORKFLOW: with spec` and name the match. Leave the rest of the description alone.
   - A missing line, `with spec`, or any other wording: treat as `with spec`. Do not edit the description just to add the line.
   - Do not replace `with spec` with `without spec`.
4. **DoR.** `openspec/references/linear-dor.md`. Pass or fail per section. Gaps: list them and ask whether to fix the issue or proceed.
5. **Sources.** Read what the issue touches: the design artboards it builds (`design/README.md`), `docs/claims-and-words.md` when it has copy, the glossary of `luzmai-core` when it has words. Summarize only what changes the approach.
6. **Branch.** `luzweb-<id>-short-slug` from current `origin/main`, in a worktree when the orchestrator assigned one. A pull request that does only part of an issue uses a branch name without the issue key. Never commit on `main`.
7. **Handoff.** The skill selection as a table (piece, row, skills read), DoR, sources read, branch, suggested change name, and the resolved workflow line copied exactly. Later stages load skills from that table. Next is `/web-recon`. Do not recon or propose unless this turn asked for `/web-auto`.

## Guardrails

- The issue does not get a new technical design written into its description.
- Do not invent scope, copy, or claims that are not in the issue, the design, and `docs/claims-and-words.md`.
