import { describe, expect, it } from "vitest";
import { readDist } from "./dist";

/*
 * The header's "Probar Luzmai" on a phone follows the page's own call to try Luzmai, which a page
 * marks with Button's pageCta (Header.astro). A page with its own button in the hero marks exactly
 * one; a page without one marks none, so the header's button always shows there. A section label
 * (Eyebrow) is the label alone: the three dots stay in the logo, the quote of /about and the
 * typing dots, never before a label.
 */
const withPageCta = [
  "index.html",
  "en.html",
  "business.html",
  "en/business.html",
  "assistant.html",
  "en/assistant.html",
];
const withoutPageCta = [
  "about.html",
  "en/about.html",
  "404.html",
  "en/404.html",
];

const pageCtas = (html: string) => html.match(/data-page-cta[\s>=]/g) ?? [];

const eyebrows = (html: string) =>
  [
    ...html.matchAll(
      /<p class="text-label uppercase[^"]*"[^>]*>([\s\S]*?)<\/p>/g,
    ),
  ].map(([, inner]) => inner);

describe("the page's own call to try Luzmai", () => {
  it.each(withPageCta)("is marked exactly once on %s", (page) => {
    expect(pageCtas(readDist(page))).toHaveLength(1);
  });

  it.each(withoutPageCta)("is not marked on %s", (page) => {
    expect(pageCtas(readDist(page))).toHaveLength(0);
  });
});

describe("section labels", () => {
  const pages = [...withPageCta, ...withoutPageCta, "styleguide.html"];

  it("are found on the pages that use them", () => {
    expect(
      pages.flatMap((page) => eyebrows(readDist(page))).length,
    ).toBeGreaterThan(10);
  });

  it.each(pages)("have no svg on %s", (page) => {
    expect(
      eyebrows(readDist(page)).filter((inner) => inner.includes("<svg")),
    ).toEqual([]);
  });
});
