# Tasks

## 1. Copy

- [x] 1.1 Write `src/i18n/pages/business.ts` (`es` from the artboard, `en: typeof es`, no `as const`), from recon §4. Row: Copy. Skills: none locked. Verify: `pnpm check`, `pnpm test`.

## 2. Components and page

- [x] 2.1 Build `src/components/business/AgendaExample.astro`: the white card with `role="img"` and its name, the day and times from `formatDate`, four rows with the state pills, the free-times row (design decisions 2–5). Row: Component. Skills: accessibility, tailwind-css-patterns, frontend-design. Verify: `pnpm check`; in the browser at 1440, 390 and 320.
- [x] 2.2 Compose `src/components/pages/Business.astro` (hero, El problema, Qué incluye, the navy band, `Plans`, Sus datos, closing) and the routes `src/pages/business.astro`, `src/pages/en/business.astro`. Row: Page or layout; Component. Skills: accessibility, frontend-design, tailwind-css-patterns. Verify: `pnpm build`, `pnpm check:built`; screenshots of `/business` and `/en/business` at 1440 and 390 beside the artboard.
- [ ] 2.3 After PR #12 merges: merge `origin/main`, pass `surface="dark"` to the navy band's `Eyebrow`. Row: Component. Skills: accessibility. Verify: `pnpm check`; axe contrast on the band.

## 3. Checks

- [ ] 3.1 `pnpm check`, `pnpm lint`, `pnpm build`, `pnpm check:built`, `pnpm test`, `pnpm check:reference` exit 0.
- [ ] 3.2 axe with no violations on `/business` and `/en/business` at 1440, 390 and 320; keyboard pass; no reflow at 320; `aria-current` on Productos → Luzmai Business in both languages; console clean; no `style=""` in the built HTML. Row: Reading the design, and the visual check. Skills: accessibility.
- [ ] 3.3 Lighthouse (mobile and desktop, `/business` and `/en/business`) on `wrangler dev`: Performance ≥ 95 mobile, Accessibility and Best Practices 100, LCP < 2.5 s mobile; SEO reported (the meta description is LUZWEB-12's); reports in the evidence folder. Row: Reading the design, and the visual check. Skills: web-perf.

## Workflow follow-up

- `/opsx:verify`, `/opsx:sync`, `/opsx:archive` on this branch, then `/web-review` and `/web-open-pr`.
