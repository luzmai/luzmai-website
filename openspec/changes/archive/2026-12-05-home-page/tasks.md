# Tasks

## 1. Copy and links

- [x] 1.1 Add `signUp: "https://app.luzmai.com/sign-up"` after `signIn` in `localizedLinks` (`src/i18n/ui.ts`). Row: Copy. Skills: none locked. Verify: `pnpm check`.
- [x] 1.2 Write the home page's copy in `src/i18n/pages/home.ts` (`es` from the artboard, `en: typeof es`), from recon §4. Row: Copy. Skills: none locked. Verify: `pnpm check`, `pnpm test`.
- [x] 1.3 Write `src/i18n/sections/plans.ts` (copy and `planPrices`), and extend `tests/i18n-dictionaries.test.ts` to read `src/i18n/sections/*.ts`. Row: Copy; Unit test. Skills: none locked. Verify: `pnpm test` lists the plans dictionary.

## 2. Components

- [x] 2.1 Build `src/components/media/VideoCarousel.astro`: stacked `Video` slides, dot buttons, pause button, the rotation script (design decisions 1–6). Row: Component; Motion and interaction; Media. Skills: accessibility, tailwind-css-patterns, frontend-design, web-perf. Verify: `pnpm check`; in the browser, rotation every 6 s, pause and resume, dot choice, reduced motion.
- [x] 2.2 Build `src/components/sections/Plans.astro` from `PlanCard` and `PlanFootnotes`, id `plansAnchor[lang]`. Row: Component. Skills: accessibility, tailwind-css-patterns, frontend-design. Verify: `pnpm check`; `/#planes` and `/en#plans` land on it.
- [x] 2.3 Add an optional image crop to `StoryBlock.astro`, leaving other uses unchanged. Row: Component. Skills: accessibility, frontend-design. Verify: `pnpm build`; `/styleguide` unchanged.

- [x] 2.4 Make `ProductCard.astro` a block link (design decision 10) after axe reported `label-content-name-mismatch`. Row: Component. Skills: accessibility, tailwind-css-patterns, frontend-design. Verify: axe 0 violations on `/`, `/en`, `/styleguide`; one focus stop per card.

## 3. Page

- [x] 3.1 Compose `src/components/pages/Home.astro`: hero, products, plans, story. Row: Page or layout. Skills: accessibility, frontend-design. Verify: `pnpm build`, `pnpm check:built`; screenshots of `/` and `/en` at 1440 and 390 beside the artboard.
- [x] 3.2 Update `docs/media.md` where it names this issue for the carousel. Row: documentation. Verify: read.

## 4. Checks

- [x] 4.1 `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm check:built`, `pnpm test`, `pnpm check:reference` exit 0.
- [x] 4.2 axe with no violations on `/` and `/en` at 1440, 390, 320, playing and paused; keyboard pass; no reflow at 320; console clean. Row: Reading the design, and the visual check.
- [x] 4.3 Lighthouse (mobile and desktop, `/` and `/en`) on `wrangler dev`: Performance ≥ 95 mobile, Accessibility and Best Practices 100, SEO 100 except `meta-description` (LUZWEB-12), LCP < 2.5 s mobile; reports in the evidence folder. Row: Media. Skills: web-perf.

## 5. Review round 1

- [x] 5.1 Drop the `load()` after raising the next video's `preload`, so each video is one request and none is aborted. Verify: network log.
- [x] 5.2 Start buffering the next videos only after the carousel has been on screen. Verify: `/#planes` fetches no hero-02 or hero-03 file.
- [x] 5.3 Keyboard focus entering the carousel pauses it until the pause button resumes it (AC-7). Verify: in the browser, and axe on `/` at 390 and 1440.
- [x] 5.4 The plans band uses the page sections' vertical padding (`py-section`, `lg:py-40`). Verify: `pnpm build`.

## Workflow follow-up

- `/opsx:verify`, `/opsx:sync`, `/opsx:archive` on this branch, then `/web-review` and `/web-open-pr`.
