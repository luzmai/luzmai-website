/*
 * The site's languages and their paths. Spanish is at the root, English under /en, and a page has
 * the same path in both apart from that prefix: /business and /en/business. astro.config.ts reads
 * `langs` and `defaultLang` from here, so Astro's i18n routing and these helpers agree.
 *
 * These are plain functions over a path, not `astro:i18n`: that module is virtual and resolves
 * only inside Astro's own build, so the unit tests cannot import it, and it has no function that
 * takes a page's path from one language to the other. scripts/check-built-i18n.mjs proves the
 * result against the real build.
 */
export const langs = ["es", "en"] as const;

export type Lang = (typeof langs)[number];

export const defaultLang: Lang = "es";

const prefix = (lang: Lang) => (lang === defaultLang ? "" : `/${lang}`);

/**
 * A page's path as its URL writes it: no trailing slash, and no ".html" or "/index". The build
 * (`build.format: "file"`) gives `Astro.url.pathname` as "/index.html", "/en.html" or
 * "/about.html"; the dev server gives "/", "/en" and "/about".
 */
export function pagePath(pathname: string): string {
  return (
    pathname
      .replace(/\.html$/, "")
      .replace(/\/index$/, "")
      .replace(/\/+$/, "") || "/"
  );
}

/** The language of a path: English under /en, Spanish everywhere else. */
export function langFromPath(pathname: string): Lang {
  const path = pagePath(pathname);
  const found = langs.find(
    (lang) =>
      lang !== defaultLang &&
      (path === `/${lang}` || path.startsWith(`/${lang}/`)),
  );
  return found ?? defaultLang;
}

/**
 * The path of the same page in `lang`, from its path in either language: "/about" and
 * "/en/about" both give "/en/about" for English. "/" and "/en" are the home page.
 */
export function localizePath(pathname: string, lang: Lang): string {
  const path = pagePath(pathname);
  const page = path.slice(prefix(langFromPath(path)).length) || "/";
  if (lang === defaultLang) return page;
  return page === "/" ? prefix(lang) : `${prefix(lang)}${page}`;
}
