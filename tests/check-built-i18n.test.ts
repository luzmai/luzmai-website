import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

/*
 * scripts/check-built-i18n.mjs over a small built site in a temporary folder, so the check is
 * proved to pass a right site and to fail a wrong one. The folder name has a space in it.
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

const page = (lang: string, url: string, body: string) =>
  `<!doctype html><html lang="${lang}"><head>${canonical(url)}${alternates}</head><body>${body}</body></html>`;

const spanishHome = page(
  "es",
  "https://luzmai.com/",
  '<a href="/en" lang="en" hreflang="en" data-lang-switch>English</a>',
);
const englishHome = page(
  "en",
  "https://luzmai.com/en",
  '<a href="/" lang="es" hreflang="es" data-lang-switch>Español</a>' +
    // A link to a text that exists only in Spanish is not the switch.
    '<a href="/terms" hreflang="es">Terms</a>',
);

let dir = "";

function run(files: Record<string, string>) {
  dir = mkdtempSync(join(tmpdir(), "built site "));
  for (const [name, html] of Object.entries(files)) {
    writeFileSync(join(dir, name), html);
  }
  return spawnSync(process.execPath, [script, dir], { encoding: "utf8" });
}

afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
});

describe("check-built-i18n", () => {
  it("passes a site whose English page also links a Spanish-only text with hreflang", () => {
    const result = run({ "index.html": spanishHome, "en.html": englishHome });

    expect(result.status).toBe(0);
  });

  it("fails a page whose switch links somewhere else", () => {
    const result = run({
      "index.html": spanishHome.replace(
        'href="/en" lang',
        'href="/en/about" lang',
      ),
      "en.html": englishHome,
    });

    expect(result.stderr).toContain("/: language switch is");
  });

  it("fails a page whose other language was not built", () => {
    const result = run({ "index.html": spanishHome });

    expect(result.stderr).toContain("its en version /en was not built");
  });

  it("fails an indexable page with no canonical", () => {
    const result = run({
      "index.html": spanishHome.replace(canonical("https://luzmai.com/"), ""),
      "en.html": englishHome,
    });

    expect(result.stderr).toContain("/: has no canonical");
  });

  it("passes an alias whose canonical is a built page and that has no hreflang", () => {
    const alias = `<!doctype html><html lang="es"><head>${canonical("https://luzmai.com/")}</head><body></body></html>`;

    const result = run({
      "index.html": spanishHome,
      "en.html": englishHome,
      "home.html": alias,
    });

    expect(result.status).toBe(0);
  });

  it("fails an alias that has hreflang alternates of its own", () => {
    // The home page's own head, alternates included, served at /home.
    const result = run({
      "index.html": spanishHome,
      "en.html": englishHome,
      "home.html": spanishHome,
    });

    expect(result.stderr).toContain(
      "/home: is an alias of https://luzmai.com/ but has hreflang alternates",
    );
  });

  it("fails an alias whose canonical was not built", () => {
    const alias = `<!doctype html><html lang="es"><head>${canonical("https://luzmai.com/inicio")}</head><body></body></html>`;

    const result = run({
      "index.html": spanishHome,
      "en.html": englishHome,
      "home.html": alias,
    });

    expect(result.stderr).toContain(
      "/home: canonical https://luzmai.com/inicio is not a built indexable page",
    );
  });
});
