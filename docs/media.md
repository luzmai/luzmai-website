# Media

Every video and image the site shows lives in `src/assets/media/`. Pages import them, so Vite fingerprints each file into `/_astro/` (a changed file gets a new name) and it can be cached as immutable. Nothing media goes in `public/`.

Credits for the stock files: `docs/credits.md`.

## The files

| File                           | What                                                                | Size and format                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `hero-01-work.{webm,mp4}`      | Home hero, slide 1 (Pexels 7393133)                                 | 1280 × 1040 (16:13), 7 s, no audio. WebM VP9 and MP4 H.264 with `faststart`                                                 |
| `hero-02-pause.{webm,mp4}`     | Home hero, slide 2 (Pexels 4115528)                                 | 1280 × 1040, 8 s, same formats                                                                                              |
| `hero-03-family.{webm,mp4}`    | Home hero, slide 3 (Pexels 6970193)                                 | 1280 × 1040, 8 s, same formats                                                                                              |
| `about-closing.{webm,mp4}`     | About, closing section (Pexels 4087104)                             | 960 × 660 (16:11), 8 s, same formats                                                                                        |
| `<video>-poster.{avif,jpg}`    | The poster of each video                                            | The video's size. The design's still of that clip, cropped like the video                                                   |
| `story-hands-dough.jpg`        | Home, story section (Pexels 19987144)                               | 2400 px wide; `<Picture>` makes the served sizes                                                                            |
| `assistant-closing-break.jpg`  | Assistant, closing section (Pexels 5951380)                         | 1920 × 1320 (16:11), cut from the portrait master on the laptop, his head and his hands; `<Picture>` makes the served sizes |
| `products-night.jpg`           | Home, products section (Pexels 7504915)                             | 1880 × 1058, as Pexels serves it; `<Picture>` makes the served sizes                                                        |
| `assistant-evening.jpg`        | Assistant, hero (Pexels 7162250)                                    | 1880 × 1253, as Pexels serves it; `<Picture>` makes the served sizes                                                        |
| `agenda-day-{es,en}.png`       | Home, products section, from 1024 px; Business, hero, from 640 px   | 1948 px wide, at 2x: Luzmai Business's day calendar in each language, from 8:00, with an invented salon and invented people |
| `agenda-day-phone-{es,en}.png` | Home, products section, under 1024 px; Business, hero, under 640 px | 708 × 508, at 2x: three bookings of the same day, as the app lists them on a phone                                          |
| `luz-maria.jpg`                | About only                                                          | 800 × 1204, as the founder provided it, metadata stripped, Display P3 profile kept                                          |

Every file stays under 25 MiB, the most Workers static assets serve. A hero is about 1 to 1.3 MB per format, a poster about 20 to 45 KB in AVIF and 45 to 100 KB in JPEG.

## Rebuild

```bash
pnpm media                                    # masters in ../recursos/videos
MEDIA_MASTERS=/path/to/videos pnpm media      # elsewhere
```

`scripts/media/build.sh` holds every ffmpeg command and the table of clips: master, start, length, crop and poster frame. A re-crop or a new clip is one line there, then `pnpm media` and a commit of the outputs. The masters never enter the repository. `MEDIA_PHOTOS` points at the folder with `story-hands-dough.jpg` and the master of the Assistant's closing photo (default: the parent of `MEDIA_MASTERS`). It checks that every master and photo exists before it encodes anything. It needs ffmpeg with libx264, libvpx-vp9 and libsvtav1, and exiftool or the `sharp` dev dependency for Luz María's photo: exiftool strips the metadata without touching the image; sharp re-encodes it once at quality 90. Both keep its Display P3 profile, which ffmpeg would drop. Two runs on the same masters with the same tools write the same bytes.

How the numbers were chosen:

- **Crop.** The hero box is 16:13 and the about box 16:11 (`design/canvas/Home.dc.html`, `Nosotros.dc.html`). Each video is cut to that shape at the design's focus point (`object-position` in the artboard: 50 %, 55 % and 60 % across for the three heroes, centered for the about video), so the page shows the whole frame with no further crop.
- **Poster frame.** Each poster is the frame of the master that matches the design's still in `design/assets/` (found by SSIM). The first hero and the about video start on that frame, so the poster turns into the video with no jump; the other two heroes use the whole 8 s clip, and the carousel fades between slides.
- **Bitrate.** Two-pass at a fixed rate, so every file lands near its budget. Heroes (1 to 1.3 MB): H.264 High, level 4.0, at 1.3 to 1.4 Mbit/s; VP9 at 1.0 to 1.1 Mbit/s. About video (960 px, about 1 MB): H.264 at 1.0 Mbit/s; VP9 at 0.8 Mbit/s.
- **VP9, not AV1, for WebM.** Every current browser decodes VP9, most in hardware; AV1 would save some bytes, but decoding it in software costs battery on the phones that lack hardware AV1. Browsers that cannot play the WebM take the MP4.

