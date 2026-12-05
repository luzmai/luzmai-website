# Recon brief

LUZWEB-10, "About page (/about): the story of Luz María". Workflow line: `RECOMMENDED WORKFLOW: with spec`.

## 1. Reuse

Extend, do not duplicate:

| Path                                                                                   | Use                                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/pages/Home.astro`, `src/pages/index.astro`, `src/pages/en/index.astro` | The pattern: one page component that reads its language from the URL, two thin route files                                                                                                                                                                                                                       |
| `src/i18n/pages/home.ts`                                                               | The pattern of the copy file: `es`, `en: typeof es`, no `as const`, default export keyed by language                                                                                                                                                                                                             |
| `src/layouts/BaseLayout.astro`                                                         | The frame: language, skip link, header, `<main>`, footer, `hreflang` alternates. Takes `title`                                                                                                                                                                                                                   |
| `src/components/Eyebrow.astro`                                                         | The hero's label ("Nosotros") with the three dots                                                                                                                                                                                                                                                                |
| `src/components/Button.astro`                                                          | "Probar Luzmai", primary, light surface                                                                                                                                                                                                                                                                          |
| `src/components/media/Video.astro`                                                     | The closing video, its poster, its pause control (`pauseLabel`, `playLabel`), reduced motion. Used as it is                                                                                                                                                                                                      |
| `src/assets/media/about-closing.{webm,mp4}`, `about-closing-poster.{avif,jpg}`         | The closing video and poster (LUZWEB-5, merged), 960 × 660, 16:11                                                                                                                                                                                                                                                |
| `src/assets/media/luz-maria.jpg`                                                       | Luz María's photo, 800 × 1204, about only (`docs/media.md`)                                                                                                                                                                                                                                                      |
| `src/i18n/ui.ts` `localizedLinks`                                                      | Add `signUp: "https://app.luzmai.com/sign-up"` right after `signIn`; nothing else in the file changes                                                                                                                                                                                                            |
| `src/styles/tokens.css`                                                                | Every value: `text-display-xl` (only the opening of /about), `text-display` (the quote of /about), `text-title`, `text-statement` (the story text of /about), `text-lead`, `text-body`, `text-small`, `text-label`; `rounded-media`; `bg-mist`, `bg-navy`; `px-gutter`, `py-section`, `max-w-page`, `max-w-text` |

Not reused, on purpose: `SectionHeader` (the story band's title has no label and the hero's h1 uses `text-display-xl`, not `text-title`), `StoryBlock` (the Home's two-panel block; the about page's photo and paragraph are a different layout).

Parts in flight:

- Open pull requests: `gh pr list --state open` returned none on 2026-12-05.
- In Progress issues: LUZWEB-7 (Home) and LUZWEB-13 (Deploy). LUZWEB-7 also adds the `signUp` link, the identical line in the same place (orchestrator's instruction, so git merges it cleanly). LUZWEB-7 may change `Video.astro`; this change does not touch it. LUZWEB-13 owns `public/_headers` and `wrangler.jsonc`; untouched.
- New parts this change adds: none shared. The chapter list and the quote are page markup in `src/components/pages/About.astro`. No new component under `src/components/about/` is needed: each piece is used once (`code-quality.md`, no helpers for one-time use).

## 2. Design reference

Artboard: `design/canvas/Nosotros.dc.html` ("luzmai.com/nosotros"), opened with `pnpm design` on port 4422 and the Playwright MCP: an accessibility snapshot, and full-page screenshots at 1440 and 390 (the evidence folder: `artboard-1440.png`, `artboard-390.png`, `artboard-snapshot.yml`). The four chapters are a runtime list, so the snapshot shows `{{ c.n }}` placeholders; their text is in the artboard's `text/x-dc` block.

Sections, in order:

1. **Hero.** Eyebrow "Nosotros" (three dots), h1 "Todo buen producto nace de una buena historia." at the largest display size, lead in slate.
2. **Founder.** Two columns from about 1024 px, bottom-aligned: the photo of Luz María (4:5, at most 640 px tall, 32 px corners, cropped at 50 % 30 %) on the left; on the right, a statement-size paragraph, a lead paragraph in slate, and the signature "Mario, fundador de Luzmai" in medium weight. On a phone: the photo, then the text.
3. **Story band.** Mist background, a 760 px column: h2 "La historia de Luz María", then four chapters, each a number (01–04, slate) beside a capitals title (ink), then the chapter's text.
4. **Quote.** Navy band: the three dots large (rose at 50, 75 and 100 %), the quote at display size in paper, then a paragraph in mist.
5. **Closing.** A 480 × 330 video box (16:11, 32 px corners) with its pause control bottom-right (44 px, navy at 72 %), and beside it h2 "Por eso hacemos Luzmai.", a lead paragraph in slate, and the "Probar Luzmai" button. Side by side on a wide screen, centered as a pair; on a phone the video first, then the text.

Narrow layout (390): one column throughout, same order, the gutter at 32 px.

Values the build takes from the tokens instead of the artboard: section spacing 96 px (`py-section`, Fundamentos: "Entre secciones, 96 px") where the artboard has 112 and 128; type sizes from the scale (the artboard's 19 and 22 px paragraphs are `text-lead`, 20 px; its 15 px signature is `text-body` medium).

## 3. Related surfaces

- `src/components/Header.astro`: "Nosotros" links to `links.about`, with `aria-current="page"` when the page's path equals it. Both `/about` and `/en/about` are checked in the build.
- `src/components/Footer.astro`: links to `/about` already; unchanged.
- `src/i18n/ui.ts`: one added line (`signUp`); the Home lane adds the same line.
- `tests/i18n-dictionaries.test.ts`: reads every file in `src/i18n/pages/`, so `about.ts` is checked for key parity and no empty string with no test change.
- `scripts/check-built-i18n.mjs` (`pnpm check:built`): checks `/about` and `/en/about` for `lang`, reciprocal `hreflang`, and the language switch.
- Pages in both languages: `/about` and `/en/about` are new; no existing page changes.

Documents: `docs/media.md` already describes the about video, its labels ("Pausar el video" / "Reanudar el video") and Luz María's photo, about only, 50 % 30 %: still true, none stale. `design/README.md` already maps `Nosotros.dc.html` to `/about`. README and `AGENTS.md`: none.

## 4. Copy and claims

Source of every Spanish string: `design/canvas/Nosotros.dc.html`, word for word. Pause and play labels: the issue's comment of 2026-12-05 and `docs/media.md`. The English is a translation; the PR body carries the full table for review.

| Key                                             | Español (source)                                                                     | English                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| title                                           | "Nosotros — Luzmai" (the artboard's `<title>`, "Luzmai — nosotros", page name first) | "About us — Luzmai"                                                 |
| eyebrow                                         | Nosotros                                                                             | About us (`ui.ts` `about`)                                          |
| heading                                         | Todo buen producto nace de una buena historia.                                       | Every good product is born from a good story.                       |
| lead                                            | Esta es la nuestra. Esperamos que la de su negocio también lo sea.                   | This is ours. We hope your business's story is a good one too.      |
| founder.statement, .body, .signature, .photoAlt | The artboard's three paragraphs and the photo's `alt`                                | Translated                                                          |
| story.heading, chapters (4 × title, text)       | The artboard's band and its `chapters` data                                          | Translated                                                          |
| quote.text, quote.body                          | The navy band                                                                        | Translated                                                          |
| closing.heading, closing.body, closing.cta      | "Por eso hacemos Luzmai.", its paragraph, "Probar Luzmai"                            | "That is why we make Luzmai.", translated, "Try Luzmai" (the brief) |
| closing.pauseVideo, closing.playVideo           | Pausar el video / Reanudar el video                                                  | Pause the video / Resume the video                                  |

Claims (`docs/claims-and-words.md`): the page describes no feature, price, security, data, availability or support. The closing paragraph ("Para que el trabajo de cada día le deje tiempo para lo que importa…") states a purpose, not a result, so rule 17 (no promised result) is not broken; it is not widened in English. No §4 item (testimonials, logos, user counts) appears.

Glossary words: Luzmai (the brand, never translated). The button follows the brief's English for "Probar Luzmai": "Try Luzmai". Usted: the lead ("su negocio") and the closing ("le deje tiempo", "lo acompañan") address the reader as usted. Luz María is named by her first name only.

Gaps: the artboard has no meta description; the SEO component and every page's description are LUZWEB-12's. This change adds none.
