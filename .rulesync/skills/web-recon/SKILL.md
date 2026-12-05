---
name: web-recon
description: >-
  Record reuse, the design reference, related surfaces, and copy and claims
  after /web-start. with spec writes recon-brief.md before propose. without
  spec keeps the four sections in the handoff. Use for /web-recon.
---

# Recon (`/web-recon`)

Records reuse, the design reference, related surfaces, and copy and claims. Later stages treat the four sections as binding. `/opsx:explore` does not write this file. The workflow line is the one `/web-start` resolved (`.rulesync/rules/openspec-workflow.md`).

**Input:** change name from `/web-start`, or ask once.

## Steps

1. If `/web-start` did not run in this session, stop.
2. When the resolved line is `RECOMMENDED WORKFLOW: with spec`, create `openspec/changes/<name>/` if needed and write `recon-brief.md` there. Do not write `proposal.md`. When the line is `without spec`, do not create that directory.
3. Fill all four sections from the repository, not from memory:
   1. **Reuse** — paths to extend (components in `src/components/`, layouts, tokens, copy dictionaries, media), and paths not to duplicate. Then **parts in flight**: for each new part this change would add that other pages could use (a component, a token, a dictionary key, a media file), check the work that is not on `main` yet:
      - the open pull requests: `gh pr list`, then `gh pr diff <n> --name-only` for each one, and read the files whose name or purpose matches;
      - the LUZWEB issues In Progress, in Linear: read their descriptions.

      Write each part and what you found. A part another issue owns (the shared components of LUZWEB-6, the tokens of LUZWEB-4, the media of LUZWEB-5) is reused after that issue merges. Do not build a second one. A part another open pull request is building with no owner named on this issue means stop: hand off with both issue keys and the part.

   2. **Design reference** — for an issue with a page or a component: the artboards in `design/` it builds (names from `design/README.md`). Open each one with the Playwright MCP as `design/README.md` describes: an accessibility snapshot for structure, screenshots at 1440 and 390 for layout. Write down the sections, their order, controls, labels, and the narrow layout. If an artboard could not be opened in the browser, say how it was read instead. A page or a section that is not in the design is a gap: write it and stop. For an issue with no page, `n/a`.
   3. **Related surfaces** — pages and components that share the code this change touches, in both languages. `none found` is allowed. A vague "don't touch the header" is not. Then **documents**: the README, `AGENTS.md`, or `design/` text this change makes stale, by file and sentence, or `none` after checking.
   4. **Copy and claims** — every string the change adds or changes, in Spanish and English, with its source (the artboard, the issue). The rules of `docs/claims-and-words.md` each sentence touches, by number, and the glossary words it uses. A sentence with no approved source, or one the claims page forbids, is a gap: write it and stop. For an issue with no copy, `n/a`.
4. Empty section bodies: stop. Do not propose.
5. If Reuse or Related surfaces names a piece the start selection does not cover, add that piece's row from the piece map in `openspec/references/agent-skills-routing.md` and read its skills. Same lock check as start.
6. Handoff: the four sections, any rows added to the skill selection, and the brief path when a file was written. When the resolved line is `RECOMMENDED WORKFLOW: without spec`, next is the implementation. Do not propose. Otherwise next is `/opsx:propose`. Do not propose unless the user asked in this turn.

## Template

```markdown
# Recon brief

## 1. Reuse

<!-- Paths to extend, paths not to duplicate. Parts in flight: each new shared part, and the open pull requests and In Progress issues checked for it. -->

## 2. Design reference

<!-- Artboards, by name. What the snapshot showed: sections, order, controls, labels, the narrow layout. Or n/a. -->

## 3. Related surfaces

<!-- Pages and components, both languages. Then documents: the file and the sentence that goes stale, or none after checking. -->

## 4. Copy and claims

<!-- Each string, es and en, with its source. The claims rules and glossary words it touches. Or n/a. -->
```
