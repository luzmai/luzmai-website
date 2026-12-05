# Design

## Context

See `proposal.md` for why, `recon-brief.md` for reuse, the artboard and the copy, and `specs/assistant-page/spec.md` for the requirements. The site already has the frame (`BaseLayout`, header, footer), the i18n routing, the tokens (including `rounded-bubble` and `rounded-tail` for chat bubbles), the shared components, and the `signUp` link.

## Goals / Non-Goals

**Goals:** rebuild the Assistant artboard with the site's tokens and components, in two languages, with one page-local component and one small, backward-compatible prop on `Eyebrow`.

**Non-Goals:** meta description, canonical, Open Graph and JSON-LD (LUZWEB-12); the `luzmai.ai` redirect (LUZWEB-13); any other shared component.

## Pieces

| Piece                                                                                                                     | Piece-map row                            | Sources                                                            | Rules                                  | Skills                                                                 |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------ | -------------------------------------- | ---------------------------------------------------------------------- |
| `src/components/pages/Assistant.astro`, `src/pages/assistant.astro`, `src/pages/en/assistant.astro`                       | Page or layout                           | `design/canvas/Assistant.dc.html`; Astro docs on pages and routing | ui-theme, accessibility, copy-language | accessibility, frontend-design                                         |
| `src/components/assistant/TypingDots.astro`; the `surface` prop of `src/components/Eyebrow.astro`; layout inside the page | Component                                | Componentes, the artboard                                          | ui-theme, accessibility, code-quality  | accessibility, tailwind-css-patterns, frontend-design                  |
| `src/i18n/pages/assistant.ts`                                                                                             | Copy                                     | The artboard; `docs/claims-and-words.md`; the glossary             | copy-language, claims                  | none locked                                                            |
| The typing dots' animation and reduced motion                                                                             | Motion and interaction                   | The artboard, the issue                                            | accessibility, performance-media       | accessibility, web-perf                                                |
| `/styleguide` entry for the dark eyebrow                                                                                  | Page or layout                           | Componentes                                                        | ui-theme, accessibility                | accessibility, frontend-design                                         |
| Screenshots, axe, Lighthouse                                                                                              | Reading the design, and the visual check | `design/README.md`                                                 | ui-theme                               | none locked; own headless Chromium (the MCP browser is another lane's) |

No unit test is added: `tests/i18n-dictionaries.test.ts` already reads every file in `src/i18n/pages/`, and `pnpm check:built` covers the routes and `hreflang`. The page has no logic of its own to test.

## Decisions

1. **One page component, two thin routes,** as About and Home. `Assistant.astro` reads its language from the URL.
2. **`TypingDots` is the one new component,** page-local, because the dots appear twice (the hero's navy bubble: small paper dots; the closing's white bubble: large rose dots). Props: `size: "sm" | "lg"`, `tone: "paper" | "rose"`. It follows Logo's pattern: the keyframes and the reduced-motion block live in its scoped `<style>`, which Astro hashes into the page's CSP; no inline `style`, no script. The bubbles, the 1-of-3 marker, the cards and the later items are each written once (a loop), so they stay markup in the page (`code-quality.md`).
3. **The dots stop within 5 seconds.** The artboard loops them forever. A loop that never ends is moving content presented beside other content for more than 5 s with no pause (WCAG 2.2.2, `.rulesync/rules/accessibility.md`). Alternatives: a pause button (a control for a decoration, which the artboard does not have), or an `IntersectionObserver` that starts the closing's dots on view (a script for a decoration). Chosen: the artboard's keyframes and timing (1.4 s, delays 0.16 s and 0.32 s), run 3 times (about 4.5 s), then at rest. With reduced motion the component's own block sets `animation: none`, so the dots show still at full opacity (the artboard's own reduced-motion state); the guard in `global.css` stays as a second stop.
4. **The conversation is a `div` with `role="img"` and `aria-label`,** as the artboard has it, so its bubbles are read as one described picture. Its visible text is still in the copy file in both languages, so the English page shows an English chat. The avatar's initials and the business name are part of the picture. The times follow the page's locale as Intl writes them (es-CR "10:30", "15:00"; en-US "10:30 AM", "3:00 PM"), written as strings in the copy file with a comment, as `ui.ts` does for the support hours.
5. **The pill sits inside the hero's label.** The artboard puts "Próximamente" in the same paragraph as "Luzmai Assistant". It goes in `Eyebrow`'s slot, after the label, so the label reads "Luzmai Assistant Próximamente" as one paragraph. Its word is the header's `soon` key, not a second copy.
6. **`Eyebrow` on navy.** Its `text-slate` is about 2.6:1 on navy. The orchestrator chose a `surface?: "light" | "dark"` prop (dark: `text-mint`, the artboard's label color on navy; the dots stay rose, as the artboard and the About quote). Default `light`, so every current use is unchanged. `SectionHeader` is not used on navy (its title is `text-ink`); the navy band composes `Eyebrow` and its own `h2`.
7. **Grid ratios without arbitrary values.** The hero's 1 : 1.2 is `lg:grid-cols-11` with spans 5 and 6; the navy band's 520 : 380 is `lg:grid-cols-12` with 7 and 5. The cards are `lg:grid-cols-3`; the later items `lg:grid-cols-2`.
8. **Values from the tokens, not the artboard.** `py-section` (96 px) where the artboard has 128 and 160; `text-display` (weight 300) for the h1, in slate as the artboard; `text-title` for the `h2`s; `text-subtitle` for the card titles and the later titles (the artboard's 26 and 22 px); `text-lead` for the 19–20 px paragraphs; `text-body` for the 15 px bubbles; `rounded-media` (32 px) for the rose panels, `rounded-card` (24 px) for the chat card, the cards and the navy box, `rounded-bubble` with a `rounded-*-tail` corner for the bubbles; `shadow-card` on the cards; card padding `p-8` (8 px grid) where the artboard has 36 px; the navy box's border `border-paper/16` (a palette transparency).
9. **Both buttons go to sign-up** (`localizedLinks(lang).signUp`), where the artboard has the app's root.

## Risks / Trade-offs

- [No meta description: Lighthouse SEO 91] → The description belongs to LUZWEB-12's SEO component and has no approved text. Measured and reported; not invented here.
- [The English uses "will" where the Spanish uses the present] → The orchestrator's rule for this page: the assistant is never described as available now in English. The Spanish is the approved artboard copy, under the pill and the note. Listed in the pull request's string table.
- [The dots stop after about 4.5 s; the closing's may have stopped before a person scrolls to it] → WCAG 2.2.2 wins over the artboard's endless loop; at rest the dots still read as a typing bubble.
