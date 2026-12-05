# Recon brief

LUZWEB-8, "Business page (/business)". Workflow line: `RECOMMENDED WORKFLOW: with spec`.

## 1. Reuse

Extend, do not duplicate:

| Path                                                                                    | Use                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/pages/Home.astro`, `About.astro`, `src/pages/{,en/}{index,about}.astro` | The pattern: one page component that reads its language from the URL, two thin route files                                                                                                                                                                            |
| `src/i18n/pages/home.ts`                                                                | The pattern of the copy file: `es`, `en: typeof es`, no `as const`, default export keyed by language                                                                                                                                                                  |
| `src/layouts/BaseLayout.astro`                                                          | The frame: language, skip link, header, `<main>`, footer, `hreflang` alternates. Takes `title`. Not changed (the meta description is LUZWEB-12's)                                                                                                                     |
| `src/components/sections/Plans.astro`, `src/i18n/sections/plans.ts`                     | "Planes", dropped in unchanged: its id is `plansAnchor[lang]`, its band and copy are the artboard's word for word                                                                                                                                                     |
| `src/components/SectionHeader.astro`                                                    | Label + `h2` of "Qué incluye" and "Sus datos" (light surfaces)                                                                                                                                                                                                        |
| `src/components/Eyebrow.astro`                                                          | The labels of the hero, "El problema", and "Para su herramienta de chat". On navy it takes `surface="dark"` from PR #12 (LUZWEB-9) once merged; not edited here                                                                                                       |
| `src/components/Button.astro`                                                           | "Probar Luzmai" in the hero and the closing, primary, light surface, to `localizedLinks(lang).signUp`                                                                                                                                                                 |
| `src/components/Pill.astro`                                                             | The booking states of the agenda example: "Confirmado" on mint, "Pendiente" on line, as Home's product card                                                                                                                                                           |
| `src/i18n/format.ts` `formatDate`                                                       | The example's day ("jue, 4 dic" / "Thu, Dec 4") and its times on a 24-hour clock, as Home does for the same "Citas de hoy" picture                                                                                                                                    |
| `src/i18n/ui.ts`                                                                        | `useTranslations(lang)("business")` for the hero's label ("Luzmai Business", a name); `localizedLinks(lang).signUp`                                                                                                                                                   |
| `src/styles/tokens.css`                                                                 | Every value: `text-display`, `text-title`, `text-subtitle`, `text-lead`, `text-body`, `text-small`, `text-label`; `rounded-media`, `rounded-card`, `rounded-panel`, `rounded-full`; `shadow-card`; the palette; `px-gutter`, `py-section`, `max-w-page`, `max-w-text` |

Not reused, on purpose: `ProductCard` (Home's link card; the hero's navy panel is not a link), `StoryBlock`, `PlanCard` directly (only through `Plans`).

The agenda example: Home draws a smaller "Citas de hoy" inside the Business `ProductCard` slot (two rows, no customer line, no free times, `aria-hidden`). Business's has four rows with a customer and resource line, a free-times row, and is `role="img"` with a name. The markup is not the same, so it is built page-local as `src/components/business/AgendaExample.astro` and nothing is extracted from Home.

Parts in flight:

- Open pull requests (`gh pr list --state open`, 2026-12-05): #12 (LUZWEB-9, Assistant). Its files: the assistant page and copy, `src/components/assistant/TypingDots.astro`, `src/pages/styleguide.astro`, and `src/components/Eyebrow.astro` (adds `surface?: "light" | "dark"`). The orchestrator named #12 the owner of the dark eyebrow; this change reuses it after #12 merges and does not build a second one.
- In Progress issues: LUZWEB-9 (above) and LUZWEB-13 (Deploy, owns `public/_headers` and `wrangler.jsonc`; untouched).
- New parts this change adds: `src/components/business/AgendaExample.astro`, page-local (the hero's picture; nothing else on the site draws it). The features, steps, operations and data facts are each one loop in the page, so they stay page markup (`code-quality.md`).

## 2. Design reference

Artboard: `design/canvas/Main.dc.html` ("luzmai.com/business"), opened with `PORT=4424 pnpm design` and the Playwright MCP: an accessibility snapshot and full-page screenshots at 1440 and 390 (evidence folder: `artboard-snapshot.yml`, `artboard-1440.png`, `artboard-390.png`). The agenda rows, the six features, the three steps and the six facts are runtime lists, so the snapshot shows `{{ … }}` placeholders; their text is in the artboard's `text/x-dc` block. The products menu shows open because the canvas runtime is not in the snapshot.

Sections, in order:

1. **Hero.** Left: label "Luzmai Business" (three dots), `h1` "Su agenda, sus clientes y su equipo, en orden." at display size in slate, a lead in slate, the "Probar Luzmai" button with "Prueba de 14 días, sin tarjeta." beside it in small, softer slate. Right, a little wider (1 : 1.2): a navy panel (32 px corners, 48 px padding) holding a white card (16 px corners), `role="img"`, "Ejemplo de la agenda de un día": a header row "Citas de hoy" / "jue, 4 dic", four rows (time in medium weight; service, then "Ana Rojas · con Sofía" in small softer slate; a state pill: Confirmado mint, Pendiente line), and a last row "Libres hoy" with three times in pills outlined in mint.
2. **El problema.** Two columns: label, `h2` "Su negocio ya recibe mensajes. Lo difícil viene después.", a lead paragraph in slate; beside it, bottom-aligned, an ordered list of three lines (01–03 in small slate, the line at about 24 px light), each with a bottom rule.
3. **Qué incluye.** Mist band: label, `h2` "Todo lo que una cita necesita, en un solo lugar.", then six white cards with the one shadow (three per row at 1200 px): a round mist icon well with a rose stroke icon, an `h3`, a paragraph in slate.
4. **Para su herramienta de chat.** Navy band: label in mint (dots rose), `h2` "La conversación se queda en su chat. La agenda, en Luzmai.", a paragraph in mist, an ordered list of three steps (number in rose, title, text in mist) with top rules in paper at 16 %. Beside it (520 : 380), a bordered box (paper at 16 %, 24 px corners): "Tres operaciones" in capitals, three lines each after a mint dot at 50, 75 and 100 %, and a note under a rule.
5. **Planes.** The plans band (identical to Home's): label, `h2`, lead, Basic / Plus / Premium cards, the three conditions.
6. **Sus datos.** Label, `h2` "Lo que hacemos con sus datos, y lo que no.", six facts (three per row at 1200 px), each with a top rule, an `h3` and a paragraph in slate.
7. **Closing.** A mist panel (32 px corners, 72 px padding): `h2` "Pruebe Luzmai Business 14 días." and "Sin tarjeta. No se cobra nada por sí solo." on the left, one "Probar Luzmai" button on the right.

Narrow layout (390): one column throughout, same order; the navy panel follows the hero's text; the problem list follows its paragraph; the cards and the facts stack; the operations box follows the steps; the closing button wraps under its text.

Values the build takes from the tokens instead of the artboard: section spacing from `py-section` and the 4 px scale; type from the scale (`text-display` weight 300 for the `h1`, where the artboard has 400; the 24 px problem lines and 22 px card titles become `text-subtitle`; 19 px paragraphs `text-lead`; 15 px lines `text-body`); `rounded-media` (32 px) for the navy and mist panels, `rounded-card` for the cards and the operations box, `rounded-panel` for the white agenda card; card padding `p-8` (8 px grid) where the artboard has 36 px.

## 3. Related surfaces

- `src/components/Header.astro`: Productos → "Luzmai Business" links to `links.business` (`/business`, `/en/business`) with `aria-current="page"` when `pagePath(Astro.url.pathname)` equals it. `pagePath` strips `.html`, so the built `/business.html` and `/en/business.html` match. Checked in both languages in the build. Not changed. Its "Planes" link goes to the home page's plans (`/#planes`), as on every page.
- `src/components/Footer.astro`: links to `links.business` already; not changed.
- `src/components/pages/Home.astro`: its Business card links here (`/business`, `/en/business`), which now resolve instead of 404. Not changed.
- `src/components/sections/Plans.astro`: rendered here as on Home; not changed.
- `tests/i18n-dictionaries.test.ts`: reads every file in `src/i18n/pages/`, so `business.ts` is checked for key parity, list lengths and no empty string with no test change.
- `scripts/check-built-i18n.mjs` (`pnpm check:built`): checks `/business` and `/en/business` for `lang`, reciprocal `hreflang`, and the language switch.
- Pages in both languages: `/business` and `/en/business` are new; no other page changes.

