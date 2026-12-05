---
description: Comments, the README, and the docs of this repository
---

# Documentation

## Document why, not what

Code shows what it does. A comment or a document explains why: the constraint, the decision, the surprise.

If removing a comment would not confuse a future reader, do not write it.

## Where things are written

| What                                   | Where                                                     |
| -------------------------------------- | --------------------------------------------------------- |
| How to run, build, preview, and deploy | `README.md`                                               |
| How agents work here                   | `AGENTS.md` and `.rulesync/`                              |
| What the site may claim                | `docs/claims-and-words.md` (a copy; never edited by hand) |
| The design, and how it is kept in step | `design/README.md`, `design/SYNC.md`                      |
| Credits for stock photos and video     | next to the media, as the media issue sets it             |
| A decision about the product           | `luzmai-core`, not here. Link to it                       |

## Keep docs in sync with code

A change that alters how the site is run, built, deployed, or reviewed updates the README or `AGENTS.md` in the same pull request. An outdated comment is worse than none.

## Do not reference current work

Comments and docs do not name the current pull request, the branch, the person who wrote it, or a task in progress. An issue key is allowed when it names where a rule comes from or who owns a part that is not built yet; it is removed when that part lands.
