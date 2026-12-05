# Proposal

LUZWEB-9, "Assistant coming-soon page (/assistant)".

## Why

**Problem.** The header's Productos → "Luzmai Assistant" and the footer already link to `/assistant`, but the page does not exist: the link answers with the 404 page. Luzmai Assistant, the second product, is described only in the design canvas, and `luzmai.ai` (LUZWEB-13) has nowhere to redirect.

## What Changes

- New page `/assistant` (Spanish) and `/en/assistant` (English), built from the Assistant artboard: the hero with the "Próximamente" pill and the example conversation, "Tres formas de ayudar" (three cards with the 1-of-3 dot marker), "Una sola agenda" on navy, "Lo que viene después", and the closing with the typing dots, "Probar Luzmai" and the note.
- New copy file `src/i18n/pages/assistant.ts`, Spanish from the artboard word for word, English translated.
- New page-local component `src/components/assistant/TypingDots.astro`, the chat's three typing dots, used twice on the page; they animate in CSS and stop with reduced motion.
- `Eyebrow` gains `surface?: "light" | "dark"`, so its label reads in mint on navy (the orchestrator's decision); `/styleguide` shows it.

**Outcome.** "Luzmai Assistant" opens the page in either language, the header marks it as the current page, and the page meets the site's accessibility and performance targets.

**Non-goals.**

- A price, a date, or any promise beyond the artboard's copy.
- The page's meta description, canonical URL, Open Graph image and structured data (LUZWEB-12).
- The `luzmai.ai` redirect (LUZWEB-13).
- Any change to `BaseLayout`, `Header`, `Footer`, `Button`, `Pill`, `CheckList`, `SectionHeader`.

## Capabilities

### New Capabilities

- `assistant-page`: the Luzmai Assistant coming-soon page in Spanish and English, its sections, its copy, its example conversation, and how it behaves for keyboard, screen reader and reduced-motion users.

### Modified Capabilities

None.

## Impact

- New: `src/components/pages/Assistant.astro`, `src/components/assistant/TypingDots.astro`, `src/pages/assistant.astro`, `src/pages/en/assistant.astro`, `src/i18n/pages/assistant.ts`.
- Changed: `src/components/Eyebrow.astro` (the `surface` prop, default unchanged), `src/pages/styleguide.astro` (one entry).
- No new dependency, no media, no change to the build, the headers or the deploy.
