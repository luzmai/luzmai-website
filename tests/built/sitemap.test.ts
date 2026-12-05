import { describe, expect, it } from "vitest";
import { readDist } from "./dist";

/*
 * The sitemap (@astrojs/sitemap, astro.config.ts) and robots.txt. The sitemap holds the 8
 * indexable pages and nothing else, each naming its Spanish and English versions and x-default
 * (Spanish), as the pages' own hreflang tags do.
 */
const site = "https://luzmai.com";
const pages = ["/", "/business", "/assistant", "/about"];
const spanish = (page: string) => `${site}${page}`;
const english = (page: string) =>
  `${site}${page === "/" ? "/en" : `/en${page}`}`;

const urls = [
  ...readDist("sitemap-0.xml").matchAll(/<url>([\s\S]*?)<\/url>/g),
].map(([, url]) => ({
  loc: /<loc>([^<]*)<\/loc>/.exec(url)?.[1],
  alternates: Object.fromEntries(
    [
      ...url.matchAll(/<xhtml:link [^>]*hreflang="([^"]*)" href="([^"]*)"/g),
    ].map(([, hreflang, href]) => [hreflang, href]),
  ),
}));

describe("sitemap", () => {
  it("is listed by the sitemap index", () => {
    expect(readDist("sitemap-index.xml")).toContain(
      `<loc>${site}/sitemap-0.xml</loc>`,
    );
  });

  it("holds exactly the 8 indexable pages", () => {
    const expected = pages.flatMap((page) => [spanish(page), english(page)]);

    expect(urls.map(({ loc }) => loc).sort()).toEqual(expected.sort());
  });

  it.each(pages.flatMap((page) => [spanish(page), english(page)]))(
    "names the Spanish, English and x-default versions of %s",
    (loc) => {
      const page =
        pages.find((each) => [spanish(each), english(each)].includes(loc)) ??
        "";

      expect(urls.find((url) => url.loc === loc)?.alternates).toEqual({
        es: spanish(page),
        en: english(page),
        "x-default": spanish(page),
      });
    },
  );
});

describe("robots.txt", () => {
  it("allows every crawler and points to the sitemap index", () => {
    expect(readDist("robots.txt")).toBe(
      `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap-index.xml\n`,
    );
  });
});
