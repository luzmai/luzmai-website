# Tasks

## 1. Copy

- [ ] 1.1 Write `src/i18n/pages/assistant.ts`: `es` from the Assistant artboard word for word, `en: typeof es` translated, no `as const`. Skills: none locked (Copy). Verify: `pnpm check` and `pnpm test` (dictionary parity) pass.

## 2. Components

- [ ] 2.1 Add `surface?: "light" | "dark"` to `src/components/Eyebrow.astro` (dark: `text-mint`, dots rose) and its entry in `src/pages/styleguide.astro`. Skills: accessibility, tailwind-css-patterns, frontend-design (Component). Verify: `pnpm check`; `/about` and `/styleguide` light eyebrows unchanged in the build; the dark one has `text-mint`.
- [ ] 2.2 Build `src/components/assistant/TypingDots.astro` (sizes `sm`, `lg`; tones `paper`, `rose`), keyframes in its `<style>`, 3 runs, `animation: none` with reduced motion. Skills: accessibility, tailwind-css-patterns, frontend-design (Component); accessibility, web-perf (Motion and interaction). Verify: no `style=` in the built HTML; dots at rest after 5 s; still with reduced motion.

## 3. Page

- [ ] 3.1 Build `src/components/pages/Assistant.astro` (hero with pill and conversation, ways, navy band, later, closing and note) with tokens only, and the route files `src/pages/assistant.astro` and `src/pages/en/assistant.astro`. Skills: accessibility, frontend-design (Page or layout); accessibility, tailwind-css-patterns, frontend-design (Component). Verify: `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm check:built` pass; no hex, px font size, arbitrary radius or inline `style` in the diff.

## 4. Visual and quality checks

- [ ] 4.1 Screenshots of `/assistant` and `/en/assistant` at 1440 and 390 next to the artboard's; differences listed, each fixed or explained. Skills: none locked, own headless Chromium (Reading the design, and the visual check). Verify: the screenshots are committed once, linked from the pull request body, and removed in the next commit.
- [ ] 4.2 axe at 1440, 390 and 320 on both languages, no reflow at 320, a keyboard pass, `aria-current` on the header link in both languages, the conversation's name, reduced motion, a clean console. Skills: accessibility (Page or layout). Verify: axe reports 0 violations; `scrollWidth` equals `clientWidth` at 320.
- [ ] 4.3 Lighthouse, mobile and desktop, `es` and `en`, on the built page served by `wrangler dev`. Skills: web-perf (Media). Verify: Performance 95 or more on mobile, Accessibility and Best Practices 100, LCP under 2.5 s on mobile; SEO 91 (no meta description, LUZWEB-12).

## Workflow follow-up

- `/opsx:verify`, `/opsx:sync`, `/opsx:archive` on this branch, then `/web-review` and `/web-open-pr`.
