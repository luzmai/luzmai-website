# Media

Every video and image the site shows lives in `src/assets/media/`. Pages import them, so Vite fingerprints each file into `/_astro/` (a changed file gets a new name) and it can be cached as immutable. Nothing media goes in `public/`.

Credits for the stock files: `docs/credits.md`.

## The files

| File                                      | What                                    | Size and format                                                             |
| ----------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------- |
| `hero-01-work.{webm,mp4}`                 | Home hero, slide 1 (Pexels 7393133)     | 1280 × 1040 (16:13), 7 s, no audio. WebM VP9 and MP4 H.264 with `faststart` |
| `hero-02-pause.{webm,mp4}`                | Home hero, slide 2 (Pexels 4115528)     | 1280 × 1040, 8 s, same formats                                              |
| `hero-03-family.{webm,mp4}`               | Home hero, slide 3 (Pexels 6970193)     | 1280 × 1040, 8 s, same formats                                              |
| `about-closing.{webm,mp4}`                | About, closing section (Pexels 4087104) | 960 × 660 (16:11), 8 s, same formats                                        |
| `<video>-poster.{avif,jpg}`               | The poster of each video                | The video's size. The design's still of that clip, cropped like the video   |
| `story-hands-dough.jpg`                   | Home, story section (Pexels 19987144)   | 2400 px wide; `<Picture>` makes the served sizes                            |
| `luz-maria.jpg`                           | About only                              | 800 × 1204, as the founder provided it                                      |
| `logo-rose.svg`, `-ink.svg`, `-white.svg` | The logo in its three colors            | SVG                                                                         |

Every file stays under 25 MiB, the most Workers static assets serve. A hero is about 1 to 1.3 MB per format, a poster about 20 to 45 KB in AVIF and 45 to 100 KB in JPEG.

## Rebuild

```bash
pnpm media                                    # masters in ../recursos/videos
MEDIA_MASTERS=/path/to/videos pnpm media      # elsewhere
```

`scripts/media/build.sh` holds every ffmpeg command and the table of clips: master, start, length, crop and poster frame. A re-crop or a new clip is one line there, then `pnpm media` and a commit of the outputs. The masters never enter the repository. `MEDIA_PHOTOS` points at the folder with `story-hands-dough.jpg` (default: the parent of `MEDIA_MASTERS`). It needs ffmpeg with libx264, libvpx-vp9 and libsvtav1. Two runs on the same masters with the same ffmpeg write the same bytes.

How the numbers were chosen:

- **Crop.** The hero box is 16:13 and the about box 16:11 (`design/canvas/Home.dc.html`, `Nosotros.dc.html`). Each video is cut to that shape at the design's focus point (`object-position` in the artboard: 50 %, 55 % and 60 % across for the three heroes, centered for the about video), so the page shows the whole frame with no further crop.
- **Poster frame.** Each poster is the frame of the master that matches the design's still in `design/assets/` (found by SSIM). The first hero and the about video start on that frame, so the poster turns into the video with no jump; the other two heroes use the whole 8 s clip, and the carousel fades between slides.
- **Bitrate.** Two-pass at a fixed rate, so every hero lands near 1 to 1.3 MB: H.264 High, level 4.0, at 1.3 to 1.4 Mbit/s; VP9 at 1.0 to 1.1 Mbit/s.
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

- **Sources: WebM first, then MP4.** A browser plays the first source it can.
- **`muted` and `playsinline`.** Without both, iOS refuses to start a video without a tap, or opens it full screen. The files have no audio track at all.
- **`preload`.** `auto` on the first hero only (`eager`), so it can start at once. Every other video is `preload="none"`: it downloads nothing until it plays.
- **The poster is a `<picture>` under the video**, AVIF with a JPEG fallback, at the video's `width` and `height` so the box holds its size before anything loads. It is not the `poster` attribute: that takes one format, cannot carry a fetch priority, and would download a second copy. With `eager`, the poster is `loading="eager"` and `fetchpriority="high"`, because it is the hero's first paint (the LCP element). Otherwise it is lazy.
- **Reduced motion.** When the person asks for reduced motion, only the poster shows, and no video downloads, the first hero's included:
  - both `<source>` elements carry `media="(prefers-reduced-motion: no-preference)"`, so with reduced motion the browser picks no source and fetches nothing, whatever `preload` says;
  - CSS hides the video (`motion-reduce:hidden`);
  - the script plays a video only while `matchMedia("(prefers-reduced-motion: no-preference)")` matches. If the setting changes while the page is open, it follows: it pauses, or picks a source again (`load()`) and plays.
- **Playback.** With `autoplay` (the default), the video plays while it is on screen and pauses when it leaves. A parent that runs its own playback, such as the hero carousel, passes `autoplay={false}` and calls `play()` and `pause()` itself. If the browser refuses to play (Low Power Mode, data saver), the poster stays.
- **Decorative.** The box is `aria-hidden` and the poster's `alt` is empty: the videos carry no information the page does not say in words. A carousel that moves on its own still needs a pause control (WCAG 2.2.2); that belongs to the carousel.

### Safari and Range requests

Safari asks for video with `Range` requests and expects `206 Partial Content`. Workers static assets answer a `Range` request with `200` and the whole file. That is why every file stays small and under 25 MiB. Check hero playback in Safari (macOS and iOS) on the Workers preview. If it fails, LUZWEB-13 adds a small Worker on the video path that answers `206`, or serves video from R2.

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
- **Crop.** A box with another aspect crops with `object-cover` and `object-position` from the design (the story photo: 62 % 55 %; Luz María: 50 % 30 %).
- **`alt`.** Says what the photo shows, in Spanish, from the design. Luz María's photo is used only on /about.

The logos are SVG: import them as components (`import Logo from "../assets/media/logo-rose.svg"`, then `<Logo />`); they are not rasterized.
