# Proposal

LUZWEB-7, Home page (`/`).

## Why

The site's root shows a placeholder heading. The home page is the first page a business owner reads: it says what Luzmai is, shows the two products and the plans, and tells the story behind the name. The design (Inicio artboard), the media (LUZWEB-5), and the shared components (LUZWEB-6) are merged, so the page can be built now, in Spanish and English together.

## What Changes

- `/` and `/en` render the Inicio artboard: the hero with its video carousel, the products, the plans band, and the story block.
- A video carousel component (Componentes, "Carrusel de videos"): three silent videos crossfading every 6 s, dot controls, a pause button, nothing moving with reduced motion. CSS and a small module script; no new dependency.
- A reusable plans section (`Plans.astro`, copy in `src/i18n/sections/plans.ts`) that the Business page will drop in unchanged. Its id is the plans anchor the header links to.
- `localizedLinks().signUp` (`https://app.luzmai.com/sign-up`); every "Probar Luzmai" / "Try Luzmai" points to it.
- The dictionary parity test also reads `src/i18n/sections/`.
- `StoryBlock` takes an optional image crop, so other pages do not change. The meta description is LUZWEB-12's: the layout is not changed for it, and Lighthouse SEO reads 91 until then (`meta-description`).
- `ProductCard` becomes a block link: the call is the link and covers the card, so the link's name is the words it shows (WCAG 2.5.3; axe `label-content-name-mismatch` failed on the card-as-link). Still one link and one focus stop per card.

**Non-goals:** the SEO component, Open Graph images, and structured data (LUZWEB-12); the Business, Assistant, and About pages; any change to the canvas or the tokens; a Worker that answers `Range` requests (LUZWEB-13).

## Capabilities

### New Capabilities

- `home-page`: what the home page shows and how its hero carousel behaves, in both languages.
- `plans-section`: the plans band, its prices, conditions, and links, as one section any page can show.

### Modified Capabilities

- none

## Impact

- New: `src/components/media/VideoCarousel.astro`, `src/components/sections/Plans.astro`, `src/i18n/sections/plans.ts`.
- Changed: `src/components/pages/Home.astro`, `src/i18n/pages/home.ts`, `src/i18n/ui.ts`, `src/components/StoryBlock.astro`, `src/components/ProductCard.astro`, `tests/i18n-dictionaries.test.ts`, `docs/media.md`.
- No dependency, no route change, no deploy or header change. The home page loads the first hero video (about 1 MB) and, once it plays, the next one.