Documents: `design/README.md` already maps `Main.dc.html` to `/business`. README, `AGENTS.md`, `docs/media.md`: none stale (no media is added).

## 4. Copy and claims

Source of every Spanish string: `design/canvas/Main.dc.html`, word for word (the rows, features, steps and facts from its `text/x-dc` block). The page title is the artboard's own `<title>`, "Luzmai Business". The hero's label reuses `ui.ts` `business`; "Planes" is `src/i18n/sections/plans.ts`, unchanged. The English is a translation; the full table, with the source of each word, is in the pull request body.

Claims (`docs/claims-and-words.md`), sentence by sentence:

- Hero lead: the one description (§1), shortened, not widened; "herramienta de chat que ya usa" is rule 16's own frame (the chat tool is the business's).
- El problema: describes the business's situation; it claims nothing about Luzmai receiving messages (rule 16).
- Qué incluye: "historial de citas" (rule 1, Say); "Recordatorios por correo antes de cada cita" (rule 17, Say); "Las cuentas de su equipo no tienen costo" (rule 9, Say). No result promised.
- Para su herramienta de chat: "Luzmai no recibe los mensajes de sus clientes: eso lo hace la herramienta de chat que usted ya usa" is rule 16 stated positively; no "chatbot", "responde por WhatsApp" or "asistente".
- Planes: the shared section, already checked against rules 5, 6, 9 (prices with IVA total, trial, unlimited bookings).
- Sus datos, fact by fact: "Cada negocio está separado de los demás en la base de datos." (rule 3, Say, word for word); "Las medidas que aplicamos, entre ellas las copias diarias, están en el Contrato de Encargo." (rules 2 and 3, Say); "Los datos se guardan en Brasil. El correo pasa por un proveedor en Estados Unidos." (rule 14); "Luzmai no vende sus datos, no los usa para fines propios ni entrena modelos de inteligencia artificial con ellos." (rule 15, the same sentence); "Contrato de Encargo escrito sobre la Ley 8968 de Costa Rica." (rule 18, Say, word for word); "Procuramos una disponibilidad del 99,5 %. Primera respuesta en un día hábil." (rule 4, Say, word for word). No "seguro", "certificado", "garantizado", "24/7".
- Closing: "Sin tarjeta. No se cobra nada por sí solo." (rule 6, Say).
- The agenda example: services "Corte de cabello", "Manicura", "Tinte" (rule 12: generic services, no condition named).

Glossary words: cita / booking; cliente / customer; agenda / schedule (the product's noun, settled by the earlier lanes; the "Agenda" card names the admin's Scheduling section, "Scheduling"); Catálogo / Catalog; Recordatorios / Reminders; herramienta de chat / chat tool; token; Configuración / Settings; ofertas / offerings; horario semanal, franjas, días cerrados / weekly hours, ranges, closed dates; recurso / resource; Confirmado / Confirmed, Pendiente / Pending; cupos libres / free times; Contrato de Encargo / Data Processing Agreement; IVA. The three operations take the admin's and the API's English names (luzmai-core `messages/en.json` `test.listOfferings`, `test.freeTimes`, `test.createBooking`; Design View §5.3): "List offerings", "Free times", "Create booking". "Probar Luzmai" is "Try Luzmai" (the brief). Spanish addresses the reader as usted throughout ("su negocio", "usted ya usa", "Pruebe").

Gaps: none in the copy. The artboard has no meta description; every page's description is LUZWEB-12's. This change adds none.
