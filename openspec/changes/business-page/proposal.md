# Proposal

LUZWEB-8, Business page (`/business`).

## Why

Home's Business card, the header's Productos menu and the footer all link to `/business`, which does not exist yet. It is the page that says what Luzmai Business is, what it includes, how a chat tool connects to it, what it costs and what is done with the data. The design (Business artboard), the shared components (LUZWEB-6), the plans section (LUZWEB-7) and the bilingual routing (LUZWEB-11) are merged, so it can be built now, in Spanish and English together.

## What Changes

- `/business` and `/en/business` render the Business artboard: the hero with an agenda example in a navy panel, El problema, Qué incluye, Para su herramienta de chat, Planes, Sus datos, and the closing panel.
- The agenda example is markup with `role="img"` and an accessible name in each language, its day and times formatted per locale with `src/i18n/format.ts`, in a page-local component under `src/components/business/`.
- "Planes" is `src/components/sections/Plans.astro`, unchanged.
- The page's copy is one file, `src/i18n/pages/business.ts` (`es` from the artboard, `en: typeof es`). "Sus datos" uses `docs/claims-and-words.md`'s wording.
- The navy band's label uses `Eyebrow`'s `surface="dark"` from LUZWEB-9 (PR #12) once it merges; `Eyebrow` is not edited here.

**Non-goals:** the SEO component, the meta description, Open Graph and the `SoftwareApplication` structured data (LUZWEB-12); any change to a shared component (Button, Eyebrow, Plans, PlanCard, ProductCard, Header, Footer, BaseLayout); any change to the canvas or the tokens; the header's "Planes" link (it keeps pointing to the home page's plans).

## Capabilities

### New Capabilities

- `business-page`: what the Business page shows, in what order, in both languages, and the quality it meets.

### Modified Capabilities

- none

## Impact

- New: `src/components/pages/Business.astro`, `src/components/business/AgendaExample.astro`, `src/i18n/pages/business.ts`, `src/pages/business.astro`, `src/pages/en/business.astro`.
- No dependency, no media, no script, no change to the build, the headers or the deploy. Two new indexable routes, both languages at once.
