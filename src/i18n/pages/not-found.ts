/*
 * The 404 page's copy, in the shape of src/i18n/pages/home.ts: `es` is the source, `en` is typed
 * as `typeof es`, no `as const`. There is no artboard for it: the words are the admin's own
 * (luzmai-core, messages/es.json and messages/en.json), as the Product Owner chose them. The page
 * is out of search, so its meta has a title and no description.
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Página no encontrada — Luzmai",
  },
  title: "Página no encontrada",
  body: "Esta página no existe.",
  cta: "Ir a Inicio",
};

const en: typeof es = {
  meta: {
    title: "Page not found — Luzmai",
  },
  title: "Page not found",
  body: "This page doesn't exist.",
  cta: "Go to Home",
};

export default { es, en } satisfies Record<Lang, typeof es>;
