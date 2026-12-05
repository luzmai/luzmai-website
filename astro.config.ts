import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://luzmai.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  // Astro hashes its own scripts and styles into a per-page <meta> CSP. A meta CSP cannot carry
  // frame-ancestors, so public/_headers sends that one as a header (docs/deploy.md, Headers).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "media-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "upgrade-insecure-requests",
      ],
    },
  },
  // Shiki's inline styles break that CSP, and the site has no code blocks to highlight.
  markdown: {
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
