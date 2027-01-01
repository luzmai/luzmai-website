# Credits

The stock videos and photos on luzmai.com, with their authors. A credits page or a footer section can render this file; until one does, it is the record.

All of them are from Pexels, under the [Pexels License](https://www.pexels.com/license/): free to use, attribution not required. We credit the authors anyway.

| File in `src/assets/media/`   | Used on                                                | Pexels item                                                                                      | Author                                                             |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `hero-01-work.*`              | Home, hero, slide 1                                    | [Video 7393133](https://www.pexels.com/video/7393133/)                                           | [Ivan S](https://www.pexels.com/@ivan-s/)                          |
| `hero-02-pause.*`             | Home, hero, slide 2; its poster also on Business, hero | [Video 4115528](https://www.pexels.com/video/4115528/)                                           | [Marcus Aurelius](https://www.pexels.com/@marcus-aurelius/)        |
| `hero-03-family.*`            | Home, hero, slide 3                                    | [Video 6970193](https://www.pexels.com/video/6970193/)                                           | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov/)            |
| `about-closing.*`             | About, closing section                                 | [Video 4087104](https://www.pexels.com/video/4087104/)                                           | [Anastasia Shuraeva](https://www.pexels.com/@anastasia-shuraeva/)  |
| `story-hands-dough.jpg`       | Home, story section                                    | [Photo 19987144](https://www.pexels.com/photo/woman-arm-over-dough-in-black-and-white-19987144/) | [juliane Monari](https://www.pexels.com/@julianemonarifotografia/) |
| `assistant-closing-break.jpg` | Assistant, closing section                             | [Photo 5951380](https://www.pexels.com/photo/5951380/)                                           | [Arina Krasnikova](https://www.pexels.com/@arina-krasnikova/)      |
| `products-night.jpg`          | Home, products section                                 | [Photo 7504915](https://www.pexels.com/photo/7504915/)                                           | [Artem Podrez](https://www.pexels.com/@artempodrez/)               |
| `assistant-evening.jpg`       | Assistant, hero                                        | [Photo 7162250](https://www.pexels.com/photo/7162250/)                                           | [Ivan S](https://www.pexels.com/@ivan-s/)                          |

Each video's author and profile link were read from the `creator` field of its Pexels page on 2026-12-05, and the Assistant's closing photo's on 2026-12-07, and the authors of Home's and the Assistant's evening photos on 2026-12-30. The video links and the Assistant's closing photo's use the bare Pexels id.

Not stock, so not listed above: `agenda-day-*.png` are our own app with an invented salon (docs/media.md), and `luz-maria.jpg` is a family photograph of Luz María, provided by Luzmai's founder and used only on /about.

## Tool names in the home hero

The home hero's "Funciona con" / "Works with" row is not on the site today: it was removed on 2026-12-14, because no tool had a recipe verified against the production API by the cutover (`docs/launch-check.md`). It named ManyChat, n8n and Make as text, in the site's type and colours, with no logo. The findings below are kept for when the row returns. Each company's own brand page was read on 2026-12-07 to see whether its logo may be shown in one tone of the site's palette:

| Tool     | Source                                                                                                                               | Terms read                                                                                                                                                 | Shown as |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| ManyChat | [manychat.com/press](https://manychat.com/press)                                                                                     | No logo file or brand guideline could be found on ManyChat's own site (the press page refuses automated reading); third-party logo sites are not a source. | Name     |
| n8n      | [n8n.io/press](https://n8n.io/press/), [guidelines.n8n.design/logo](https://guidelines.n8n.design/logo)                              | Official files in pink, black and white only. "Please use the official n8n brand assets." Nothing allows another colour.                                   | Name     |
| Make     | [Brand guidelines (PDF)](https://www.make.com/en/brand-guidelines.pdf), [affiliate assets](https://www.make.com/en/affiliate-assets) | "Never recreate, adjust, recolour, rotate or otherwise alter our logo." In a third-party context only the black or the white logo, at least 96 px wide.    | Name     |

The names are the products' own, as `src/i18n/pages/business.ts` writes them. When a tool returns to the row it is shown as its name. If a company later publishes a logo the site may show in one tone, its file, source and terms are added here with it.
