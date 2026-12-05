---
name: web-open-pr
description: >-
  Open a non-draft pull request with evidence after a passing /web-review.
  Used by /web-auto. Never approves, never merges, never enables auto-merge.
  Use for /web-open-pr.
---

# Open pull request (`/web-open-pr`)

Only after `/web-review` returns Ready for PR. If the verdict is Needs work, stop.

1. Merge `origin/main` into the branch if it moved, and run the checks again on that head. Never rebase or force-push.
2. Push the branch. Open a pull request into `main`, ready for review (not draft).
3. Wait for CI. The required check is `required`. A red check is fixed on the branch, in scope; it is not retried until green by luck.
4. Report the pull request URL, the head SHA, and the CI result. Stop there.

## Title

Conventional Commit style, with the issue key at the end: `feat(home): the hero and its video carousel (LUZWEB-7)`.

## Body

- **What** — one or two sentences.
- **Why** — `Closes LUZWEB-___`. A pull request that does only part of an issue says `Part of LUZWEB-___` and uses a branch name without the key.
- **How** — the approach. When the workflow line is `without spec`, include the four recon sections here.
- **Acceptance criteria** — the issue's criteria as a checklist, each checked or explained.
- **Verification** — on the final head:
  - the commands and their exit codes: `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm test`, `pnpm check:reference`;
  - when the change has a page or a component: screenshots of the built page at 1440 and 390, the artboards they were compared with, by name, and the differences that stayed, with the reason;
  - Lighthouse scores (mobile and desktop), the keyboard pass, and the axe result for each changed page.
- **Risk** — a URL change, a new dependency that ships to the browser, a deploy or header change, a claim. Rollback when any apply.
- **Agent** — the agent and the skill selection (piece, skills).
- The last line: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

Commits end with the `Co-Authored-By` line of the agent that wrote them.

Before creating it, write the title and the body to `.agent-out/pr-<id>.md` and run `pnpm -s check:reference --file .agent-out/pr-<id>.md`. A hit stops here until the text is fixed (`.rulesync/rules/reference-app.md`). Then create the pull request with `--body-file`.

## Never

- Approve or merge the pull request, or enable auto-merge. The orchestrator checks the evidence on the final head and enables auto-merge (squash).
- Mark the Linear issue Done. Linear closes it when the pull request merges.
