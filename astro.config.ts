import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { analyticsEnabled, beaconOrigin, reportOrigin } from "./src/analytics";
import { aliases } from "./src/seo/aliases";
import { defaultLang, langs } from "./src/i18n/routing";

const site = "https://luzmai.com";
const notInSitemap = new Set(
  ["/styleguide", ...Object.keys(aliases)].map(
    (path) => new URL(path, site).href,
  ),
);

const interTight = (weight: 300 | 400 | 500) => {
  const file = `@fontsource/inter-tight/files/inter-tight-latin-${weight}-normal`;
  return {
    weight,
    style: "normal" as const,
    src: [`${file}.woff2`, `${file}.woff`] as [string, string],
  };
};

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  // Spanish at the root, English under /en. No redirect by the browser's language: a person reads
  // the URL they asked for, and the language switch is the way across.
  i18n: {
    locales: [...langs],
    defaultLocale: defaultLang,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Lossless whitespace removal. Astro 7's default ('jsx') drops the space between two inline
  // elements on separate lines, which glues words together in copy that mixes tags.
  compressHTML: true,
  // Inter Tight comes from the @fontsource/inter-tight package, pinned, and is served from
  // /_astro/fonts: no font CDN at run time, and none at build time, where a new version of the
  // font would change or stop a publication. Version 6 of the package has no WOFF.
  // The generated fallback is the local sans-serif with Inter Tight's metrics, so the swap does
  // not move text.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter Tight",
      cssVariable: "--font-inter-tight",
      fallbacks: ["sans-serif"],
      display: "swap",
      // Browsers take the WOFF2. The WOFF is for the Open Graph images: satori reads WOFF and not
      // WOFF2 (src/pages/og/[image].png.ts). @font-face lists the WOFF after the WOFF2, and only
      // the WOFF2 is preloaded, so a browser never fetches the WOFF: every browser the site
      // supports reads WOFF2, and it takes the first format it can.
      options: {
        variants: [interTight(300), interTight(400), interTight(500)],
      },
    },
  ],
  // Astro hashes its own scripts and styles into a per-page <meta> CSP. A meta CSP cannot carry
  // frame-ancestors, so public/_headers sends that one as a header (docs/deploy.md, Headers).
  // A build with the Web Analytics beacon also allows it and its report (src/analytics.ts).
  // `resources` replaces Astro's default script source, so 'self' is listed again.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "media-src 'self'",
        analyticsEnabled
          ? `connect-src 'self' ${reportOrigin}`
          : "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "upgrade-insecure-requests",
      ],
      scriptDirective: analyticsEnabled
        ? { resources: ["'self'", beaconOrigin] }
        : undefined,
    },
  },
  // Shiki's inline styles break that CSP, and the site has no code blocks to highlight.
  markdown: {
    syntaxHighlight: false,
  },
  // The 8 indexable pages, each with its Spanish and English versions and x-default (Spanish), as
  // their hreflang tags name them. Out: the styleguide (noindex) and the aliases (/home,
  // src/seo/aliases.ts). The 404 pages are left out by the integration itself.
  integrations: [
    sitemap({
      filter: (page) => !notInSitemap.has(page),
      i18n: {
        defaultLocale: defaultLang,
        locales: Object.fromEntries(langs.map((lang) => [lang, lang])),
      },
      serialize: (item) => {
        const links = item.links ?? [];
        const spanish = links.find((link) => link.lang === defaultLang);
        if (!spanish) return item;
        return {
          ...item,
          links: [...links, { lang: "x-default", url: spanish.url }],
        };
      },
      namespaces: { news: false, image: false, video: false },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
