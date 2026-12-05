---
description: Three-tier severity system for findings on the site, [blocking], [discuss], [advisory]
---

# Severity labels

Use these three labels on every finding: in reviews, audits, QA reports, and launch checks. Do not use P0/P1/P2/P3 or High/Medium/Low.

## `[blocking]`

Must be resolved before merging. Examples:

- A claim that breaks `docs/claims-and-words.md`.
- A page or a string in one language only.
- A WCAG 2.2 AA failure: contrast, a target under 44 px, a keyboard trap, motion that ignores reduced motion.
- A hex, a font, or a radius in a component instead of a token.
- A broken link, a missing canonical, or a page that returns the wrong status.
- A third-party script or tracker other than Cloudflare Web Analytics.
- The Main Reference App named in a committed file or in text leaving the repository.
- `pnpm check`, `pnpm lint`, `pnpm build`, or `pnpm test` failing.

## `[discuss]`

Needs a decision before going ahead. Not necessarily blocking the current pull request, but not left without an explicit decision. Examples:

- The design and an issue's acceptance criteria disagree.
- A sentence the claims page is silent on (§4).
- A new dependency, a client framework, or a change to how the site is deployed.
- A pattern that works but contradicts a rule.

## `[advisory]`

A recommended improvement: noted, tracked, can be deferred. Examples:

- An image that could be smaller.
- A component used once that could be inlined.
- Documentation that would help but is not blocking.

## Output

```markdown
[blocking] `src/pages/business.astro:42` — the price shows no total with IVA (claims rule 5).

[discuss] The artboard and the issue order the sections differently. Which one does this page follow?

[advisory] `src/assets/story.jpg` — served at 2400 px where the layout never exceeds 1200.
```

## Linear mapping

When creating Linear issues in the Luzmai Website team from findings:

- `[blocking]` → Priority Urgent.
- `[discuss]` → Priority High, with the decision named in the title.
- `[advisory]` → Priority Medium or Low, in the Backlog.

A finding on merged work is a new issue related to the original. A Done issue is not reopened.
