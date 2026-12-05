import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

/*
 * scripts/check-built-i18n.mjs over a small built site in a temporary folder, so the check is
 * proved to pass a right site and to fail a wrong one. The folder name has a space in it. The site
 * is the home page in Spanish and English, with its sitemap and its Open Graph image; /home is
 * the one alias src/seo/aliases.ts lists.
 */
const script = fileURLToPath(
  new URL("../scripts/check-built-i18n.mjs", import.meta.url),
);

const alternates = [
  '<link rel="alternate" hreflang="es" href="https://luzmai.com/">',
  '<link rel="alternate" hreflang="en" href="https://luzmai.com/en">',
  '<link rel="alternate" hreflang="x-default" href="https://luzmai.com/">',
].join("");

const canonical = (url: string) => `<link rel="canonical" href="${url}">`;

const description = '<meta name="description" content="A description.">';
const card = '<meta name="twitter:card" content="summary_large_image">';
const searchTags =
  description +
  '<meta property="og:image" content="https://luzmai.com/og/home.png">' +
  card;

const page = (lang: string, head: string, body = "") =>
  `<!doctype html><html lang="${lang}"><head>${head}</head><body>${body}</body></html>`;

const spanishHome = page(
  "es",
  canonical("https://luzmai.com/") + searchTags + alternates,
  '<a href="/en" lang="en" hreflang="en" data-lang-switch>English</a>',
);
const englishHome = page(
  "en",
  canonical("https://luzmai.com/en") + searchTags + alternates,
  '<a href="/" lang="es" hreflang="es" data-lang-switch>Español</a>' +
    // A link to a text that exists only in Spanish is not the switch.
    '<a href="/terms" hreflang="es">Terms</a>',
);
const homeAlias = page("es", canonical("https://luzmai.com/") + searchTags);

const sitemap = (urls: string[]) => ({
  "sitemap-index.xml":
    "<sitemapindex><sitemap><loc>https://luzmai.com/sitemap-0.xml</loc></sitemap></sitemapindex>",
  "sitemap-0.xml": `<urlset>${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
});

const site: Record<string, string> = {
  "index.html": spanishHome,
  "en.html": englishHome,
  "og/home.png": "",
  ...sitemap(["https://luzmai.com/", "https://luzmai.com/en"]),
};

const without = (name: string) =>
  Object.fromEntries(Object.entries(site).filter(([file]) => file !== name));

let dir = "";

function run(files: Record<string, string>) {
  dir = mkdtempSync(join(tmpdir(), "built site "));
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), content);
  }
  return spawnSync(process.execPath, [script, dir], { encoding: "utf8" });
}

afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
});

describe("check-built-i18n", () => {
  it("passes a site whose English page also links a Spanish-only text with hreflang", () => {
    const result = run(site);

    expect(result.status).toBe(0);
  });

  it("fails a page whose switch links somewhere else", () => {
    const result = run({
      ...site,
      "index.html": spanishHome.replace(
        'href="/en" lang',
        'href="/en/about" lang',
      ),
    });

    expect(result.stderr).toContain("/: language switch is");
  });

  it("fails a page whose other language was not built", () => {
    const result = run({
      ...without("en.html"),
      ...sitemap(["https://luzmai.com/"]),
    });

    expect(result.stderr).toContain("its en version /en was not built");
  });

  it("fails an indexable page with no canonical", () => {
    const result = run({
      ...site,
      "index.html": spanishHome.replace(canonical("https://luzmai.com/"), ""),
    });

    expect(result.stderr).toContain("/: has no canonical");
  });

  it("fails an indexable page with no meta description", () => {
    const result = run({
      ...site,
      "en.html": englishHome.replace(description, ""),
    });

    expect(result.stderr).toContain("/en: has 0 meta descriptions, expected 1");
  });

  it("fails an indexable page whose og:image was not built", () => {
    const result = run(without("og/home.png"));

    expect(result.stderr).toContain(
      "/: og:image https://luzmai.com/og/home.png was not built",
    );
  });

  it("fails an indexable page with no X card", () => {
    const result = run({
      ...site,
      "index.html": spanishHome.replace(card, ""),
    });

    expect(result.stderr).toContain("/: twitter:card missing");
  });

  it("fails an indexable page that is not in the sitemap", () => {
    const result = run({ ...site, ...sitemap(["https://luzmai.com/"]) });

    expect(result.stderr).toContain("/en: is not in the sitemap");
  });

  it("passes the listed alias, whose canonical is its page and which has no hreflang", () => {
    const result = run({ ...site, "home.html": homeAlias });

    expect(result.status).toBe(0);
  });

  it("fails the listed alias when it has no X card", () => {
    const result = run({ ...site, "home.html": homeAlias.replace(card, "") });

    expect(result.stderr).toContain("/home: twitter:card missing");
  });

  it("fails a page that is not a listed alias but has another page's canonical", () => {
    const about = page("es", canonical("https://luzmai.com/") + searchTags);

    const result = run({ ...site, "about.html": about });

    expect(result.stderr).toContain(
      "/about: canonical is https://luzmai.com/, not itself, and it is not an alias in src/seo/aliases.ts",
    );
  });

  it("fails the listed alias when it has hreflang alternates of its own", () => {
    const alias = page(
      "es",
      canonical("https://luzmai.com/") + searchTags + alternates,
    );

    const result = run({ ...site, "home.html": alias });

    expect(result.stderr).toContain(
      "/home: is an alias of https://luzmai.com/ but has hreflang alternates",
    );
  });

  it("fails the listed alias when its canonical is not the page the list names", () => {
    const alias = page("es", canonical("https://luzmai.com/en") + searchTags);

    const result = run({ ...site, "home.html": alias });

    expect(result.stderr).toContain(
      "/home: is an alias of /, but its canonical is https://luzmai.com/en",
    );
  });

  it("fails a sitemap that lists an alias", () => {
    const result = run({
      ...site,
      "home.html": homeAlias,
      ...sitemap([
        "https://luzmai.com/",
        "https://luzmai.com/en",
        "https://luzmai.com/home",
      ]),
    });

    expect(result.stderr).toContain(
      "sitemap: https://luzmai.com/home has canonical https://luzmai.com/, not itself",
    );
  });

  it("fails a sitemap that lists a page the build did not make", () => {
    const result = run({
      ...site,
      ...sitemap([
        "https://luzmai.com/",
        "https://luzmai.com/en",
        "https://luzmai.com/about",
      ]),
    });

    expect(result.stderr).toContain(
      "sitemap: https://luzmai.com/about was not built",
    );
  });
});