## Video

Use `src/components/media/Video.astro`:

```astro
---
import Video from "../components/media/Video.astro";
import webm from "../assets/media/hero-01-work.webm";
import mp4 from "../assets/media/hero-01-work.mp4";
import avif from "../assets/media/hero-01-work-poster.avif";
import jpg from "../assets/media/hero-01-work-poster.jpg";
---

<Video
  webm={webm}
  mp4={mp4}
  poster={{ avif, jpg }}
  eager
  class="rounded-media"
/>
```

What it renders, and why:

- **Sources: WebM first, then MP4.** A browser plays the first source it can. A `<source>` carries no `media` attribute: see [Safari and a media query on a source](#safari-and-a-media-query-on-a-source).
- **`muted` and `playsinline`.** Without both, iOS refuses to start a video without a tap, or opens it full screen. The files have no audio track at all.
- **`preload`.** Every video is `preload="none"` in the page: it downloads nothing until a script raises `preload` or plays it. The script sets the first hero's (`eager`) to `auto` as soon as it runs, when motion is allowed, so it can start at once. In the hero carousel, once the carousel has been on screen, a video that can play through sets the next slide's video to `auto`, so the next one buffers during the current 6 s and is ready by its crossfade, after the first paint. Raising `preload` starts the fetch; calling `load()` after it would abort that request and send another.
- **The poster is a `<picture>` under the video**, AVIF with a JPEG fallback, at the video's `width` and `height` so the box holds its size before anything loads. It is not the `poster` attribute: that takes one format, cannot carry a fetch priority, and would download a second copy. With `eager`, the poster is `loading="eager"` and `fetchpriority="high"`, because it is the hero's first paint (the LCP element). Otherwise it is lazy.
- **Reduced motion.** When the person asks for reduced motion, only the poster shows, and no video downloads, the first hero's included:
  - every video is `preload="none"`, and the script raises `preload` or plays a video only while `matchMedia("(prefers-reduced-motion: no-preference)")` matches, so nothing fetches a video;
  - CSS hides the video (`motion-reduce:hidden`);
  - if the setting changes while the page is open, the script follows: it pauses, or plays, which starts the download. The carousel also stops buffering the next slide's video: a video that could already play through when reduced motion was switched on does not start the next one's download.
  - a test guards the first of these: `tests/built/video-sources.test.ts` fails when the built script raises `preload` without the motion check.
- **Playback.** With `autoplay` (the default), the video plays while it is on screen and pauses when it leaves. A parent that runs its own playback, such as the hero carousel, passes `autoplay={false}` and calls `play()` and `pause()` itself. Such a parent must check `matchMedia("(prefers-reduced-motion: no-preference)")` itself before it plays. If the browser refuses to play (Low Power Mode, data saver), the poster stays and the pause control, if any, switches to play, so a tap starts it.
- **Pause control (WCAG 2.2.2).** Anything that plays on its own for more than 5 seconds can be paused. Pass `pauseLabel` and `playLabel`, from the page's dictionary, and `Video` draws the design's control: a round 44 px button in the bottom-right corner, 16 px in, navy at 72 % with a paper icon. It is a `<button>` whose label says what it does next (pause, or resume once paused), as in the design and the Home carousel. It has no `aria-pressed`: a changing label with a pressed state reads as a contradiction. It pauses and plays that video. The person's pause holds while the video scrolls out and back, and when reduced motion turns off; with reduced motion on, the video and the control are hidden and only the poster shows. Every standalone autoplaying video longer than 5 s passes the labels: the about video does ("Pausar el video" / "Reanudar el video"). A video inside a carousel passes `autoplay={false}` and no labels; the carousel's own control pauses it (`src/components/media/VideoCarousel.astro`).

```astro
<Video
  webm={webm}
  mp4={mp4}
  poster={{ avif, jpg }}
  pauseLabel={t.about.pauseVideo}
  playLabel={t.about.playVideo}
  class="rounded-media"
/>
```

- **Decorative.** The video is `aria-hidden` and the poster's `alt` is empty: the videos carry no information the page does not say in words. Only the pause control is exposed.

### Safari and a media query on a source

Until 2026-12-14 both `<source>` elements carried `media="(prefers-reduced-motion: no-preference)"`, so that reduced motion left the video with no source. In WebKit, Safari's engine, no video ever loaded, on any page, whatever the setting: `networkState` stayed at `NETWORK_NO_SOURCE` and no file was requested, so the person saw the poster only. Found at the cutover (LUZWEB-13) and measured with Playwright's WebKit 26.4, on luzmai.com and on a local build.

The cause is in WebKit. A video picks its source as soon as the parser has read it. WebKit evaluates a source's `media` against the style of the video's box (`HTMLMediaElement::selectNextSourceChild` passes `renderer ? &renderer->style() : nullptr`), and without that style the query does not match, whatever it asks (`MQ::MediaQueryEvaluator::evaluate`). A page with a stylesheet in its `<head>` has no boxes until the stylesheet has loaded, so every source is refused, and a video never picks again by itself. The same markup in a page with no stylesheet loads; a video with `display: none` never does. WebKit changed this on 2026-06-03 ([bug 316017](https://bugs.webkit.org/show_bug.cgi?id=316017), commit `c6316d2041`: the query is evaluated against the document), which reaches people only with a later Safari.

So a `<source>` of a video never carries `media`; `tests/built/video-sources.test.ts` refuses one. `preload="none"` and the script keep a video from downloading with reduced motion (above). CI has no browser: a change to `Video.astro` or the carousel is measured in its pull request, in WebKit and Chromium, with motion allowed and reduced (each video's `currentSrc` and `readyState`, and the media requests).

Playwright's WebKit refuses every `play()` without a tap, even `<video muted autoplay playsinline>` alone on a page, which Safari plays. There the poster stays and the control offers to play; one click on it plays the video. That is how to see playback in a WebKit test, and it is also what a person with Low Power Mode gets.

A local WebKit measurement needs HTTPS. The page's CSP carries `upgrade-insecure-requests`, and WebKit applies it to `http://localhost`: every video request is upgraded to `https://localhost`, where nothing answers, and fails with a TLS error. The result looks like the original defect: the sources are tried, none loads, and `networkState` ends at 3 (`NETWORK_NO_SOURCE`). Measure on an HTTPS preview, or strip that one directive from the CSP in the test's route handler. Chromium exempts localhost from the upgrade, so the same page loads its videos there over plain HTTP.

### Safari and Range requests

Safari asks for video with `Range` requests and expects `206 Partial Content`. Workers static assets answer a `Range` request with `200` and the whole file. That is why every file stays small and under 25 MiB. On luzmai.com, 2026-12-14, Playwright's WebKit 26.4 on macOS played the WebM and the MP4 from those `200` answers once a source was picked by hand. A real iPhone is still to check ([deploy.md](deploy.md), "To test"). If it fails there, a small Worker on the video path answers `206`, or video is served from R2.

## Images

Photos go through `astro:assets` with `<Picture>`:

```astro
---
import { Picture } from "astro:assets";
import story from "../assets/media/story-hands-dough.jpg";
---

<Picture
  src={story}
  formats={["avif", "webp"]}
  widths={[480, 800, 1200, 1600]}
  sizes="(min-width: 1200px) 560px, 100vw"
  width={1600}
  height={1067}
  alt="Manos de una abuela que amasan sobre la mesa de la cocina"
  class="size-full object-cover"
/>
```

- **`formats={["avif", "webp"]}`.** AVIF where the browser takes it, WebP otherwise; Astro adds the fallback `<img>`.
- **`widths` and `sizes`.** `widths` lists the files Astro builds; `sizes` tells the browser how wide the image shows at each breakpoint, so it picks the smallest file that is sharp. Write `sizes` from the page's layout: a wrong one downloads too much or too little.
- **`width` and `height`.** Always explicit, in the image's aspect, so the page reserves the space before the image loads (no layout shift).
- **`loading`.** Lazy by default. An image that is the first paint of a page takes `loading="eager"` and `fetchpriority="high"`.
- **Crop.** A box with another aspect crops with `object-cover` and `object-position` from the design (the story photo: 62 % 55 %; Luz María: 50 % 30 %). The Assistant's closing photo is cut to its 16:11 box in `scripts/media/build.sh`, so the page shows the whole file.
- **`alt`.** Says what the photo shows, in Spanish, from the design. Luz María's photo is used only on /about.

Two kinds of file are not made by `scripts/media/build.sh`. `products-night.jpg` is kept as Pexels serves it. The four `agenda-day-*.png` are screenshots of Luzmai Business running locally, at 2x, with an invented salon and invented people, cut to the calendar; take them again when the app's calendar changes its look, and check that the rose mark of `NightScene.astro` still lands on Mariana's booking.

The logo is the Logo component (LUZWEB-6).
