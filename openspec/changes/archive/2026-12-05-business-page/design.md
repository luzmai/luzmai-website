# Design

## Context

See `proposal.md` and `recon-brief.md`. The shared components, tokens, plans section and bilingual routing are merged. Home and About are the patterns: one page component that reads its language from the URL, two thin routes, one copy file. The navy band's label needs `Eyebrow`'s `surface="dark"`, which PR #12 (LUZWEB-9) adds.

## Goals / Non-Goals

**Goals:** the Business artboard at 1440 and 390 in both languages; claims in the claims page's words; an agenda example that is one named image; Lighthouse and axe targets met.

**Non-Goals:** the SEO component and the meta description (LUZWEB-12); any change to a shared component; a shared agenda component for Home and Business.

## Pieces

| Piece        | Files                                                                                            | Piece-map row                            | Skills                                                |
| ------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------- | ----------------------------------------------------- |
| Page         | `src/components/pages/Business.astro`, `src/pages/business.astro`, `src/pages/en/business.astro` | Page or layout                           | accessibility, frontend-design                        |
| Component    | `src/components/business/AgendaExample.astro`; the section layouts inside the page               | Component                                | accessibility, tailwind-css-patterns, frontend-design |
| Copy         | `src/i18n/pages/business.ts`                                                                     | Copy                                     | none locked                                           |
| Visual check | screenshots at 1440 and 390, axe at 1440/390/320, keyboard pass, Lighthouse on `wrangler dev`    | Reading the design, and the visual check | none locked; Playwright MCP; web-perf for Lighthouse  |

No unit test is added: `tests/i18n-dictionaries.test.ts` already reads every file in `src/i18n/pages/`, and `pnpm check:built` covers the routes and `hreflang`. The page has no logic of its own. No media, no script.

## Decisions

1. **One page component, two thin routes,** as Home and About. `Business.astro` reads its language from the URL and composes the sections; the title is the artboard's `<title>`, "Luzmai Business", in both languages (a name).
2. **The agenda example is its own component, page-local** (`src/components/business/AgendaExample.astro`), because it is a self-contained picture with its own data (times, states) and markup, and keeps the page readable. It is not shared with Home: Home's two-row strip lives inside `ProductCard`'s slot, is `aria-hidden` (the card's text says it), and has no customer line or free times. Extracting one component for both would need props for every difference and would change Home, which this issue does not own. _Alternative:_ inline in the page, rejected for length only; _alternative:_ shared with Home, rejected as above.
3. **`role="img"` with `aria-label`** on the white card, as the artboard, and its inner markup wrapped in `aria-hidden="true"`, so a screen reader reads the name once and not the rows after it (the Assistant page's pattern). The text inside is still from the copy file in both languages, so the English page shows an English agenda. The navy panel around it is decoration.
4. **Day and times from `formatDate`, as Home.** The artboard draws "jue, 4 dic", a Thursday, which 4 December is in 2025; the times are ISO instants on Costa Rica's clock, written by `formatDate` with `hourCycle: "h23"`, so they read 09:00 in both languages, as Home's example does. The free times (11:30, 14:00, 16:30) use the same function. The page's states are data (`confirmed` / `pending`) mapped to the `Pill` tones mint and line, as Home.
5. **The rows reflow on a phone.** Each row is time, then a block that holds the service and its customer line and the state pill, in a wrapping flex: on a wide card the pill sits at the right; at 320 it drops under the service instead of squeezing it. The panel's padding is `p-6` on a phone and `p-12` (48 px, the artboard's) from `sm`.
6. **Grid ratios without arbitrary values.** The hero's 1 : 1.2 is `lg:grid-cols-11` with spans 5 and 6, as the Assistant page; El problema's two near-equal columns `lg:grid-cols-2`; the navy band's 520 : 380 `lg:grid-cols-12` with 7 and 5. The features and facts are `sm:grid-cols-2 lg:grid-cols-3`.
7. **The navy band composes `Eyebrow` and its own `h2`.** `SectionHeader`'s title is `text-ink`, unreadable on navy. The band is `data-surface="dark"`, so the global focus ring would turn paper (it holds no focusable element). The label takes `surface="dark"` (mint text, rose dots) from LUZWEB-9 (PR #12, merged into this branch from `main`): `text-slate` would be about 2.6:1 on navy.
8. **Icons are page data, not copy.** The six feature icons are the artboard's 24 px stroke paths, kept in the page beside the features (same order as the copy list, whose length the dictionary test pins), drawn in `text-rose` with `currentColor`, `aria-hidden`.
9. **Values from the tokens, not the artboard.** Section spacing `py-section` (96 px), with `lg:pb-40` / `lg:py-32` where the artboard's 160 and 128 px read as part of the layout (Home uses `lg:pb-40` the same way); `text-display` (weight 300) for the `h1`, in slate as the artboard; `text-title` for every `h2`; `text-subtitle` for the 22–26 px lines (problem items, card titles); `text-lead` for the 19 px paragraphs, the step titles, the operations and the fact titles; `text-body` / `text-small` for 15–16 and 13–14 px; `rounded-media` (32 px) for the navy and mist panels, `rounded-card` (24 px) for the cards and the operations box, `rounded-panel` (16 px) for the agenda card; `shadow-card` on the feature cards; rules `border-line` on light and `border-paper/16` on navy (a palette transparency). The artboard's slate-soft is not used on mist (4.46:1, under 4.5).
10. **Numbers in sentences.** "99,5 %" / "99.5%" and "14 días" / "14 days" are written in the copy file as Intl writes them for each locale, with a comment, as `ui.ts` does for the support hours: a formatter for one number used once would be a one-time helper.
11. **No anchors added.** The artboard's section ids (`incluye`, `como-funciona`, `sus-datos`) have no link pointing at them; only Planes keeps its id, from `Plans`.

## Risks / Trade-offs

- [No meta description: Lighthouse SEO about 90] → LUZWEB-12 owns it; measured and reported, not changed here.
- [The header's "Planes" goes to the home page's plans, not this page's] → The header is shared and unchanged; the artboard's `#planes` on this page is listed as a difference.
- [The dark eyebrow came from another issue] → Everything else was built and checked first; after PR #12 merged, `main` was merged into this branch and the label switched with one prop.
