# Launch check

Every page, in both languages, checked once before luzmai.com points at this site and once after (LUZWEB-15). The budget is the one in `.rulesync/rules/performance-media.md`: 90 or above in all four Lighthouse categories, mobile and desktop.

| Half               | Where                                                                                                                          | Status                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Before the cutover | `https://luzmai-website.luzmai.workers.dev` (production, `main` at `990ba7b`), and the same build under `wrangler dev` for SEO | Done, 2026-12-05 (this page); the "Funciona con" row was removed on 2026-12-14 (below) |
| After the cutover  | `https://luzmai.com`                                                                                                           | Redirects and headers done, 2026-12-14; Lighthouse and the rest open (below)           |

## Before the cutover

### Lighthouse

Lighthouse 13.7.0 (`pnpm dlx lighthouse`) on Playwright's Chromium 159 (`CHROME_PATH`), headless, one run per page and form factor: the default mobile emulation, and `--preset=desktop`.

- **Performance, Accessibility, Best Practices** ran on the production URL.
- **SEO** ran on the same build (`WORKERS_CI_BRANCH=main pnpm build`) served by `wrangler dev` on `localhost`. The production URL sends `X-Robots-Tag: noindex` on purpose (`public/_headers`, the `*.workers.dev` rule), which fails `is-crawlable`. `wrangler dev` applies `_headers`, but its host is `localhost`, so that rule does not match: `curl -sI` shows every other header and no `X-Robots-Tag`. No workaround was needed.
- `/home` is an alias (its canonical is `/`, it is out of the sitemap) and the 404 pages are `noindex`: they have no SEO score, by design.
- The 404 pages answer 404, so Lighthouse ran them with `--ignore-status-code`.

| Page             | Mobile Perf. | A11y | Best Pr. | SEO | LCP   | Desktop Perf. | A11y | Best Pr. | SEO | LCP   |
| ---------------- | ------------ | ---- | -------- | --- | ----- | ------------- | ---- | -------- | --- | ----- |
| `/`              | 100          | 100  | 100      | 100 | 1.3 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/en`            | 100          | 100  | 100      | 100 | 1.3 s | 100           | 100  | 100      | 100 | 0.4 s |
| `/business`      | 100          | 100  | 100      | 100 | 0.9 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/en/business`   | 100          | 100  | 100      | 100 | 0.9 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/assistant`     | 100          | 100  | 100      | 100 | 1.0 s | 100           | 100  | 100      | 100 | 0.2 s |
| `/en/assistant`  | 100          | 100  | 100      | 100 | 0.9 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/about`         | 100          | 100  | 100      | 100 | 1.2 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/en/about`      | 100          | 100  | 100      | 100 | 1.2 s | 100           | 100  | 100      | 100 | 0.3 s |
| `/home`          | 100          | 100  | 100      | –   | 1.8 s | 100           | 100  | 100      | –   | 0.4 s |
| `/nope` (404)    | 100          | 100  | 96       | –   | 0.9 s | 100           | 100  | 96       | –   | 0.3 s |
| `/en/nope` (404) | 100          | 100  | 96       | –   | 0.9 s | 100           | 100  | 96       | –   | 0.3 s |

Cumulative Layout Shift is 0 and Total Blocking Time 0 ms on every run.

**Below 100: the 404 pages' Best Practices, 96.** Its one failing audit is `errors-in-console`, and the one console entry is Chrome's own line for the page's status: "Failed to load resource: the server responded with a status of 404". A 404 page must answer 404 (`.rulesync/rules/seo.md`), so this stays. It is above the budget.

### Accessibility, automated

axe-core 4.14.1 (WCAG 2.0, 2.1 and 2.2 A and AA, and best practice) on the same build: **0 violations** on all eleven pages above, at 1440, 390 and 320 px. No page scrolls sideways at 320 px.

### Links

The CI job `links` builds production and runs lychee 0.24.2 over `dist/`: every link, fragment and asset in the built pages, the CSS, `robots.txt` and the sitemaps, and every external link. `lychee.toml` holds the settings and the exclusions:

| Excluded                               | Why                                                                  | Ends                                                                      |
| -------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `https://app.luzmai.com/*`             | Luzmai Business is not in production yet                             | LUZ-246 (luzmai-core): remove the line                                    |
| `/terms`, `/privacy`, `/subprocessors` | Zone redirect rules serve them at the cutover; the build has no file | LUZWEB-13: replace the line with a remap of the three paths to luzmai.com |

