# Tasks

## 1. Copy

- [x] 1.1 Write `src/i18n/pages/assistant.ts`: `es` from the Assistant artboard word for word, `en: typeof es` translated, no `as const`. Skills: none locked (Copy). Verify: `pnpm check` and `pnpm test` (dictionary parity) pass.

## 2. Components

- [x] 2.1 Add `surface?: "light" | "dark"` to `src/components/Eyebrow.astro` (dark: `text-mint`, dots rose) and its entry in `src/pages/styleguide.astro`. Skills: accessibility, tailwind-css-patterns, frontend-design (Component). Verify: `pnpm check`; `/about` and `/styleguide` light eyebrows unchanged in the build; the dark one has `text-mint`.
- [x] 2.2 Build `src/components/assistant/TypingDots.astro` (sizes `sm`, `lg`; tones `paper`, `rose`), keyframes in its `<style>`, 3 runs, `animation: none` with reduced motion. Skills: accessibility, tailwind-css-patterns, frontend-design (Component); accessibility, web-perf (Motion and interaction). Verify: no `style=` in the built HTML; dots at rest after 5 s; still with reduced motion.

## 3. Page

- [x] 3.1 Build `src/components/pages/Assistant.astro` (hero with pill and conversation, ways, navy band, later, closing and note) with tokens only, and the route files `src/pages/assistant.astro` and `src/pages/en/assistant.astro`. Skills: accessibility, frontend-design (Page or layout); accessibility, tailwind-css-patterns, frontend-design (Component). Verify: `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm check:built` pass; no hex, px font size, arbitrary radius or inline `style` in the diff.

## 4. Visual and quality checks

- [x] 4.1 Screenshots of `/assistant` and `/en/assistant` at 1440 and 390 next to the artboard's; differences listed, each fixed or explained. Skills: none locked, own headless Chromium (Reading the design, and the visual check). Verify: the screenshots are in commit `e20dffd` (removed in the next commit) and shown in the pull request body.
- [x] 4.2 axe at 1440, 390 and 320 on both languages, no reflow at 320, a keyboard pass, `aria-current` on the header link in both languages, the conversation's name, reduced motion, a clean console. Skills: accessibility (Page or layout). Verify: axe reports 0 violations; `scrollWidth` equals `clientWidth` at 320.
- [x] 4.3 Lighthouse, mobile and desktop, `es` and `en`, on the built page served by `wrangler dev`. Skills: web-perf (Media). Verify: Performance 95 or more on mobile, Accessibility and Best Practices 100, LCP under 2.5 s on mobile; SEO held below 100 only by the missing meta description (LUZWEB-12).

## Workflow follow-up

- `/opsx:verify`, `/opsx:sync`, `/opsx:archive` on this branch, then `/web-review` and `/web-open-pr`.

## Evidence

- 1.1: `pnpm check` 0 errors; `pnpm test` 74 passed (the dictionary test reads `assistant.ts`).
- 2.1: `Eyebrow` renders `text-slate` by default and `text-mint` with `surface="dark"`; axe 0 violations on `/styleguide`, `/about`, `/en/about`.
- 2.2: no `style=` in `dist/assistant.html` or `dist/en/assistant.html`; the `typing` keyframes are in the page's hashed `<style>`; `document.getAnimations()` holds 6 running typing animations at 1 s and none at 6 s; with reduced motion every dot computes `animation-name: none`, opacity 1.
- 3.1: `pnpm build` 9 pages; `pnpm check:built` "Languages checked on 9 pages."; `pnpm lint` clean; the built page has one `h1`, four `h2` and five `h3`; both buttons link to `https://app.luzmai.com/sign-up`.
- 4.1: screenshots at 1440 and 390, both languages, next to the artboard's, in commit `e20dffd` and in the pull request body.
- 4.2: axe 4.14.1 (WCAG 2.0–2.2 A/AA and best practice), 0 violations at 1440, 390 and 320 in both languages; `scrollWidth` equals the width at 320; tab order skip link → logo → Productos → Planes → Nosotros → Iniciar sesión → English → "Probar Luzmai Business" → "Probar Luzmai" → footer; `aria-current="page"` on the header's `/assistant` and `/en/assistant`; the conversation is `img` with its name in each language; console clean.
- 4.3: Lighthouse 12.8.2 on `wrangler dev`: Performance 100, Accessibility 100, Best Practices 100 (mobile and desktop, both languages); SEO 90; LCP 1.4 s mobile, 0.3 s desktop; CLS 0. SEO 90 is the `meta-description` audit only (LUZWEB-12); it reads 90 here and 91 on `/about` because this page has no image, so `image-alt` is not applicable and the one failing audit weighs more.
