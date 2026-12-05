# Recon brief

LUZWEB-9, "Assistant coming-soon page (/assistant)". Workflow line: `RECOMMENDED WORKFLOW: with spec`.

## 1. Reuse

Extend, do not duplicate:

| Path                                                                                    | Use                                                                                                                                                                                                                                                                                       |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/pages/About.astro`, `src/pages/about.astro`, `src/pages/en/about.astro` | The pattern: one page component that reads its language from the URL, two thin route files                                                                                                                                                                                                |
| `src/i18n/pages/about.ts`                                                               | The pattern of the copy file: `es`, `en: typeof es`, no `as const`, default export keyed by language                                                                                                                                                                                      |
| `src/layouts/BaseLayout.astro`                                                          | The frame: language, skip link, header, `<main>`, footer, `hreflang` alternates. Takes `title`. Not changed                                                                                                                                                                               |
| `src/components/Eyebrow.astro`                                                          | Every section label with the three dots ("Luzmai Assistant", "Tres formas de ayudar", "Una sola agenda", "Después")                                                                                                                                                                       |
| `src/components/SectionHeader.astro`                                                    | Label + `h2` of "Tres formas de ayudar" and "Lo que viene después." (light surface)                                                                                                                                                                                                       |
| `src/components/Pill.astro`                                                             | "Próximamente" beside the hero's label: `tone="mint"`, `caps`, as the header's menu uses it                                                                                                                                                                                               |
| `src/components/Button.astro`                                                           | "Probar Luzmai Business" (hero) and "Probar Luzmai" (closing), primary, light surface                                                                                                                                                                                                     |
| `src/components/CheckList.astro` (with `CheckMark.astro`)                               | The three lines of each "Tres formas de ayudar" card: the mint check beside each item                                                                                                                                                                                                     |
| `src/i18n/ui.ts` `localizedLinks(lang).signUp`, `useTranslations(lang)("soon")`         | Both buttons go to sign-up; the pill reads the header's own "Próximamente" / "Soon" key instead of a second copy                                                                                                                                                                          |
| `src/components/Logo.astro`, `src/components/Eyebrow.astro` (the three dots)            | The pattern for the dot marker (an inline `svg`, `aria-hidden`, `currentColor` in rose, opacities 50/75/100 %) and for motion (CSS keyframes in the component's `<style>`, stopped by its own `prefers-reduced-motion` block and by the guard in `global.css`)                            |
| `src/styles/tokens.css`                                                                 | Every value: `text-display`, `text-title`, `text-subtitle`, `text-lead`, `text-body`, `text-small`, `text-label`; `rounded-media`, `rounded-card`, `rounded-bubble`, `rounded-tail`, `rounded-control`; `shadow-card`; the palette; `px-gutter`, `py-section`, `max-w-page`, `max-w-text` |

Not reused, on purpose: `ProductCard` (the Home's link card), `StoryBlock`, `PlanCard`. `SectionHeader` is not used on navy: its title is `text-ink`.

**Shared component changed (orchestrator's decision, 2026-12-05).** `Eyebrow.astro` hard-codes `text-slate`, which is about 2.6:1 on navy and fails WCAG 1.4.3; the artboard sets the navy band's label in mint. Option A was chosen: `Eyebrow` gains `surface?: "light" | "dark"` (dark is `text-mint`; the dots stay rose, as the artboard), the Button and CheckList pattern, with a `/styleguide` entry. The Home lane (LUZWEB-7) was told not to touch `Eyebrow`.

Parts in flight:

- Open pull requests: `gh pr list --state open` returned none on 2026-12-05.
- In Progress issues: LUZWEB-7 (Home) and LUZWEB-13 (Deploy). LUZWEB-7 builds the home page; its artboard has no chat bubble or typing dots (`grep` of `design/canvas/Home.dc.html`: the `td` keyframes are in its stylesheet but no element uses them). LUZWEB-13 owns `public/_headers`, `wrangler.jsonc` and the `luzmai.ai` redirect to this page; untouched here.
- New parts this change adds: `src/components/assistant/TypingDots.astro`, page-local, used twice on this page (the hero bubble and the closing box). The chat bubbles, the 1-of-3 marker and the cards are used once (a single loop each), so they stay markup in `src/components/pages/Assistant.astro` (`code-quality.md`, no helper for one-time use). The `rounded-bubble` and `rounded-tail` tokens already exist for the bubbles.

## 2. Design reference

Artboard: `design/canvas/Assistant.dc.html` ("luzmai.com/assistant"), opened with `pnpm design` on port 4433 in a headless Chromium of our own (the shared Playwright MCP browser is used by another lane): an accessibility snapshot and full-page screenshots at 1440 and 390 (evidence folder: `artboard-snapshot.yml`, `artboard-1440.png`, `artboard-390.png`). The cards, the manners and the later items are runtime lists, so the snapshot shows `{{ … }}` placeholders; their text is in the artboard's `text/x-dc` block. The products menu shows open because the canvas runtime is not in the snapshot.

Sections, in order:

1. **Hero.** Left: the label "Luzmai Assistant" with the three dots and the mint "Próximamente" pill; `h1` "Un asistente con inteligencia artificial que conoce su negocio." at display size in slate; a lead in slate; the "Probar Luzmai Business" button with "Su agenda puede empezar hoy." beside it in a small, softer slate. Right, a little wider (1 : 1.2): a rose panel (32 px corners) holding a white chat card (24 px corners): a header row (navy round avatar "SA", "Salón Aurora", "Asistente con inteligencia artificial"), then three bubbles (customer left on mist, assistant right on navy, customer left) and a navy bubble on the right with three paper typing dots. The card is `role="img"` with the name "Ejemplo de una conversación: un cliente pide una cita y el asistente le ofrece los horarios libres".
2. **Tres formas de ayudar.** Mist band: label, `h2` "Para sus clientes, para usted y para su equipo.", then three white cards with the one shadow, side by side on a wide screen: the 1-of-3 marker (three rose dots, the card's own dot full and the other two at 25 %), `h3` title, a paragraph in slate (a minimum height so the lists line up), a rule, and three lines with the mint check.
3. **Una sola agenda.** Navy band: label in mint (dots rose), `h2` "Lo que agenda el asistente, lo ve su equipo.", a paragraph in mist; beside it a bordered box (paper at 16 %, 24 px corners) with "Cómo se comporta" in capitals and three lines, each after a small mint dot.
4. **Lo que viene después.** Label "Después", `h2` "Lo que viene después.", two items side by side, each with a top rule, an `h3` and a paragraph in slate.
5. **Closing.** A 16:11 rose box (32 px corners) with a white bubble (tail at the bottom left) holding three large rose typing dots, decorative; beside it `h2` "Empiece hoy con Luzmai Business.", a paragraph in slate and "Probar Luzmai". Under the pair, across its width, a rule and the note in small slate type.

Narrow layout (390): one column throughout, same order; the chat panel follows the hero's text; the cards stack; the navy box follows the navy text; the closing box comes before its text.

Values the build takes from the tokens instead of the artboard: section spacing 96 px (`py-section`) where the artboard has 128 and 160; type from the scale (`text-display` weight 300 for the h1, where the artboard has 400; 15 px bubbles and 19 px paragraphs become `text-body` and `text-lead`; the 22 px later titles become `text-subtitle`); card padding 32 px (the 8 px grid) where the artboard has 36.

## 3. Related surfaces

- `src/components/Header.astro`: Productos → "Luzmai Assistant" links to `links.assistant` (`/assistant`, `/en/assistant`) with `aria-current="page"` when the page's path equals it; checked in both languages in the build. Not changed.
- `src/components/Footer.astro`: links to the assistant page already; not changed.
- `src/components/Eyebrow.astro`: gains the `surface` prop (default `light`, so every current use renders the same). Used by `SectionHeader`, `About.astro`, `/styleguide`.
- `src/pages/styleguide.astro`: one entry for the eyebrow on a dark surface.
- `tests/i18n-dictionaries.test.ts`: reads every file in `src/i18n/pages/`, so `assistant.ts` is checked for key parity, list lengths and no empty string, with no test change.
- `scripts/check-built-i18n.mjs` (`pnpm check:built`): checks `/assistant` and `/en/assistant` for `lang`, reciprocal `hreflang`, and the language switch.
- Pages in both languages: `/assistant` and `/en/assistant` are new; `/about`, `/en/about`, `/`, `/en` render as before (Eyebrow's default is unchanged).

Documents: `design/README.md` already maps `Assistant.dc.html` to `/assistant`. `.rulesync/rules/claims.md` already records the Product Owner's approval of this page's copy. README and `AGENTS.md`: none stale.

## 4. Copy and claims

Source of every Spanish string: `design/canvas/Assistant.dc.html`, word for word (the cards, the manners and the later items from its `text/x-dc` block). The page title is the artboard's own `<title>`, "Luzmai Assistant". "Próximamente" reuses `ui.ts` `soon`. The English is a translation; the full table, with the source of each word, is in the pull request body.

| Key                                | Español (source)                                                                                   | English                                                                                                         |
| ---------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| title, eyebrow                     | Luzmai Assistant                                                                                   | Luzmai Assistant (a name)                                                                                       |
| (ui.ts) soon                       | Próximamente                                                                                       | Soon                                                                                                            |
| heading                            | Un asistente con inteligencia artificial que conoce su negocio.                                    | An AI assistant that knows your business.                                                                       |
| lead                               | Trabaja con la misma agenda, … Atiende a sus clientes, le responde a usted y acompaña a su equipo. | It will work with the same schedule, … It will attend to your customers, answer you, and support your team.     |
| cta, ctaNote                       | Probar Luzmai Business · Su agenda puede empezar hoy.                                              | Try Luzmai Business · Your schedule can start today.                                                            |
| conversation (label, 3 lines, …)   | The artboard's chat                                                                                | Translated; times as Intl writes them for en-US (10:30 AM, 3:00 PM)                                             |
| ways (label, title, 3 cards)       | The artboard's band and its `faces` data                                                           | Translated                                                                                                      |
| agenda (label, title, body, 3)     | The navy band and its `manners` data                                                               | Translated                                                                                                      |
| later (label, title, 2 items)      | The band and its `later` data                                                                      | Translated                                                                                                      |
| closing (heading, body, cta, note) | "Empiece hoy con Luzmai Business.", its paragraph, "Probar Luzmai", the note                       | "Start today with Luzmai Business.", translated, "Try Luzmai" (the brief), the note as the orchestrator gave it |

Claims (`docs/claims-and-words.md`, and `.rulesync/rules/claims.md`):

- Rule 16 ("Luzmai is not the chat, the assistant, or the cashier"; never "asistente con inteligencia artificial", "responde por WhatsApp", "cobre sus citas") is about Luzmai Business. The Product Owner approved this page's copy in the canvas on 2026-12-05; it describes Luzmai Assistant, a separate product. No sentence attributes the assistant's abilities to Luzmai Business: "Probar Luzmai Business" and the closing invite to the agenda only.
- No price, no date (rule 5 does not apply: "Precio por anunciar" is the only word on price), no result promised (rule 17), no security, data or availability claim.
- The English describes the assistant as what it will do ("will"), never as available now; the Spanish keeps the artboard's present tense under the "Próximamente" pill and the note, as approved. The English carries the same claim, not a stronger one.
- §4: no testimonial, logo or user count. ManyChat and n8n are named as tools the business already uses, as the artboard and the admin's own Integrations name them.

Glossary words (luzmai-core `docs/design/glossary.md`, `messages/en.json`): cita → booking; cliente → customer; servicio → service; herramienta de chat → chat tool; horarios libres → free times; Próximamente → Soon; Asistente con inteligencia artificial → AI assistant (`ui.ts` `assistantSummary`); agenda → schedule (the admin's preset English for the renamable Scheduling; the noun "agenda" has no English sentence form in the glossary); reserva → reservation and paciente → patient (the admin's presets for Bookings and Customers). Usted throughout the Spanish.

Gaps: the artboard has no meta description; the SEO component and every page's description are LUZWEB-12's. This change adds none.
