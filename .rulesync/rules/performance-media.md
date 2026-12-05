---
description: Performance budgets, images and video, fonts, scripts, and no layout shift
globs: ["src/**", "public/**", "scripts/media/**", "astro.config.ts"]
---

# Performance and media

The site is static. It stays fast by shipping little, not by optimizing late. Measure with Lighthouse and the Web Vitals before and after a change that touches what a page loads.

## Targets

| Measure                                                    | Target                               | Where it is read                                 |
| ---------------------------------------------------------- | ------------------------------------ | ------------------------------------------------ |
| Largest Contentful Paint                                   | 2.5 s or less                        | Lighthouse, mobile                               |
| Cumulative Layout Shift                                    | 0.1 or less; 0 is the aim            | Lighthouse, mobile                               |
| Interaction to Next Paint                                  | 200 ms or less                       | Field data, once there is traffic                |
| Lighthouse Performance, Accessibility, Best Practices, SEO | 90 or above each, mobile and desktop | `pnpm build && pnpm preview`, or the preview URL |

The Lighthouse budget (90 or above in all four categories) is the orchestrator's decision of 2026-12-05. It is checked on every pull request that changes a page, and on every page at the launch check (LUZWEB-15). A change that drops a score below its target is fixed in the same pull request, or the pull request names the cause and the issue that fixes it.

## Images

- Through `astro:assets`: `<Picture>` with AVIF and WebP, responsive `widths` and `sizes`, explicit `width` and `height`. No raw `<img>` to a large file in `public/`.
- The image that is the Largest Contentful Paint loads eagerly with `fetchpriority="high"`; every other image is `loading="lazy"`.
- A poster or a photo is about 100 KB or less at its largest served width.

## Video

- Budgets from the media issue (LUZWEB-5): hero videos 1280 px wide, 6 to 8 s, no audio track, about 1 to 1.5 MB each, as MP4 (H.264, `faststart`) and WebM. Every video has a poster in AVIF and JPEG.
- `muted`, `playsinline`, and `preload="none"` or `"metadata"`, except the first hero video.
- With `prefers-reduced-motion: reduce`, the poster shows and nothing autoplays.
- The masters stay outside the repository. `scripts/media/` holds the commands that produce every committed output, so a re-crop is one command. Credits for every stock file are kept with them.

## No layout shift

- Every image, video, and embed reserves its box: `width` and `height`, or `aspect-ratio`.
- Fonts are self-hosted with `font-display: swap` and a metric-matched fallback, so the swap does not move text. Preload only the font files the first screen uses.
- Nothing is injected above content after load (banners, late headers).

## Scripts

- Astro ships no JavaScript by default. Keep it that way: a component that needs behavior uses a small script, scoped to that component, and CSS first where CSS can do it.
- No third-party script, tracker, pixel, tag manager, chat widget, or font CDN. The one exception is Cloudflare Web Analytics, cookieless (LUZWEB-14).
- No client framework is added for one interaction.

## Cache

- Static assets under `/_astro/` are content-hashed and cached for a year as immutable. HTML is revalidated. Headers live with the deploy configuration, not in pages.

Read `web-perf` from the locked stack skills before changing what a page loads.
