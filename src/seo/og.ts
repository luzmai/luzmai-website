/*
 * The Open Graph image of each indexable page: what it says, and where it is served. The words are
 * the page's own, from its dictionary: the headline (the page's <h1>) and, above it, the label the
 * page's hero carries. src/pages/og/[image].png.ts draws them; src/components/Seo.astro links them.
 */
import about from "../i18n/pages/about";
import assistant from "../i18n/pages/assistant";
import business from "../i18n/pages/business";
import home from "../i18n/pages/home";
import type { Lang } from "../i18n/routing";
import { ui } from "../i18n/ui";

export const ogPages = ["home", "business", "assistant", "about"] as const;

export type OgPage = (typeof ogPages)[number];

/** The size social networks crop a large card to; 1.91:1. */
export const ogImageSize = { width: 1200, height: 630 };

interface OgCard {
  eyebrow?: string;
  headline: string;
}

export function ogCard(page: OgPage, lang: Lang): OgCard {
  switch (page) {
    case "home":
      return { headline: home[lang].hero.title.join(" ") };
    case "business":
      return {
        eyebrow: ui[lang].business,
        headline: business[lang].hero.title,
      };
    case "assistant":
      return {
        eyebrow: assistant[lang].eyebrow,
        headline: assistant[lang].heading,
      };
    case "about":
      return { eyebrow: about[lang].eyebrow, headline: about[lang].heading };
  }
}

/** The image's path on the site: /og/business-en.png. */
export const ogImagePath = (page: OgPage, lang: Lang) =>
  `/og/${page}-${lang}.png`;
