---
description: The Main Reference App, copy from it, never name it
alwaysApply: true
---

# Main Reference App

Luzmai copies proven solutions (the harness, infrastructure, adapters) from one private project, the **Main Reference App**. When an issue points at it, copy instead of reinventing, after judging that the solution fits this site and is current.

Its name, its path, and the rename map for copied code live in one place: `CLAUDE.local.md` at the repository root. That file is not committed (`.gitignore`). If it is missing, or does not define the Main Reference App, stop and ask the Product Owner. Do not guess the project.

## Never name it

Call it "the Main Reference App". Never write its name, its path, its issue keys, or its command prefix in:

- a committed file: code, comments, rules, OpenSpec changes, docs;
- a commit message or a branch name;
- a pull request title, body, review, or comment;
- a Linear issue, description, or comment.

Copied code takes the rename map, and loses the comments that cite the Main Reference App's issues.

## Check

`pnpm check:reference` scans the repository's tracked and new files. `pnpm -s check:reference --file <path>` scans text before it leaves the repository: write the commit message, the pull request title and body, the review, or the Linear description to a file under `.agent-out/` (gitignored), check it, then post from that file. `--stdin` does the same for piped text. A hit is fixed before anything is written. The check reads its pattern from the `forbidden:` line of `CLAUDE.local.md` (or `MAIN_REFERENCE_APP_FORBIDDEN`), so it only runs where that file exists; without it the check exits 2 and says so.
