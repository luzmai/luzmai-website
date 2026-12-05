---
name: web-review
description: >-
  Review before a pull request. with spec checks the OpenSpec package.
  without spec checks the issue, the recon sections, and the diff. Does not
  approve the PR. Use for /web-review.
---

# Review (`/web-review`)

The author's own check before the pull request. It does not approve the pull request.

## Order

Read the workflow line `/web-start` resolved. A missing line means `with spec`.

1. The four recon sections, from `recon-brief.md` or from the recon handoff when the line is `without spec`. Binding. A filled section that the code ignores, without `Rejected from recon §N` and a reason, is **Needs work**.
2. `with spec` only: `proposal.md` (problem, scope, non-goals, `LUZWEB-*`), delta specs (scenarios match the issue), `design.md` (pieces and rows), `tasks.md` (checked rows have evidence).
3. **Diff.** No unrelated edits; it stays inside the issue. Files another open issue owns are untouched. Every piece in the diff has its piece-map row in the skill selection (`openspec/references/agent-skills-routing.md`). A piece whose skills were not read is **Needs work**.
4. **Commands actually run,** on the final head, with their output: `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm test` (once the script exists), and `pnpm check:reference`. A failure, or a hit from `check:reference`, is **Needs work**.
5. **Copy and claims.** Every string a person reads exists in Spanish and English, comes from the copy dictionaries, uses the glossary's words, and passes `docs/claims-and-words.md`. Spanish uses usted and verb + noun buttons. A hard-coded string, a one-language string, or a claim the page forbids is **Needs work**.
6. **Design and tokens.** A diff that adds or changes a page or a component carries the visual check: the built page at 1440 and 390 next to the recon artboards, with the differences in layout or hierarchy listed, each fixed or explained. No hex, font, radius, or shadow in a component; no artboard markup or class names copied (`.rulesync/rules/ui-theme.md`). A missing visual check is **Needs work**.
7. **Accessibility and performance.** A changed page shows its Lighthouse scores (mobile and desktop) against the targets in `.rulesync/rules/performance-media.md`, a keyboard pass, and an axe check with no violations. Reduced motion is checked when the page moves. Targets are 44 px or more. A failure is **Needs work**.
8. **Documents.** The README, `AGENTS.md`, or `design/` text recon named is updated in this pull request. A stale one is **Needs work**.
9. `with spec` only: synced and archived on this branch. `without spec` has no change directory.

## Output

```markdown
## Review: <change-name>

**Verdict:** Ready for PR | Needs work

### Skills

- Selected at start and recon: piece, row, skills
- Pieces in the diff without a selected row: none | ...

### Planning

- ...

### Evidence

- pnpm check / lint / build / test / check:reference: exit codes

### Copy and claims

- Strings without both languages: none | ...
- Claims rules touched: ... | none

### Design (only when the diff has a page or a component)

- Artboards compared: ...
- Differences: none | ... (fixed, or why it stays)
- Hex, font, or markup copied: none | ...

### Accessibility and performance

- Lighthouse (mobile / desktop): ...
- Keyboard, axe, reduced motion: ...

### Documents

- Updated: none needed | ...
```
