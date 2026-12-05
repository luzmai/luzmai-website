# Design assets

The images the artboards use, as the canvas serves them (canvas version in `../canvas/snapshot.json`). Each file's SHA-256 is the canvas asset's own. The artboards load them as `/_blob/<id>`; `../_blob/` maps each id to its file here.

These are the design's copies. The web-ready versions (sizes, formats, posters, the videos themselves) are produced for the site from the masters, which stay outside the repository.

| File                           | Canvas id                          | Used in                      | Size        | Source and credit                                                                                                                                                                            |
| ------------------------------ | ---------------------------------- | ---------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logo-rose.svg`                | `631b94d630dbc5b745ca5fa426cfded5` | Every page, Components, Logo | SVG         | Luzmai. The official logo (`logo.svg`, rose `#DC7586`, dots at 75 % and 50 %), with the XML prolog, the DOCTYPE, and the Affinity namespace removed by the canvas. Same drawing.             |
| `logo-ink.svg`                 | `63c48f318502283fd765ff0178d9ee30` | Logo                         | SVG         | Luzmai. The same drawing in ink `#12161C`: the one-color version.                                                                                                                            |
| `logo-white.svg`               | `bf766a86ca0590c97c131de17e22d74a` | Logo                         | SVG         | Luzmai. The same drawing in paper `#FDFEFE`: the inverted version.                                                                                                                           |
| `hero-01-work-poster.jpg`      | `de174d171304753459c2ab35c19baeac` | Home, hero carousel, slide 1 | 1600 × 899  | A frame of Pexels video 7393133 (the first hero video, "work"). Pexels License. The author's name and link are credited with the video.                                                      |
| `hero-02-pause-poster.jpg`     | `13ebafea8136cde997bd22137a6139a2` | Home, hero carousel, slide 2 | 1600 × 899  | A frame of Pexels video 4115528 (the second hero video, "pause"). Pexels License. The author's name and link are credited with the video.                                                    |
| `hero-03-family-poster.jpg`    | `cf56f59bda45450c5857cf4d4db9477d` | Home, slide 3; Components    | 1600 × 899  | A frame of Pexels video 6970193 (the third hero video, "family"). Pexels License. The author's name and link are credited with the video.                                                    |
| `about-closing-poster.jpg`     | `c4f94222b33f66c4494a787d3e7f755b` | Nosotros, closing section    | 960 × 660   | A frame of Pexels video 4087104 (the closing video of the about page). Pexels License. The author's name and link are credited with the video.                                               |
| `story-hands-dough.jpg`        | `59a70502aef103b42e2c8d859d1de88f` | Home, story section          | 1600 × 1066 | Pexels photo 19987144 by julianemonarifotografia (original file `pexels-julianemonarifotografia-19987144`). Pexels License. Downsized by the canvas from the master `story-hands-dough.jpg`. |
| `luz-maria.jpg`                | `ef144d403f35c2c6ffe61762103e6c0a` | Nosotros only                | 800 × 1204  | Family photograph of Luz María, provided by Luzmai's founder. Not a stock image; it is used only on the about page.                                                                          |
| `assistant-closing-sunset.jpg` | `788ccdde22efbdd44d64ea5e39165861` | Assistant, closing section   | 1200 × 824  | Pexels photo 38911300 by April Cortuna. Pexels License. The canvas's copy, cut to the 16:11 box.                                                                                             |

The poster-to-video pairing follows the order of the hero carousel in `Home.dc.html` (work, pause, family).

The canvas also holds one asset no artboard uses (`b30b8bcb4ffc15789a669f59228d52c3`, an SVG); it is not copied.
