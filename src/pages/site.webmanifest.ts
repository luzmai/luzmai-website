/*
 * The web app manifest, linked from every page (src/components/Seo.astro): the name, the icons
 * from scripts/icons.mjs, and the colors, the tokens' paper, as the header and the theme-color
 * meta. Built here rather than written in public/, so the colors are read from the tokens.
 */
import type { APIRoute } from "astro";
import { ui } from "../i18n/ui";
import { tokenColor } from "../seo/colors";

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: ui.es.logoName,
      short_name: ui.es.logoName,
      start_url: "/",
      display: "browser",
      theme_color: tokenColor("paper"),
      background_color: tokenColor("paper"),
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
