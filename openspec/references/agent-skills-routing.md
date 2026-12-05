# Agent skills and project rules routing

Canonical routing for `/web-*` and OpenSpec. Stack skills come only from `skills-lock.json`. If a task needs a skill that is not listed there, stop and tell the Product Owner. Do not read an unlocked skill, and do not invent a playbook from memory.

After `pnpm sync:stack-skills` (or `pnpm sync:agents`, which runs it), each locked skill is `.agents/skills/<name>/SKILL.md`, linked into `.claude/skills/`.

## Three layers

| Layer              | Source                                                                          | Role                                          |
| ------------------ | ------------------------------------------------------------------------------- | --------------------------------------------- |
| Product and design | `design/`, `docs/claims-and-words.md`, the glossary of `luzmai-core`, the issue | What to build and what to say                 |
| Repo rules         | `.rulesync/rules/`                                                              | Short distillates                             |
| Stack skills       | `skills-lock.json`                                                              | On-demand playbooks, selected in `/web-start` |

Progressive disclosure:

1. IDE rules load from `.rulesync/rules/`.
2. `/web-start` splits the issue into pieces, picks each piece's row in the [piece map](#piece-map), and **reads** those `SKILL.md` files before planning.
3. Open the artboards and read the sources the issue touches.
4. Do not activate every skill. Activate the rows the change actually touches.

Astro reference knowledge is not a skill. Before writing Astro code, read the Astro documentation for the installed major version (docs.astro.build). Training data and older examples may be out of date.

## Locked skills

Names below are the keys of `skills-lock.json`. No others.

| Skill                   | Use when                                                                      |
| ----------------------- | ----------------------------------------------------------------------------- |
| `accessibility`         | Every page and component: WCAG 2.2, keyboard, names, contrast                 |
| `seo`                   | Metadata, `hreflang`, sitemap, structured data                                |
| `frontend-design`       | Visual polish of a page or a component                                        |
| `web-perf`              | What a page loads: images, video, fonts, scripts, Core Web Vitals, Lighthouse |
| `tailwind-css-patterns` | Tailwind v4 utilities, `@theme`, layout and responsive styling                |

## Piece map

One issue is built from pieces. Each piece has one row. The row names the sources to read, the rules to follow, and the skills to load before that piece is written.

| Stage                         | Use                                                                                 |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| `/web-start`                  | List the pieces the issue needs. Select every row they touch. Read those skills.    |
| `/web-recon`                  | A surface start did not see adds its row. Read the new skills.                      |
| `/opsx:propose`               | `design.md` names the pieces and their rows. Each task in `tasks.md` names its row. |
| `/opsx:apply`                 | Before each task, load its row.                                                     |
| Implementation `without spec` | Before each piece, load its row.                                                    |
| `/web-review`                 | Every piece in the diff has its row in the selection.                               |

| Piece                                                         | Sources                                                        | Rules                                  | Skills                                                                                                          |
| ------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Page or layout (`src/pages/`, `src/layouts/`)                 | The artboard from recon; Astro docs on pages, layouts, routing | ui-theme, accessibility, copy-language | accessibility, frontend-design                                                                                  |
| Component (`src/components/`)                                 | Componentes and the artboards from recon                       | ui-theme, accessibility, code-quality  | accessibility, tailwind-css-patterns, frontend-design                                                           |
| Styling and tokens (`src/styles/`)                            | Fundamentos; `design/SYNC.md`                                  | ui-theme                               | tailwind-css-patterns                                                                                           |
| Copy (any string a person reads)                              | The artboard; `docs/claims-and-words.md`; the glossary         | copy-language, claims                  | none locked                                                                                                     |
| Media (images, video, fonts)                                  | The media issue; Astro docs on images and fonts                | performance-media, accessibility       | web-perf                                                                                                        |
| SEO (metadata, sitemap, structured data, 404)                 | `docs/claims-and-words.md` for any claim in metadata           | seo, claims                            | seo                                                                                                             |
| Motion and interaction (carousel, menu, logo entrance)        | The artboard and the issue                                     | accessibility, performance-media       | accessibility, web-perf                                                                                         |
| Reading the design, and the visual check                      | `design/README.md`                                             | ui-theme                               | none locked; use the Playwright MCP (`browser_snapshot`, `browser_take_screenshot`)                             |
| Unit test (Vitest, `tests/`)                                  | —                                                              | code-quality                           | none locked; read the Vitest docs for the installed version                                                     |
| End-to-end or visual test (Playwright)                        | —                                                              | accessibility                          | none locked: `playwright-best-practices` is added to `skills-lock.json` by the issue that adds Playwright tests |
| Shell or package script (`scripts/`)                          | —                                                              | code-quality                           | none locked                                                                                                     |
| Deploy and Cloudflare (`wrangler.jsonc`, headers, redirects)  | The deploy issue; Cloudflare docs                              | performance-media                      | web-perf; use the Cloudflare MCP, do not invent settings                                                        |
| Agent harness (`.rulesync/`, `openspec/`, `skills-lock.json`) | `AGENTS.md`                                                    | agent-behavior, reference-app          | none locked                                                                                                     |

A piece with no row: stop and name it. Do not borrow a skill from outside the lock file.

## `/web-start` — skill selection is step 1

Before DoR, the branch, or propose:

1. Read `skills-lock.json` and confirm the names you will use are keys in it.
2. From the issue, list the pieces. Mark each piece's row in the piece map.
3. Read those `SKILL.md` files.
4. Write the selection into the handoff as a table: piece, row, skills, and "not in lock" if you needed one you could not read.

A start that skips this step is not done.

## Multi-IDE

| IDE         | Stack skills                                   | Rules                         | Commands            |
| ----------- | ---------------------------------------------- | ----------------------------- | ------------------- |
| Claude Code | `.claude/skills/` (links to `.agents/skills/`) | `.claude/rules/`, `CLAUDE.md` | `/web-*`, `/opsx:*` |
| Cursor      | `.agents/skills/`                              | `.cursor/rules/`              | `/web-*`, `/opsx-*` |

`.agents/`, `.claude/` (except `settings.json`), and `.cursor/` are generated. Commit `skills-lock.json`, `.rulesync/`, and `openspec/`.
