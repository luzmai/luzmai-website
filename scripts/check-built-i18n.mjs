#!/usr/bin/env node
/*
 * Checks the languages and the search tags of the built site in dist/ (run after `pnpm build`).
 * Every indexable page:
 *
 * - has <html lang> of its path: "en" under /en, "es" elsewhere;
 * - has a canonical URL: itself, absolute on https://luzmai.com;
 * - has exactly one meta description, an og:image whose file the build made, and a
 *   summary_large_image X card;
 * - is in the sitemap;
 * - names itself, its other language, and x-default (Spanish) in hreflang, with absolute URLs on
 *   https://luzmai.com and no trailing slash;
 * - is named back by its other language, with the same three links (reciprocal);
 * - has a language switch (`data-lang-switch`) that links to the other language's page. Other
 *   links may carry hreflang too (a legal text only in Spanish); they are not the switch.
 *
 * An alias is a path listed in src/seo/aliases.ts, and only a listed path may have a canonical
 * other than itself. Its canonical must be the page the list names, a built indexable page; it
 * has no alternates, is not in the sitemap, and carries the same description, image and card.
 *
 * The sitemap (sitemap-index.xml and the files it lists) holds only built indexable pages whose
 * canonical is themselves: no alias, no noindex page, nothing unbuilt.
 *
 * A noindex page (the styleguide, the 404s) has no alternates and no switch. No dependency: the
 * tags are Astro's own output, so a regular expression reads them.
 *
 * Usage: node scripts/check-built-i18n.mjs [dir], where dir defaults to dist/.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { aliases } from "../src/seo/aliases.ts";

const site = "https://luzmai.com";
const dist = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL("../dist/", import.meta.url));

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });

// dist/index.html is "/", dist/en.html is "/en", dist/en/404.html is "/en/404".
const pathOf = (file) => {
  const path = `/${relative(dist, file).split(sep).join("/")}`
    .replace(/\.html$/, "")
    .replace(/\/index$/, "");
  return path || "/";
};

const urlOf = (path) => (path === "/" ? `${site}/` : `${site}${path}`);

const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([a-z-]+)="([^"]*)"/g)].map(([, name, value]) => [
      name,
      value,
    ]),
  );

const pages = new Map(
  htmlFiles(dist).map((file) => {
    const html = readFileSync(file, "utf8");
    const alternates = Object.fromEntries(
      [...html.matchAll(/<link\s[^>]*rel="alternate"[^>]*>/g)]
        .map(([tag]) => attributes(tag))
        .filter((link) => link.hreflang)
        .map((link) => [link.hreflang, link.href]),
    );
    const switches = [...html.matchAll(/<a\s[^>]*data-lang-switch[^>]*>/g)].map(
      ([tag]) => attributes(tag),
    );
    const canonical = [...html.matchAll(/<link\s[^>]*rel="canonical"[^>]*>/g)]
      .map(([tag]) => attributes(tag).href)
      .at(0);
    const metas = [...html.matchAll(/<meta\s[^>]*>/g)].map(([tag]) =>
      attributes(tag),
    );
    return [
      pathOf(file),
      {
        lang: /<html[^>]*\slang="([^"]*)"/.exec(html)?.[1],
        canonical,
        noindex: /<meta\s[^>]*name="robots"[^>]*content="[^"]*noindex/.test(
          html,
        ),
        alternates,
        switches,
        descriptions: metas.filter((meta) => meta.name === "description"),
        ogImage: metas.find((meta) => meta.property === "og:image")?.content,
        twitterCard: metas.find((meta) => meta.name === "twitter:card")
          ?.content,
      },
    ];
  }),
);

const errors = [];
const fail = (path, message) => errors.push(`${path}: ${message}`);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pathOfUrl = (url) =>
  url.startsWith(`${site}/`) ? url.slice(site.length) || "/" : undefined;

// What a search engine and a social network read on a page that is in search or an alias.
function checkSearchTags(path, page) {
  if (page.descriptions.length !== 1 || !page.descriptions[0].content)
    fail(path, `has ${page.descriptions.length} meta descriptions, expected 1`);
  const image = page.ogImage && pathOfUrl(page.ogImage);
  if (!image) fail(path, `og:image ${page.ogImage ?? "missing"}`);
  else if (!existsSync(join(dist, image)))
    fail(path, `og:image ${page.ogImage} was not built`);
  if (page.twitterCard !== "summary_large_image")
    fail(path, `twitter:card ${page.twitterCard ?? "missing"}`);
}

// Every URL in the sitemap, from sitemap-index.xml and the files it lists.
const locs = (xml) =>
  [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, loc]) => loc);
const sitemapIndex = join(dist, "sitemap-index.xml");
const sitemapUrls = existsSync(sitemapIndex)
  ? locs(readFileSync(sitemapIndex, "utf8")).flatMap((url) => {
      const file = join(dist, pathOfUrl(url) ?? url);
      if (existsSync(file)) return locs(readFileSync(file, "utf8"));
      errors.push(`sitemap-index.xml: ${url} was not built`);
      return [];
    })
  : (errors.push("sitemap-index.xml was not built"), []);

for (const [path, page] of pages) {
  const lang = path === "/en" || path.startsWith("/en/") ? "en" : "es";
  if (page.lang !== lang)
    fail(path, `<html lang="${page.lang}">, expected "${lang}"`);

  if (page.noindex) {
    if (Object.keys(page.alternates).length > 0)
      fail(path, "noindex but has hreflang alternates");
    if (page.switches.length > 0)
      fail(path, "noindex but has a language switch");
    continue;
  }

  if (!page.canonical) {
    fail(path, "has no canonical");
    continue;
  }
  checkSearchTags(path, page);
  if (page.canonical !== urlOf(path)) {
    const listed = aliases[path];
    if (!listed) {
      fail(
        path,
        `canonical is ${page.canonical}, not itself, and it is not an alias in src/seo/aliases.ts`,
      );
      continue;
    }
    if (page.canonical !== urlOf(listed))
      fail(
        path,
        `is an alias of ${listed}, but its canonical is ${page.canonical}`,
      );
    const target = pages.get(listed);
    if (!target || target.noindex || target.canonical !== urlOf(listed))
      fail(path, `canonical ${page.canonical} is not a built indexable page`);
    if (Object.keys(page.alternates).length > 0)
      fail(
        path,
        `is an alias of ${page.canonical} but has hreflang alternates`,
      );
    continue;
  }
  if (!sitemapUrls.includes(urlOf(path))) fail(path, "is not in the sitemap");

  const other = lang === "es" ? "en" : "es";
  const found = Object.keys(page.alternates).sort();
  if (!same(found, ["en", "es", "x-default"])) {
    fail(
      path,
      `hreflang ${found.join(", ") || "none"}, expected en, es, x-default`,
    );
    continue;
  }
  if (page.alternates[lang] !== urlOf(path)) {
    fail(
      path,
      `self hreflang is ${page.alternates[lang]}, expected ${urlOf(path)}`,
    );
  }
  if (page.alternates["x-default"] !== page.alternates.es) {
    fail(path, "x-default is not the Spanish page");
  }
  for (const href of Object.values(page.alternates)) {
    if (!href.startsWith(`${site}/`))
      fail(path, `${href} is not absolute on ${site}`);
    if (href !== `${site}/` && href.endsWith("/"))
      fail(path, `${href} ends in a slash`);
  }

  const otherPath = page.alternates[other].slice(site.length) || "/";
  const counterpart = pages.get(otherPath);
  if (!counterpart) {
    fail(path, `its ${other} version ${otherPath} was not built`);
  } else if (!same(counterpart.alternates, page.alternates)) {
    fail(path, `${otherPath} does not name it back with the same alternates`);
  }

  if (page.switches.length === 0) fail(path, "has no language switch");
  for (const link of page.switches) {
    if (
      link.href !== otherPath ||
      link.hreflang !== other ||
      link.lang !== other
    ) {
      fail(
        path,
        `language switch is ${JSON.stringify(link)}, expected ${otherPath} in ${other}`,
      );
    }
  }
}

for (const url of sitemapUrls) {
  const path = pathOfUrl(url);
  const page = path && pages.get(path);
  if (!page) errors.push(`sitemap: ${url} was not built`);
  else if (page.noindex) errors.push(`sitemap: ${url} is noindex`);
  else if (page.canonical !== url)
    errors.push(`sitemap: ${url} has canonical ${page.canonical}, not itself`);
}

if (pages.size === 0) errors.push("dist/ has no HTML: run pnpm build first");

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `Languages and search tags checked on ${pages.size} pages; sitemap of ${sitemapUrls.length} URLs.`,
);
