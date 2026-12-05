# Proposal

LUZWEB-10, "About page (/about): the story of Luz María".

## Why

**Problem.** The header and the footer already link to "Nosotros", but `/about` and `/en/about` do not exist: the link answers with the 404 page. The site's one personal page, the story of the founder's grandmother that gives Luzmai its name, is only in the design canvas.

## What Changes

- New page `/about` (Spanish) and `/en/about` (English), built from the Nosotros artboard: the hero, the photo of Luz María beside the founder's paragraph, the four chapters on the mist band, the navy quote with the three dots, and the closing (the about video with its pause control, "Por eso hacemos Luzmai." and the "Probar Luzmai" button).
- New copy file `src/i18n/pages/about.ts`, Spanish from the artboard word for word, English translated.
- `localizedLinks` gains `signUp` (`https://app.luzmai.com/sign-up`), where "Probar Luzmai" goes.

**Outcome.** "Nosotros" / "About us" opens the page in either language, the header marks it as the current page, and the page meets the site's accessibility and performance targets.

**Non-goals.**

- The page's meta description, canonical URL, Open Graph image and structured data: the SEO component is LUZWEB-12's.
- Any change to the shared components (`Video`, `Button`, `Eyebrow`, `Header`, `Footer`) or the layout.
- The Home page's story block that links here (LUZWEB-7).

## Capabilities

### New Capabilities

- `about-page`: the about page in Spanish and English, its sections, its copy, its media, and how it behaves for keyboard, screen reader and reduced-motion users.

### Modified Capabilities

None.

## Impact

- New: `src/components/pages/About.astro`, `src/pages/about.astro`, `src/pages/en/about.astro`, `src/i18n/pages/about.ts`.
- Changed: `src/i18n/ui.ts` (one line, `signUp`).
- Media already in the repository (LUZWEB-5): `luz-maria.jpg`, `about-closing.*`. No new dependency; no change to the build, the headers or the deploy.
