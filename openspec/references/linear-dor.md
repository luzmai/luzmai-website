# Definition of Ready

Checklist for `/web-start` before `/web-recon` and `/opsx:propose`. The issue is the brief. The design and `docs/claims-and-words.md` are the product. OpenSpec is the technical plan.

## Issue

- [ ] Identifier `LUZWEB-*`, in the Linear team Luzmai Website, and a title
- [ ] What it builds and why
- [ ] Acceptance criteria a check can prove (a command, a screenshot, a Lighthouse score, a claim rule)
- [ ] The artboards it builds are named, or it has no page
- [ ] The copy it needs is approved: in the design, in the issue, or in `docs/claims-and-words.md`
- [ ] Parts it depends on (tokens, shared components, media) are merged, or the issue names who builds them
- [ ] Status is Todo or In Progress, or the orchestrator has said to proceed with the gaps listed

An issue in Backlog is not Ready. Do not start it.

## Agent reads

- The issue and its comments
- The artboards in `design/` it names, and `design/README.md`
- `docs/claims-and-words.md` when the issue has copy
- The glossary of `luzmai-core` when the issue has words a person reads

## Skills

- [ ] Skills chosen from `openspec/references/agent-skills-routing.md`
- [ ] Every chosen name is a key in `skills-lock.json`
- [ ] Each chosen `SKILL.md` was read
- [ ] The handoff lists them

## Git

- [ ] Branch `luzweb-<id>-short-slug` from current `origin/main`
- [ ] Not on `main`

## Handoff

When the checklist passes, say so and name the next command: `/web-recon`. Do not propose in the same turn unless `/web-auto` was asked for.
