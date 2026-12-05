/*
 * The site's aliases: a second URL that serves another page, with that page as its canonical, no
 * hreflang of its own, and no place in the sitemap. Only a path listed here may have a canonical
 * other than itself: src/components/Seo.astro refuses any other at build time, and
 * scripts/check-built-i18n.mjs checks the built site against this same list. Plain TypeScript with
 * no imports, so Node reads it in that script and astro.config.ts.
 *
 * /home: the home page stays reachable when a rule in front of the site sends a signed-in visitor
 * at / to the app.
 */
export const aliases: Record<string, string> = {
  "/home": "/",
};
