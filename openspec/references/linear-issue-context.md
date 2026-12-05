# Issue context

How `/web-start` reads a Linear issue of the team Luzmai Website (key `LUZWEB`), in the Luzmai workspace. App issues are in the team `LUZ` and are not built here. If the Linear MCP does not show the team Luzmai Website, read nothing from Linear and say so.

## Load

Load the bound issue and its comments. Load the parent and the related issues when they exist. Summarize them in a few bullets. The summary is for scope, not a size score.

## What the issue is allowed to decide

The issue says what to build and how to verify it. It does not override `docs/claims-and-words.md`. If it does, stop and ask the Product Owner which text wins. Where the design and the issue's acceptance criteria disagree, the criteria win; the pull request names the difference.

## The design

The design is one canvas, snapshotted in `design/` (`design/README.md` names each artboard and the page it maps to). There is no file per component.

An issue with a page or a component names the artboards it builds. When it does:

- Open each named artboard in a browser and read it: structure with an accessibility snapshot, layout with screenshots at 1440 and 390, as `design/README.md` describes.
- Treat it as the reference for layout, hierarchy, and copy. Values come from the tokens (`.rulesync/rules/ui-theme.md`). Claims come from `docs/claims-and-words.md`.

An issue with a page that names no artboard: find it in `design/README.md` and record it in recon. If the page or section is not in the design at all, recon records the gap and the loop stops. Do not invent a layout.

An issue with no page (tooling, deploy, a script) records `n/a`.
