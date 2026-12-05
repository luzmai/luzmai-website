# Tasks

## 1. Copy

- [x] 1.1 Write `src/i18n/pages/about.ts`: `es` from the Nosotros artboard word for word, `en: typeof es` translated, no `as const`. Skills: none locked (Copy). Verify: `pnpm check` and `pnpm test` (dictionary parity) pass.
- [x] 1.2 Add `signUp: "https://app.luzmai.com/sign-up"` to `localizedLinks` in `src/i18n/ui.ts`, the line right after `signIn`, nothing else. Skills: none locked (Copy). Verify: `git diff src/i18n/ui.ts` shows one added line; `pnpm check` passes.

## 2. Page

- [x] 2.1 Build `src/components/pages/About.astro` (hero, founder, story band, quote, closing) with tokens only, and the two route files `src/pages/about.astro` and `src/pages/en/about.astro`. Skills: accessibility, frontend-design (Page or layout); accessibility, tailwind-css-patterns, frontend-design (Component). Verify: `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm check:built` pass; no hex, px font size, arbitrary radius or inline `style` in the diff.
- [x] 2.2 Luz María's photo through `<Picture>` (AVIF, WebP, widths, sizes, priority) and the closing video through `Video` with the pause and play labels. Skills: web-perf (Media); accessibility, web-perf (Motion and interaction). Verify: the built HTML has the AVIF and WebP sources and `fetchpriority="high"` on the photo; the video's pause control toggles its label; with reduced motion only the poster shows.

## 3. Visual and quality checks

- [x] 3.1 Screenshots of `/about` and `/en/about` at 1440 and 390 next to the artboard's; differences listed, each fixed or explained. Skills: none locked, Playwright MCP (Reading the design, and the visual check). Verify: the screenshots are in commit `ee0250f` (removed in the next commit) and shown in the pull request body (#10).
- [x] 3.2 axe at 1440, 390 and 320 on both languages, no reflow at 320, a keyboard pass, `aria-current` on the header link, a clean console. Skills: accessibility (Page or layout). Verify: axe reports 0 violations; `scrollWidth` equals `clientWidth` at 320.
- [x] 3.3 Lighthouse, mobile and desktop, `es` and `en`, on the built page served by `wrangler dev`. Skills: web-perf (Media). Verify: Performance 95 or more on mobile, Accessibility, Best Practices and SEO 100, LCP under 2.5 s on mobile; or the cause and the owning issue named.

## Workflow follow-up

- `/opsx:verify`, `/opsx:sync`, `/opsx:archive` on this branch, then `/web-review` and `/web-open-pr`.

## Evidence

- 1.1, 1.2: `pnpm check` 0 errors; `pnpm test` 71 passed (the dictionary test reads `about.ts`); `ui.ts` diff is one added line.
- 2.1: `pnpm build` 7 pages; `pnpm check:built` "Languages checked on 7 pages."; `pnpm lint` clean; no `style=` in `dist/about.html` or `dist/en/about.html`.
- 2.2: the photo's `<img>` has `loading="eager"`, `fetchpriority="high"`, AVIF and WebP sources at 320–800 w; the pause control toggles "Pausar el video" / "Reanudar el video" and the video's state; with reduced motion the video and its control are hidden, the poster shows and no video file is requested.
- 3.1: screenshots at 1440 and 390, both languages, next to the artboard's, in commit `ee0250f` and in the pull request body (#10).
- 3.2: axe 4.14.1 (WCAG 2.0–2.2 A/AA and best practice), 0 violations at 1440, 390 and 320 in both languages; `scrollWidth` equals the width at 320; tab order skip link → header → pause control → "Probar Luzmai" → footer; `aria-current="page"` on `/about` and `/en/about`; console clean.
- 3.3: Lighthouse 12.8.2 on `wrangler dev`: Performance 100 (mobile and desktop, both languages), Accessibility 100, Best Practices 100, SEO 91; LCP 1.4 s mobile, 0.3 s desktop; CLS 0. SEO 91 is the `meta-description` audit only: the page has no description, which is LUZWEB-12's SEO component and has no approved text. Left open.
