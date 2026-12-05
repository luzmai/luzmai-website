# Design

The approved design of luzmai.com is a Claude Design canvas. It is private; the link lives in the Linear issue LUZWEB-4. This folder holds a snapshot of it, so every page is built against the same reference and a change to the design shows up as a diff.

| Folder or file         | Holds                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `canvas/`              | The artboards (`*.dc.html`) and `canvas.json`, byte for byte as the canvas served them                     |
| `canvas/snapshot.json` | The canvas version the snapshot came from, the date it was taken, and the SHA-256 of every file            |
| `assets/`              | The images the artboards use, with source and credit (`assets/README.md`)                                  |
| `_blob/`               | Symlinks from the canvas's asset ids to the files in `assets/`, so the artboards find their images locally |
| `serve.mjs`            | A local server for opening the artboards (`pnpm design`)                                                   |
| `SYNC.md`              | How the canvas and the code stay in step                                                                   |

## Artboards

| Artboard              | Canvas page       | Canvas title         | What it is                                                        | Built as                |
| --------------------- | ----------------- | -------------------- | ----------------------------------------------------------------- | ----------------------- |
| `Home.dc.html`        | Inicio            | luzmai.com — inicio  | The home page                                                     | `/`                     |
| `Nosotros.dc.html`    | Inicio            | luzmai.com/nosotros  | The story of Luz María and why Luzmai exists                      | `/about`                |
| `Main.dc.html`        | Business          | luzmai.com/business  | Luzmai Business, the product page                                 | `/business`             |
| `Assistant.dc.html`   | Assistant         | luzmai.com/assistant | Luzmai Assistant, the coming-soon page                            | `/assistant`            |
| `Foundations.dc.html` | Sistema de diseño | Fundamentos          | Color, type, space, corners, the one shadow, and the rules        | `src/styles/tokens.css` |
| `Components.dc.html`  | Sistema de diseño | Componentes          | The repeated pieces: buttons, navigation, cards, carousel, footer | The site's components   |
| `Logo.dc.html`        | Sistema de diseño | Logo                 | Versions, sizes, clear space, misuse, the icon options            | `assets/logo-*.svg`     |

The canvas names the about page "Nosotros"; the site's route is English, `/about`. Routes, code, and file names stay English.

The favicon, `public/favicon.svg`, is the one Logo prescribes until a compact icon is approved: the Luzmai app's white "L" on its blue square. Logo's three icon options (A, B, C) are explorations, not approved; when one is, it replaces this file.

## The rule

The design is the reference for **layout, hierarchy, and copy**: what goes where, what a page contains, in what order, and the words it says.

**Values come from the tokens**, never from the artboard markup: colors, type, spacing, radii, and shadows are the theme variables in `src/styles/tokens.css`, which is written from Fundamentos. A page uses `text-ink`, `bg-mist`, `text-title`, `rounded-card`, `shadow-card`, not a hex, a pixel size, or a radius copied from an artboard. Copying an artboard's inline styles into a component is a defect: the look lives in one place.

When Fundamentos and a page artboard disagree, Fundamentos wins. `pnpm test` fails when a color in Fundamentos and in the tokens disagree.

## Open the artboards locally

```bash
pnpm design         # http://127.0.0.1:4400/canvas/Home.dc.html  (PORT=4404 pnpm design for another port)
```

Then open any artboard under `/canvas/`. What you see and what you do not:

- The static markup renders: layout, sections, headings, copy, and the images (served from `/_blob/<id>` through `_blob/`).
- Lists the canvas fills at run time (the palette rows, plan features, the carousel slides) show as `{{ … }}` placeholders. Their data is in the `<script type="text/x-dc">` block at the end of the same file.
- The canvas runtime (`support.js`) is not part of the snapshot, so nothing is interactive.

For the live, interactive canvas, open the link in LUZWEB-4.

## Keeping it current

See `SYNC.md`.
