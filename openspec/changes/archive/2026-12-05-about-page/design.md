# Design

## Context

See `proposal.md` for why, `recon-brief.md` for reuse, the artboard and the copy, and `specs/about-page/spec.md` for the requirements. The site already has the frame (`BaseLayout`, header, footer), the i18n routing, the tokens, the shared components, and the media for this page.

## Goals / Non-Goals

**Goals:** rebuild the Nosotros artboard with the site's tokens and components, in two languages, with no new shared part and no change to a shared component.

**Non-Goals:** meta description, canonical, Open Graph and JSON-LD (LUZWEB-12); any change to `Video.astro` (LUZWEB-7 may change it).

## Pieces

| Piece                                                                                   | Piece-map row                            | Sources                                                           | Rules                                  | Skills                                                |
| --------------------------------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------- |
| `src/components/pages/About.astro`, `src/pages/about.astro`, `src/pages/en/about.astro` | Page or layout                           | `design/canvas/Nosotros.dc.html`; Astro docs on pages and routing | ui-theme, accessibility, copy-language | accessibility, frontend-design                        |
| Layout and styling inside the page (Tailwind utilities, tokens only)                    | Component                                | Componentes, the artboard                                         | ui-theme, accessibility, code-quality  | accessibility, tailwind-css-patterns, frontend-design |
| `src/i18n/pages/about.ts`, `signUp` in `src/i18n/ui.ts`                                 | Copy                                     | The artboard; `docs/claims-and-words.md`; the glossary            | copy-language, claims                  | none locked                                           |
| Luz María's photo (`<Picture>`), the closing video (`Video`)                            | Media                                    | `docs/media.md`; Astro docs on images                             | performance-media, accessibility       | web-perf                                              |
| The video's pause control and reduced motion (through `Video`)                          | Motion and interaction                   | The artboard, the issue                                           | accessibility, performance-media       | accessibility, web-perf                               |
| Screenshots, axe, Lighthouse                                                            | Reading the design, and the visual check | `design/README.md`                                                | ui-theme                               | none locked; Playwright MCP                           |

No unit test is added: `tests/i18n-dictionaries.test.ts` already reads every file in `src/i18n/pages/`, and `pnpm check:built` covers the routes and `hreflang`.

## Decisions

1. **One page component, two thin routes.** `About.astro` reads its language from the URL, as `Home.astro` does. Alternative: one dynamic `[lang]` route; rejected, the site's routing (Spanish at the root, no prefix) and the Home pattern already decide it.
2. **No new component.** The founder block, the chapter list, the quote and the closing are each used once, so they stay markup in `About.astro` (`code-quality.md`: no helper for one-time use). `StoryBlock` is not bent to fit: its layout (two panels on mist, a link) is the Home's.
3. **Chapters are `h3` headings with their number inside.** The artboard shows the number and the title as one line under the band's `h2`. An `h3` makes each chapter reachable by heading navigation and keeps the order h1 → h2 → h3. The number is derived from the position (01–04), not written in the copy file: it is not language.
4. **The quote is a `<blockquote>` on a dark surface.** The band carries `data-surface="dark"` so any focus ring inside turns paper (none is focusable today). The three dots are an inline SVG, `aria-hidden`, sized with spacing utilities, rose at 50, 75 and 100 % as in the logo.
5. **Values from the tokens, not the artboard.** Section spacing is `py-section` (96 px, Fundamentos) where the artboard has 112 and 128; type sizes are the scale's (`text-display-xl` for the h1, `text-statement` for the founder's paragraph, `text-display` for the quote, `text-lead` for the 19–22 px paragraphs). Widths that no token names use Tailwind's container scale (`max-w-5xl` for the h1 and the quote, `max-w-xl` for the lead); `max-w-text` (760 px) for the story band, as Fundamentos says for running text.
6. **The photo is the page's priority image.** On a 1440 × 900 or a 412 × 823 screen the photo is the largest element in view or the first below it, so `<Picture priority>` loads it eagerly with `fetchpriority="high"`; the poster of the closing video stays lazy. Widths 320–800 (the file is 800 px wide), `sizes` from the layout: the full width minus the gutters on a phone, half the 1200 px container minus the gap from 1024 px.
7. **The closing video uses `Video` unchanged,** with `pauseLabel` and `playLabel` from the copy file and a class that gives the box its 16:11 ratio, its width (at most 480 px), its corners and a mist background behind the poster.
8. **The button links to sign-up.** `signUp` is added to `localizedLinks` as one line after `signIn`, so the Home lane's identical line merges cleanly.

## Risks / Trade-offs

- [No meta description: Lighthouse SEO may score below 100] → The description belongs to the SEO component of LUZWEB-12, and the artboard has no approved text for it. Measured and reported; not invented here.
- [`text-lead` has a line height of 1.45 where the artboard's chapter text has 1.7] → Fundamentos wins over an artboard; the type scale has no long-reading size. Noted in the pull request.
- [The page title is not in the artboard's visible copy] → It takes the artboard's own `<title>` words ("Luzmai — nosotros"), page name first. Listed for review.
