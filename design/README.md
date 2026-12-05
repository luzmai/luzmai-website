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

| Artboard              | Canvas page       | Canvas title                      | What it is                                                                                                | Built as                |
| --------------------- | ----------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Home.dc.html`        | Inicio            | luzmai.com — inicio               | The home page                                                                                             | `/`                     |
| `Nosotros.dc.html`    | Inicio            | luzmai.com/nosotros               | The story of Luz María and why Luzmai exists                                                              | `/about`                |
| `Main.dc.html`        | Business          | luzmai.com/business               | Luzmai Business, the product page                                                                         | `/business`             |
| `Assistant.dc.html`   | Assistant         | luzmai.com/assistant              | Luzmai Assistant, the coming-soon page                                                                    | `/assistant`            |
| `NotFound.dc.html`    | Inicio            | luzmai.com — página no encontrada | The page for an address that does not exist, drawn from the built one                                     | `/404`, `/en/404`       |
| `Foundations.dc.html` | Sistema de diseño | Fundamentos                       | Color, type, space, corners, the one shadow, and the rules                                                | `src/styles/tokens.css` |
| `Components.dc.html`  | Sistema de diseño | Componentes                       | The repeated pieces: buttons, navigation, cards, carousel, footer                                         | The site's components   |
| `Logo.dc.html`        | Sistema de diseño | Logo                              | Versions, sizes, clear space, misuse, the approved icon                                                   | `assets/logo-*.svg`     |
| `Built.dc.html`       | Sistema de diseño | Construido y diseño               | The 16 rules the site follows where an artboard draws something else; where they disagree, this list wins | The site's components   |

The canvas names the about page "Nosotros"; the site's route is English, `/about`. Routes, code, and file names stay English.

The favicon is the logo's "ai" with its three dots (50 %, 75 % and 100 %) in rose, drawn from the canonical logo paths. It was approved on 2026-12-05, and the Logo artboard marks it approved. `public/favicon.svg` is the source. `pnpm icons` (`scripts/icons.mjs`, with sharp) builds `public/favicon.ico` (32×32, transparent), and `public/apple-touch-icon.png` (180×180) and the web app manifest's `public/icon-192.png` and `public/icon-512.png`, on paper, from it; and `public/logo.png` (600 px wide, transparent), the JSON-LD's logo, from `assets/logo-rose.svg`. Commit the outputs after a change to either SVG.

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