`https://luzmai.com/...` (canonicals, `hreflang`, `robots.txt`, the sitemaps) is remapped to the build, so each of those URLs must name a page that exists. On the build checked here: 568 links, 0 errors.

Both exclusions ended at the cutover, on 2026-12-14 ([After the cutover](#after-the-cutover)).

### Keyboard

Every page in both languages (and both 404s), at 1440 and 390, with Playwright's Chromium and the keyboard only: the tab order of each page at each width, then 154 scripted checks of the items below. All pass.

| Item                 | Result | What was checked                                                                                                                                                                                                                                   |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tab order            | Pass   | Skip link, logo, header (or the menu button at 390), the page top to bottom, footer. Same order in both languages. No trap: Tab returns to the start.                                                                                              |
| Visible focus        | Pass   | Every stop is `:focus-visible` with a 2 px ring (navy, paper on dark), in view, and never under the header (it is not sticky). The product cards draw the ring on the whole card (block link).                                                     |
| Skip link            | Pass   | First stop on every page, shows at 44 px tall, Enter moves focus to `main`, and the next Tab is inside it.                                                                                                                                         |
| Productos disclosure | Pass   | Enter and Space open and close it (`aria-expanded`); Tab enters the two links; Escape closes it from a link and returns focus to the button; tabbing past the last link closes it.                                                                 |
| Phone menu (390)     | Pass   | The 44 × 44 menu button opens the list; order Productos, Planes, Nosotros, Iniciar sesión, the language switch; Productos opens inside it; the first Escape closes Productos (focus on it), the second closes the menu (focus on the menu button). |
| Carousel             | Pass   | Rotates every 6 s and never moves focus; keyboard focus on a dot pauses it for good (the button turns to "Reanudar los videos"); Enter on a dot shows that video and keeps focus on the dot; the pause control resumes and pauses.                 |
| About video pause    | Pass   | The 44 × 44 button pauses and resumes the closing video with Enter and Space, and its name follows ("Pausar el video" / "Reanudar el video").                                                                                                      |
| Language switch      | Pass   | In the header (and the phone menu) and the footer, with `lang` and `hreflang`; Enter opens the same page in the other language, whose `<html lang>` matches. The 404 pages have none, by design.                                                   |

The Productos disclosure was checked again on 2026-12-15, in Chromium and WebKit, once a mouse could open it too (it opens under a mouse where the device hovers, and closes 150 ms after the pointer leaves): the same keyboard results, `aria-expanded` true whenever it is open, and a pointer that leaves does not close it while the keyboard's focus is inside.

### Screen reader, automated stand-in

**This is not a screen-reader test.** No VoiceOver or NVDA run was possible here. What was checked instead is the accessibility tree that a screen reader reads: Playwright's `ariaSnapshot` and Chrome's `Accessibility.getFullAXTree`, on `/` and `/en` (header, carousel), at 390 (phone menu), on `/business` and `/assistant` (the two `role="img"` examples) and on `/about` (the video).

- **Header.** `banner` > `navigation "Principal"` / `"Main"` > the logo link "Luzmai, inicio" / "Luzmai, home" and a list. "Productos" is a `button`, collapsed; open, it is `[expanded]` and its list follows it with two links, each named by all its words ("Luzmai Business Agenda en línea y reserva de citas"). The switch is a link "English" / "Español".
- **Phone menu.** Closed, the navigation holds only the logo and `button "Menú principal"`; the list is out of the tree. Open, the button is `[expanded]` and the same list follows; Productos expands inside it.
- **Carousel.** `region "Videos de presentación"`, role description "carrusel" ("Introduction videos", "carousel"), with four buttons: "Ver video 1 de 3" to "3 de 3" and the pause control, whose name is "Pausar los videos" while it plays and "Reanudar los videos" once paused. The videos are hidden from the tree (`aria-hidden`), and there is no live region: the slides are silent pictures with no text, so there is nothing to announce when they change. The current dot carries `aria-current="true"` in the DOM; Chrome's tree does not list it as a property, so the manual script below checks whether VoiceOver says it.
- **`role="img"` examples.** `img "Ejemplo de la agenda de un día"` (`/business`) and `img "Ejemplo: a las 9:04 de la noche una clienta pide una cita por mensaje, el asistente se la agenda y la cita queda confirmada"` (`/assistant`), each one node: the rows and the bubbles are not read one by one. English: "Example of one day's schedule", "Example: at 9:04 at night…". The home page's products picture is one `img` too, named by what it shows.
- **About video.** One `button "Pausar el video"` / "Pause the video"; the video itself is hidden.

### VoiceOver, by hand

A script for a Mac, Safari, VoiceOver on (Command-F5). VO is Control-Option. Run it on `/`, `/business`, `/assistant`, `/about`, `/nope`, then again on `/en`. Note what VoiceOver says where it differs from the expected words.

1. Open the page. VoiceOver reads the title ("Luzmai — Que su negocio le devuelva tiempo") in a Spanish voice; on `/en`, an English one.
2. Tab once. Expected: "Saltar al contenido, enlace", and the link shows on screen. Press Return: focus moves to the main content.
3. VO-U, Landmarks: banner, navigation "Principal", main, content information. VO-U, Headings: one heading level 1, then level 2 headings in page order, no level skipped.
4. Tab to "Productos". Expected: "Productos, contraído, botón". Space: "expandido". Tab: "Luzmai Business, Agenda en línea y reserva de citas, enlace". Escape: back on "Productos, contraído".
5. `/` only. VO-Right to the videos. Expected: "Videos de presentación, carrusel". Tab to the first dot: "Ver video 1 de 3, botón". Does VoiceOver say "actual" (current) on the current dot? Note yes or no. The next Tab reaches "Reanudar los videos, botón" (focus on a dot paused the carousel); Space: "Pausar los videos".
6. `/` only. VO-Right to the products picture. Expected: "Ejemplo: a las 9:04 de la noche una clienta pide una cita por mensaje…, imagen", with no bubble read on its own. Tab on: "Conocer más sobre Luzmai Business, enlace", then "Conocer más sobre Luzmai Assistant, enlace".
7. `/` only. VO-Right through the Plans band. Note how VoiceOver reads "US$29 + IVA al mes" and "US$32,77 con IVA" (it may say "U S dólares" or "dólares estadounidenses"). In "Calcule su plan", type 14 in "¿Cuántas personas atienden en su negocio?". Expected, once: "Plus: US$77,97 al mes, con IVA".
8. Tab to the language switch. Expected: "English, enlace", read in an English voice. Return opens `/en`.
9. `/business`: VO-Right to the agenda picture. Expected: "Ejemplo de la agenda de un día, imagen", with no row read on its own.
10. `/assistant`: VO-Right to the picture. Expected: "Ejemplo: a las 9:04 de la noche una clienta pide una cita por mensaje, el asistente se la agenda y la cita queda confirmada, imagen".
11. `/about`: Tab to "Pausar el video, botón". Space: the video stops, and the button says "Reanudar el video".
12. `/nope`: the title is "Página no encontrada — Luzmai", the level 1 heading "Página no encontrada", then "Ir a Inicio, enlace". No language switch.
13. On an iPhone with VoiceOver (or Safari's Responsive Design Mode at 390): "Menú principal, contraído, botón"; double-tap opens it; the list reads Productos, Planes, Nosotros, Iniciar sesión, English.

### Claims re-read

Every string in `src/i18n/**` (header, footer, the four pages, the plans band, the 404), Spanish and English, against `docs/claims-and-words.md` (copied from luzmai-core at `ffeab48`). No rule fails.

| Rule                                  | Result | Quotes                                                                                                                                                                                                                                                           |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| §1 The one description                | Pass   | Shortened, never widened: "Agenda en línea y reserva de citas para negocios que atienden con cita" (Business hero and meta); header "Agenda en línea y reserva de citas".                                                                                        |
| 1 An agenda, not a record             | Pass   | "agenda", "reserva de citas", "Cada cliente con su historial de citas" / "Each customer with their booking history". No "expediente", "ficha", "historia clínica", "check-in".                                                                                   |
| 2 No certification                    | Pass   | "Las medidas que aplicamos, entre ellas las copias diarias, están en el Contrato de Encargo." No "certificado", "cumple", "compliant".                                                                                                                           |
| 3 Security as measures                | Pass   | "Cada negocio está separado de los demás en la base de datos." "Copias de seguridad diarias". No "seguro", "cifrado de extremo a extremo".                                                                                                                       |
| 4 Availability as a target            | Pass   | "Procuramos una disponibilidad del 99,5 %. Primera respuesta en un día hábil." / "We aim for 99.5% availability. First reply within one business day."                                                                                                           |
| 5 A price shows its total             | Pass   | "US$29 + IVA al mes", "US$32,77 con IVA"; "Cada persona más: US$5 + IVA al mes (US$5,65 con IVA)"; JSON-LD offers carry the total with `valueAddedTaxIncluded`. No "desde", no yearly price.                                                                     |
| 6 Trial and charge                    | Pass   | "Prueba de 14 días, sin tarjeta." "Luzmai no le cobra automáticamente." / "Nothing is charged automatically." No "gratis", no "renovación automática".                                                                                                           |
| 7 No refund rule                      | Pass   | Only "Cancele cuando quiera." / "Cancel any time." No refund word in either language.                                                                                                                                                                            |
| 8 Data and a missed payment           | Pass   | Not mentioned.                                                                                                                                                                                                                                                   |
| 9 What is unlimited                   | Pass   | "Sin límite mensual de citas. Las cuentas de su equipo no tienen costo." No "ilimitado".                                                                                                                                                                         |
| 10 Booking mail carries no promotion  | Pass   | Not mentioned.                                                                                                                                                                                                                                                   |
| 11 Notes are administrative           | Pass   | Not mentioned.                                                                                                                                                                                                                                                   |
| 12 No health data, no condition       | Pass   | Example services: "Corte de cabello", "Manicura", "Tinte" / "Haircut", "Manicure", "Hair color".                                                                                                                                                                 |
| 13 Legal roles                        | Pass   | "Contrato de Encargo" / "Data Processing Agreement". No "intermediario", no "dueño de los datos".                                                                                                                                                                |
| 14 The countries                      | Pass   | "Los datos se guardan en Brasil. El correo pasa por un proveedor en Estados Unidos."                                                                                                                                                                             |
| 15 What Luzmai does not do            | Pass   | "Luzmai no vende sus datos, no los usa para fines propios ni entrena modelos de inteligencia artificial con ellos." Nothing wider.                                                                                                                               |
| 16 Not the chat, assistant or cashier | Pass   | Business: "Luzmai no recibe los mensajes de sus clientes: eso lo hace la herramienta de chat que usted ya usa." "Asistente con inteligencia artificial", WhatsApp and "Enlaces de pago" appear only for Luzmai Assistant, as `.rulesync/rules/claims.md` allows. |
| 17 No promised result                 | Pass   | "Recordatorios por correo antes de cada cita." No "elimine las inasistencias", "llene su agenda", "garantizado". "Que su negocio le devuelva tiempo" is the brand's purpose, not a result.                                                                       |
| 18 Costa Rican law, no superlative    | Pass   | "Contrato de Encargo escrito sobre la Ley 8968 de Costa Rica." No "el único", "el primero". "Sus queques eran los mejores" is the family story, not a product claim.                                                                                             |
| §4 Where the research is silent       | Pass   | No testimonial, customer logo, user count, or cookie text. "Próximamente" marks Luzmai Assistant only, whose page copy the Product Owner approved.                                                                                                               |

**Resolved: the tense of the English home's Luzmai Assistant card.** The re-read found the card in the present tense ("An AI assistant that knows your business…", "Attends to them on WhatsApp…"), while `/en/assistant` says what the product will do. The rule, set when the Assistant page was reviewed, is that a product in development is described by what it will do. The English card now says "An AI assistant that will know your business." Its three lines begin with "Will attend", "Will answer" and "will create", the verbs `/en/assistant` uses. The Spanish stays exactly as the artboard has it. The other English strings about Luzmai Assistant say nothing in the present: the header's "AI assistant", the page's meta description ("will"), and the Premium plan ("Coming soon", "Price to be announced").

### Media

The About closing video has no 480 px poster variant. Decided on 2026-12-05: leave it. The poster is 14 KB, and no Lighthouse score is affected.

### Screenshots against the artboards

Every page in both languages at 1440 and 390 beside its artboard (`pnpm design`; Home, Main, Assistant, Nosotros, NotFound). The images are in the pull request that added this page. What the artboards show only because the canvas runtime is not in the snapshot is not a difference: the Productos menu drawn open, `{{ … }}` placeholders, a missing hero poster, both carousel icons at once, and the 404's design note ("En inglés: …").

Each visible difference, marked: **(a)** the canvas should follow the build, **(b)** the build should follow the canvas, **(c)** accepted as is.

**(a) The canvas should follow the build**

Done in canvas version `1796501192-d218`, synced to `design/canvas/` (2026-12-05). The artboards now draw buttons 48 px tall with 24 px padding and a 16 px label, pills at 13 px, and the h1 at weight 300 with -0.025em tracking. A new artboard, `Built.dc.html` ("Construido y diseño"), lists, in 13 rules, the rest of the table below: what the site follows where an artboard still draws something else; where they disagree, that list wins. The screenshots in the pull request were taken against the earlier version.

Since canvas version `1796512551-692a` the artboards draw the built site at 1440 px, and `Built.dc.html` keeps only the 11 rules a static artboard cannot show: motion, the phone, touch, and the keyboard.

The two header rows of 2026-12-15 are drawn since canvas version `1797340353-5654`: every artboard's header has the 14 px labels and the 24 px after the switch, and Componentes states the hover rule in its header note.

The review of 2026-12-21 is drawn since canvas version `1797901553-a7d2`: a smaller type scale (section title 40 px, statement 28, subtitle 24, lead 18 at weight 400, no larger display for About), the product cards with a picture of the product, and About on the page's columns. The founder saw the plan cards in rose and in mint and kept mint.

The product cards of 2026-12-22, drawn since canvas version `1797947618-56df`, replace those of the day before, whose week and chat panels competed with the text. The founder compared three drawings and chose the one with no panel: the statement leads at 28 px, the bookings and the messages sit straight on the card's color, and a white arrow takes the top corner of both cards.

The products of Home of 2026-12-30 replace those cards. The founder compared three drawings, chose the evening scene, and asked for less under it: two rows, a sentence each, and "Conocer más". In the plans band the calculator takes the place of Premium, which is not built (`docs/claims-and-words.md`, rule 5), and "Lo que viene después" leaves the Assistant page. His sentence for Luzmai Assistant was "a todos o a quien usted elija"; "a todos" waits until the service offers it.

| Where                     | Artboard                                                          | Build                                                          | Reason                                                                                                            |
| ------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Every page                | Buttons 52 px tall, 17 px label                                   | 48 px, 16 px (`Button`)                                        | Shared `Button` from Componentes (#7, #10–#13)                                                                    |
| Every page                | Pills 11 or 12 px                                                 | 13 px (`Pill`)                                                 | Shared `Pill` (#7, #12, #13)                                                                                      |
| Every page                | Space between sections 112–160 px                                 | 96 px (`py-section`); Business and Home keep 128/160 from `lg` | Fundamentos, "Entre secciones, 96 px" (#10–#13)                                                                   |
| Every page at 390         | 40 px page margin                                                 | 32 px (`px-gutter`)                                            | Fundamentos, "Contenedor de 1200 px. Centrado, con 32 px a cada lado"                                             |
| Every page                | 15, 17, 18, 19, 22 px text                                        | 16 (`body`), 18 (`lead`)                                       | Type from the scale (#7, #10–#13)                                                                                 |
| Home, Business, Assistant | h1 weight 400                                                     | 300 (`display`)                                                | Type from the scale (#11–#13)                                                                                     |
| Business                  | Problem lines 24 px, weight 300                                   | 24 px, 400 (`subtitle`)                                        | Type from the scale (#13)                                                                                         |
| Business                  | "Libres hoy" and the free times 13 px                             | 14 px (`small`)                                                | Type from the scale: 13 px is the label size, uppercase                                                           |
| Home, Business            | Plan price 56 px at every width                                   | `title` clamp: 40 px at 1440, 30 px at 390                     | Fundamentos clamps (#7)                                                                                           |
| Every page at 390         | Header links wrap onto a second row                               | One menu button                                                | Accepted in review (#7)                                                                                           |
| Every page from 1024      | Header buttons with a 16 px label; the switch 12 px from them     | 14 px label, same 40 px box (`Button` `sm`); the switch 24 px  | Product Owner's review, 2026-12-15: a filled box beside 16 px links needs a smaller label                         |
| Every page from 1024      | "Productos" opens on a click                                      | A mouse over it opens it too; leaving closes it after 150 ms   | Product Owner's review, 2026-12-15; the disclosure pattern. Click, keyboard and touch as before                   |
| Every page                | Footer links in tight rows; two columns at 390                    | 44 px rows; one column at 390                                  | 44 px targets (#7)                                                                                                |
| Home, Business, Assistant | Card and panel padding 36/44/22 px; chat 20 px; bubbles 10 px gap | 32/40/24 px; 24 px; 8 px                                       | 8 px grid (#7, #12, #13)                                                                                          |
| Home at 390               | Story photo 600 px tall, text column 166 px wide                  | Photo 4:3 above the text, 32 px padding                        | Shared `StoryBlock`'s phone layout; the artboard's desktop `min-height` and 72 px padding carry over to the phone |
| Business, Home at 390     | Closing panel and story text padded so a title takes 4–5 lines    | 32 px padding, 2–4 lines                                       | 8 px grid, the same phone padding as every card                                                                   |
| Home                      | Carousel dots 32 px, controls inset 20 px                         | Dots 44 px, inset 16 px                                        | 44 px targets (#11)                                                                                               |
| Home                      | Carousel always on                                                | Dots and a pause control; keyboard focus pauses it             | WCAG 2.2.2 and the carousel pattern (#11)                                                                         |
| Assistant                 | Typing dots loop forever                                          | Three bounces, then rest                                       | WCAG 2.2.2 (#12)                                                                                                  |
| Home, Business (English)  | 24-hour times                                                     | "9:00 AM", "3:00 PM"                                           | English times as Intl `en-US` writes them, the admin's format (#9)                                                |

The mint label on the navy bands (Business, Assistant, About) matches the artboards: no difference.

**(b) The build should follow the canvas**

None found. Text was compared word for word (the artboards' `text/x-dc` lists included): the Spanish of every page is the artboard's. Size, weight, colour and case of every text that appears in both were compared by script at 1440 and 390; each difference is in (a) or (c).

**(c) Accepted as is**

| Where            | Difference                                                                                 | Why                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| About at 1440    | The h1 breaks after "nace de", the artboard after "nace"                                   | `max-w-5xl` (1024 px) stands for the artboard's 980 px: widths no token names use Tailwind's container scale (#10). Same two lines. |
| Business at 1440 | The hero panel is taller and sits higher                                                   | It holds the four agenda rows the artboard's runtime would draw                                                                     |
| 404              | Less space under the button                                                                | The NotFound artboard was drawn from the built page and adds the design note under it                                               |
| English pages    | Lines wrap in other places; on `/en/business` at 390 the trial line sits beside the button | English is longer or shorter; the layout is the same                                                                                |

Not visible, for the record: "Probar Luzmai" links to `https://app.luzmai.com/sign-up`, and a plan's own button to `/sign-up?plan=basic` or `/sign-up?plan=plus` since 2026-12-14 (the artboards: the app's root), the Business header's "Planes" goes to `/#planes` like every page, and the chapter titles, "Tres operaciones" and "Cómo se comporta" use headings and lists where the artboards use `p` and `div` (#10, #12, #13).

### The hero's "Funciona con" row

**Closed, 2026-12-14: the row was removed.** Each tool in the home hero's "Funciona con" / "Works with" row (ManyChat, n8n, Make) was to be verified, before the cutover, with a working recipe against the production API: list services, free times, create booking (added 2026-12-07; `docs/claims-and-words.md`, rule 19). A tool that fails is removed from the row, in Spanish and English. By the cutover no recipe had been verified against the production API, so all three were removed, and the row with them, in both languages.

| Tool     | Recipe | Result                                    |
| -------- | ------ | ----------------------------------------- |
| ManyChat | None   | Not verified by the cutover; name removed |
| n8n      | None   | Not verified by the cutover; name removed |
| Make     | None   | Not verified by the cutover; name removed |

The row returns tool by tool: a name goes back in the hero, in both languages, when LUZWEB-26 verifies its recipe against the production API. `tests/built/home-hero-plans.test.ts` keeps the hero free of the three names until then.

## After the cutover

luzmai.com has served this site since 2026-12-14 (`docs/deploy.md`, Cutover). The second half of LUZWEB-15, on `https://luzmai.com`:

| Check                                                                                                 | Status                                                                                                                      |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| The redirects of `/terms`, `/privacy`, `/subprocessors`, `www` and `luzmai.ai`                        | Done, 2026-12-14 (below)                                                                                                    |
| The headers in `docs/deploy.md`                                                                       | Done, 2026-12-14 (below)                                                                                                    |
| The link check with the legal paths checked on luzmai.com                                             | Done, 2026-12-14: the CI job `links` (below)                                                                                |
| No injected analytics script on any page (browser User-Agent)                                         | Done, 2026-12-14, after the zone's RUM setting was turned off (`docs/deploy.md`, Web Analytics at the cutover, step 1)      |
| Lighthouse in all four categories on every page, mobile and desktop, and the rest of the checks above | Open                                                                                                                        |
| The hero videos in Safari                                                                             | Fixed in PR 44; loading confirmed in WebKit. Autoplay on a real iPhone still to be seen (`docs/deploy.md`, To test, item 1) |

### Redirects and headers

Checked with `curl` on 2026-12-14, after the cutover:

- `https://luzmai.com/` answers 200, with each security header in `docs/deploy.md` once and no `X-Robots-Tag`. `http://luzmai.com/` answers 301 to https.
- `www.luzmai.com` answers 301 to the apex, with the query string.
- `/terms`, `/privacy` and `/subprocessors` answer 301 to the same path on `https://app.luzmai.com`, where the three pages answer 200.
- `luzmai.ai`, `www.luzmai.ai` and `http://luzmai.ai` answer 301 to `https://luzmai.com/assistant`.
- `/nope` and `/en/nope` answer 404. `robots.txt`, the sitemap index and `/og/home-es.png` answer 200.

### Links

`lychee.toml` no longer excludes anything of ours. `https://app.luzmai.com/...` is checked like any external link. The three legal links are remapped to `https://luzmai.com`, where the redirect answers, and followed to the page on the app. On the production build of 2026-12-14: 691 links, 0 errors; the 12 it skips are `mailto:` links, which lychee does not check unless asked.
