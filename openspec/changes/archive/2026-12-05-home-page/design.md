# Design

## Context

See `proposal.md` and `recon-brief.md`. The shared components, tokens, media, and bilingual routing are merged. `Video.astro` already renders a silent video over an AVIF/JPEG poster, hides the video with reduced motion, and lets a parent own its playback (`autoplay={false}`).

## Goals / Non-Goals

**Goals:** the Inicio artboard at 1440 and 390 in both languages; a carousel that meets WCAG 2.2.2 and honors reduced motion; a plans section another page reuses unchanged; Lighthouse targets met on mobile.

**Non-Goals:** the SEO component (LUZWEB-12); a generic carousel for other content.

## Pieces

| Piece                  | Files                                                                                                                                                                                 | Piece-map row                            | Skills                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------- |
| Page                   | `src/components/pages/Home.astro` (rendered by `src/pages/index.astro`, `src/pages/en/index.astro`)                                                                                   | Page or layout                           | accessibility, frontend-design                        |
| Layout                 | `src/layouts/BaseLayout.astro` (optional meta description)                                                                                                                            | Page or layout; SEO                      | accessibility, frontend-design, seo                   |
| Component              | `src/components/media/VideoCarousel.astro`, `src/components/sections/Plans.astro`, `src/components/StoryBlock.astro` (optional crop), `src/components/ProductCard.astro` (block link) | Component                                | accessibility, tailwind-css-patterns, frontend-design |
| Motion and interaction | the carousel's script                                                                                                                                                                 | Motion and interaction                   | accessibility, web-perf                               |
| Media                  | the hero posters and videos, the story photo                                                                                                                                          | Media                                    | web-perf                                              |
| Copy                   | `src/i18n/pages/home.ts`, `src/i18n/sections/plans.ts`, `src/i18n/ui.ts` (`signUp`)                                                                                                   | Copy                                     | none locked                                           |
| Unit test              | `tests/i18n-dictionaries.test.ts`                                                                                                                                                     | Unit test                                | none locked                                           |
| Docs                   | `docs/media.md`                                                                                                                                                                       | — (documentation rule)                   | none locked                                           |
| Visual check           | screenshots, axe, Lighthouse                                                                                                                                                          | Reading the design, and the visual check | none locked; Playwright MCP                           |

## Decisions

1. **Carousel with CSS and a small module script, not Embla.** The three slides are stacked in one 16:13 box; the current one has `data-current` and `opacity-100`, the others `opacity-0`, with a 1.2 s opacity transition (the artboard's). The script only sets which slide is current, plays its video, pauses the others, and runs a 6 s timeout. Embla's fade plugin would add a dependency that ships to the browser for what an opacity transition does; the carousel has no swipe or drag in the design. _Alternative:_ Embla + fade (Componentes names it) — rejected: same visual result, more JavaScript, and a new dependency (a `[discuss]` item by the rules) with no gain.
2. **The timer is a `setTimeout` per slide, restarted on every change.** Picking a dot restarts the 6 s, so the chosen video gets its full time. The timer runs only while motion is allowed, the carousel is on screen (IntersectionObserver), the tab is visible, and the person has not paused it. Off screen or in a hidden tab it stops without counting as the person's pause.
3. **Pause is the person's choice and holds.** It stops the video and the timer and swaps the label; it has no `aria-pressed`, as `Video.astro` does. If the browser refuses to play (Low Power Mode, data saver: `NotAllowedError`), the control switches to "resume", so a tap starts it. An `AbortError` (a `pause()` that interrupts a pending `play()`) is expected and ignored, so the console stays clean.
4. **Reduced motion.** Each slide's `<source>` carries the motion media query (inside `Video.astro`), so no video downloads; the videos and the whole control bar are hidden with `motion-reduce:hidden`; the script shows the first slide and runs no timer. If the setting changes while the page is open, the script follows it (`Video.astro` already re-selects the sources).
5. **Loading.** Slide 1 is `eager`: its poster is `loading="eager"` and `fetchpriority="high"` (the LCP), and its video preloads. Slides 2 and 3 are `preload="none"`; once the current video can play through, the next one's `preload` is set to `auto`, so it is ready by the crossfade without competing with the first paint.
6. **Controls.** One bar at the bottom of the box: a navy pill with three 44 × 44 dot buttons (the artboard draws them 32 wide; the site's rule is 44 × 44), and a round navy 44 px pause button. The pill is a dark surface, so the global focus ring turns paper on it; the pause button uses the double ring of `Video.astro` so it shows on any frame.
7. **Plans section is self-contained.** `Plans.astro` takes only `lang`. It reads its copy from `src/i18n/sections/plans.ts`, prices from a language-free `planPrices` there, and writes them with `formatPrice`. Its id is `plansAnchor[lang]`. It carries no outer margin, so a page sets its own spacing.
8. **Spacing from the artboard on Tailwind's 4 px scale.** Container `max-w-page` with `px-gutter`, as the header; the hero/text split is a 4 : 7 grid (the artboard's flex 1 : 1.75 at 1200 px). Text sizes and colors are tokens: the headline is `text-display` in slate (Fundamentos' weight 300 wins over the artboard's 400).
9. **Meta description.** An optional `description` prop on `BaseLayout` renders one `<meta name="description">`; the home passes the one description of `docs/claims-and-words.md` §1. LUZWEB-12 replaces this with its SEO component.
10. **Product card as a block link.** axe reported `label-content-name-mismatch` (WCAG 2.5.3) on the card that was itself a link named by `aria-labelledby` with its call: the name held less than the text the link shows. The call becomes the link, and its `::after` covers the card (`relative` card, `after:absolute after:inset-0`), so the whole card is still one target and one focus stop, the name is exactly the words shown, and the pill and statement describe it (`aria-describedby`). The ring moves to the card with `has-focus-visible:`. _Alternative:_ the whole card as the link's name — rejected: a screen reader would read the card's every line as the name.

## Risks / Trade-offs

- [Chrome counts a playing video's first frame as an LCP candidate] → on the local server Lighthouse names the first video as the LCP element and still measures 1.5 s on the mobile profile. The video is the poster's size and starts on the poster's frame (`docs/media.md`), so on a slow network the poster (high priority, about 45 KB) paints first and the same-size video does not become a later, larger candidate.
- [Safari and `Range` requests on Workers static assets] → files stay small; LUZWEB-13 owns a fix if the preview shows a problem.
- [The artboard's 32 px dot buttons] → 44 px wide here (site rule); the pill is wider than drawn.
