---
description: The /web-* loop for one Ready Luzmai Website issue, and the workflow line
---

# OpenSpec workflow

OpenSpec is the execution package of one issue that is already Ready. It does not define the product.

```text
/web-start LUZWEB-###
  → /web-recon
  → /opsx:propose      ┐
  → /opsx:apply        │ with spec only
  → /opsx:verify       │
  → /opsx:sync         │
  → /opsx:archive      ┘
  → /web-review
  → /web-open-pr
```

`/web-auto LUZWEB-###` runs the same stages and stops at an open pull request. `/opsx:explore` is optional conversation and writes nothing.

## The workflow line

One line of the issue description, on its own, is `RECOMMENDED WORKFLOW: with spec` or `RECOMMENDED WORKFLOW: without spec`. Website issues carry it as the last line. A missing line, or any other wording, means `with spec`.

`without spec` is allowed only when all of these are true:

- The issue and the design already state the change: the copy is written, the artboard exists, the paths are named.
- The agent does not have to choose a design. The issue closed it.

These are `with spec` even when the diff looks small:

- A new route, or a change to the URL scheme or to i18n routing.
- A new page or section that is not in the design.
- A new dependency that ships to the browser, or a change to how the site is built or deployed.

`/web-start` may replace `without spec` with `with spec` when one of those is true, and names the match. It never replaces `with spec` with `without spec`.

## Rules

- Exact `RECOMMENDED WORKFLOW: without spec`: do not propose, apply, verify, sync, or archive. Do not create `openspec/changes/<name>/`.
- Do not archive before verify, and before sync when delta specs exist.
- Archive on the same branch, in the same pull request. No archive-only follow-up.

Skill selection happens inside `/web-start`, before anything else. The routing table is `openspec/references/agent-skills-routing.md`.
