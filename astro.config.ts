import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { analyticsEnabled, beaconOrigin, reportOrigin } from "./src/analytics";
import { defaultLang, langs } from "./src/i18n/routing";

export default defineConfig({
  site: "https://luzmai.com",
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
  // Inter Tight is downloaded at build time and served from /_astro/fonts: no font CDN at run time.
  // The generated fallback is the local sans-serif with Inter Tight's metrics, so the swap does
  // not move text.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter Tight",
      cssVariable: "--font-inter-tight",
      weights: [300, 400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
      display: "swap",
      formats: ["woff2", "woff"],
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
  integrations: [sitemap({ i18n: { defaultLocale: defaultLang, locales: { es: "es", en: "en" } } })],
  vite: {
    plugins: [tailwindcss()],
  },
});
