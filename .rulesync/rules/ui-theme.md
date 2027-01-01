---
description: Tokens, Tailwind v4, Fundamentos, and how the design snapshot is used
globs: ["src/**/*.astro", "src/**/*.css", "src/**/*.ts", "design/**"]
---

# UI theme

**Canonical:** the design canvas's Fundamentos, Componentes, and Logo artboards, through their snapshot in `design/` and the procedure in `design/README.md` and `design/SYNC.md`. If this file disagrees with them, they win.

## Tokens

- The tokens are written from Fundamentos: the palette, Línea, the type scale, radii, the two shadows, and spacing. They live in one file, `src/styles/tokens.css` (a Tailwind v4 `@theme` block). Tailwind's default colors, type sizes, radii, and shadows are removed there, so only the tokens exist. A feature uses the token names.
- **No hex, rgb, font family, radius, or shadow in a component.** No arbitrary Tailwind value (`bg-[#…]`, `text-[13px]`, `rounded-[10px]`) for something a token covers. A value Fundamentos lacks is added to Fundamentos and the tokens together, not to one component.
- Colors are the palette's only. A transparency is of a palette color. No color is invented to pass contrast: a pair that fails is changed to another palette pair.
- Two shadows: the white card's on mist, and the deeper one of what floats over a photo in Home's products picture. Nothing else has one. One type family, self-hosted. The type scale is Fundamentos', not Tailwind's defaults.
- A pull request that changes a token asks the orchestrator to update Fundamentos in the canvas; the orchestrator adds the new snapshot to the same pull request. A design change lands as a new snapshot in its own pull request. A builder never edits the canvas (`design/SYNC.md`).

## The design snapshot

- `design/` is the reference for **layout, hierarchy, and copy**: what goes where, what a page contains, how it reads, and the approved words (which `docs/claims-and-words.md` can still overrule).
- It is **not** a source of values or markup. Copying an artboard's HTML, class names, inline styles, or hex values into a component is a defect. A page is rebuilt with the site's components and tokens, so the look lives in one place.
- Open the artboard you are building before you build it, and open your built page the same way after: an accessibility snapshot for structure, screenshots at 1440 and 390 for layout, with the Playwright MCP. The procedure is in `design/README.md`.
- When the artboard and an issue's acceptance criteria disagree, the criteria win. When the build has to differ from the artboard, the pull request says where and why.

## Components

- Shared components (button, eyebrow, section header, cards, pill, check list, header, footer) are built once from Componentes and composed by the pages (LUZWEB-6). A page does not restyle a shared component.
- `/styleguide` shows every component and variant for review against Componentes. It is `noindex` and out of the sitemap.
- No second component or UI library. No React, Vue, or Svelte island unless an issue names it; plain Astro and a small inline script come first.
- Read `tailwind-css-patterns` and `frontend-design` from the locked stack skills before changing visual UI.
