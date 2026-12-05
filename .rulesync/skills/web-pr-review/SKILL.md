---
name: web-pr-review
description: >-
  Review an open pull request for bugs and project-rule compliance. Prints the
  findings, or posts them as a commented review with --comment. Never approves.
  Use for /web-pr-review <number> [--comment].
claudecode:
  allowed-tools:
    - Bash(gh pr view:*)
    - Bash(gh pr diff:*)
    - Bash(gh pr list:*)
    - Bash(gh pr review * --comment --body-file .agent-out/review.md)
    - Bash(pnpm -s check:reference --file .agent-out/review.md)
    - Bash(gh issue view:*)
    - Bash(gh search:*)
    - Bash(git fetch origin pull/*/head)
    - Bash(git log:*)
    - Bash(git blame:*)
    - Bash(git show:*)
    - Bash(git diff:*)
    - Bash(git ls-files:*)
    - Read
    - Grep
    - Edit(./.agent-out/**)
    - TodoWrite
---

<!--
  A fork of `code-review@claude-code-plugins`, as luzmai-core's pr-review
  adapted it. Two things are kept on purpose:

  - Every step runs in this session. No agent is launched. In
    `claude-code-action` a run has no next turn, so an agent that runs in the
    background dies with the process and nothing is posted.
  - The review is posted with `gh pr review --comment`. That creates a review
    in COMMENTED state. A conversation comment (`gh pr comment`) does not
    trigger a "Review submitted" automation.
-->

# Pull request review (`/web-pr-review`)

**Input:** a pull request number, optionally `--comment`. If the number is missing, ask once.

This is the independent reviewer. It comments. It does not approve, it does not merge, and it does not enable auto-merge. Run it in a fresh session, not the one that wrote the change. `/web-review` is the author's own check before the pull request. This one reads the pull request as someone who did not write it.

**Do every step yourself. Never launch an agent.**

Make a todo list first.

1. **Eligibility.** Run `gh pr view <number> --json number,state,isDraft,author,title,body,headRefOid,reviews,files`.
   - Stop if the pull request is closed or merged.
   - Stop if a review whose body starts with `### Code review` was already submitted at the current head commit, `headRefOid`.
   - Stop if the change is trivial and obviously fine, for example an automated dependency bump.
   - A draft is reviewed.
   - If `gh` cannot resolve the repository, stop. Say the active `gh` account has no access, and that the fix is `gh auth switch`.
2. **Rules.** List the rule sources with `git ls-files`. Do not read them yet:
   - `.rulesync/rules/*.md`, the committed source of the project rules.
   - `docs/claims-and-words.md`, when the diff changes copy.
   - `design/README.md`, when the diff changes a page or a component.
   - Any `AGENTS.md` or `CLAUDE.md` in a directory the pull request modified.
3. **Diff.** Read it with `gh pr diff <number>`. Keep a summary of the change.
   - GitHub refuses `gh pr diff` above 20,000 lines. Then list the files with `gh pr diff <number> --name-only`, fetch the head with `git fetch origin pull/<number>/head`, and read each file's change with `git diff <base>...<headRefOid> -- <path>` or the file with `git show <headRefOid>:<path>`.
   - Do not review hunks under `openspec/`, `design/canvas/`, binary media, or `pnpm-lock.yaml`. Planning artifacts, the design snapshot, media, and the lockfile are read by a person in the GitHub UI.
   - Read the pull request body too. **What** states the scope. **Agent** names the skill selection.
4. **Lenses.** Make six passes over the diff you already hold, one after another. For each issue, record the lens and the reason it was flagged.
   1. **Project rules.** Check the changes against the rules from step 2 that cover the files touched. Use the table in `CLAUDE.md` or the `description` in each rule's frontmatter to pick them. Rules are guidance for writing code, so not every line applies to a review.
   2. **Bugs.** Do a shallow scan of the changed lines for obvious bugs: a broken link or route, a wrong `lang`, a missing translation, a trailing-slash URL, an asset path that will not resolve. Skip nitpicks.
   3. **Copy, claims, and accessibility.**
      - Every string a person reads exists in Spanish and English and is not inline in a component.
      - No sentence breaks `docs/claims-and-words.md`; quote the rule number.
      - Spanish uses usted; buttons are verb + noun with no article.
      - No hex, font, radius, or shadow in a component; no artboard markup copied.
      - Targets of 44 px, visible focus, reduced motion honored, images with `alt`, media with reserved size.
      - No third-party script other than Cloudflare Web Analytics.
   4. **History.** Use `git log` and `git blame` on the modified code. Look for bugs that its history makes visible.
   5. **Earlier pull requests.** Use `gh pr list --state merged --search <path>` and `gh pr view <n> --comments` on pull requests that touched these files. Look for review comments that also apply here.
   6. **Code comments.** Check that the change follows the guidance in comments in the files it modifies.
5. **Score.** Rate your confidence in each issue from 0 to 100.
   - For a rule issue, re-read the rule. Confirm that it calls out this case specifically.

   | Score | Meaning                                                                      |
   | ----- | ---------------------------------------------------------------------------- |
   | 0     | False positive, or a pre-existing issue                                      |
   | 25    | Might be real, not verified. Or a style point no rule names.                 |
   | 50    | Verified, but a nitpick or rare in practice                                  |
   | 75    | Double-checked, likely to be hit in practice. Important, or named by a rule. |
   | 100   | Certain, and frequent in practice                                            |

6. **Filter.** Drop every issue below 80. Give each issue that remains a label from `.rulesync/rules/severity-labels.md`: `[blocking]`, `[discuss]` or `[advisory]`.
7. **Eligibility again.** Repeat step 1 before posting.
8. **Output.**
   - Without `--comment`, print the review body to the terminal and stop.
   - With `--comment`, write the body to `.agent-out/review.md` (the only file this skill may write), run `pnpm -s check:reference --file .agent-out/review.md`, and fix any hit. Then submit `gh pr review <number> --comment --body-file .agent-out/review.md`. Run both from the repository root, with exactly that path.
   - The only review command allowed is the comment form above. Never use `--approve` or `--request-changes`. Never use `gh pr comment`, `gh api`, or `gh pr merge`.
   - Posting from the author's own account is fine. GitHub accepts a commented review from the author.

## False positives

Do not report any of these:

- Pre-existing issues, or issues on lines the pull request did not modify.
- Something that looks like a bug but is not.
- Nitpicks a senior engineer would not raise.
- Anything `pnpm check`, `pnpm lint`, `pnpm build`, or `pnpm test` catch. CI runs them, so do not build or run them here.
- General quality points (coverage, documentation) that no rule asks for.
- A rule violation the code explicitly silences, for example with a lint ignore comment.
- A change in behavior that is clearly intended by the pull request's **What**.

## Shell

- Read files with `Read` and search them with `Grep`. List them with `git ls-files <pattern>`. Do not use `ls`, `find`, `cat`, `sed` or `grep` in the shell.
- Use the shell only for the `gh` commands above, and for `git log`, `git blame`, `git show`, `git diff`, `git ls-files` and `git fetch origin pull/<number>/head` (no destination ref).
- Quote a path in single quotes when it has `(`, `)`, `[` or `]`.
- Run each shell command on its own, from the current directory. No `cd` prefix, no `&&`, `;` or `|`, no `$(…)`, no redirect to a file. Permission is granted by command prefix. A chained command is refused, and a refused call leaves gaps in the review without saying so.

## Review body

Brief, no emojis in the findings. Cite each issue: the rule file and the quote, or the code that causes the bug. Link code with the full head SHA and a range with one line of context on each side:

`https://github.com/luzmai/luzmai-website/blob/<full-sha>/src/pages/index.astro#L27-L31`

Write the full SHA from `headRefOid`. Do not write a shell substitution in the link, because the review body is rendered as Markdown.

With findings:

```markdown
### Code review

Found 2 issues:

1. [blocking] <brief description> (`.rulesync/rules/claims.md` says "<...>")

<link>

2. [advisory] <brief description> (bug due to <file and code snippet>)

<link>

🤖 Generated with [Claude Code](https://claude.ai/code)
```

Without findings:

```markdown
### Code review

No issues found. Checked for bugs, project-rule compliance, copy, claims, and accessibility.

🤖 Generated with [Claude Code](https://claude.ai/code)
```

The first line after the heading is a contract. It is exactly `No issues found.` or `Found N issue(s):`. A future workflow can branch on it.
