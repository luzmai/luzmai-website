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

/** The inside of every section label (Eyebrow), found by its data-eyebrow hook. */
const eyebrows = (html: string) =>
  [...html.matchAll(/<p\b[^>]*\bdata-eyebrow\b[^>]*>([\s\S]*?)<\/p>/g)].map(
    ([, inner]) => inner ?? "",
  );

/** The three dots in any form a label ever had: an svg, its circles, their opacities. */
const dots = /<svg|<circle|fill-opacity/;

describe("the page's own call to try Luzmai", () => {
  it.each(withPageCta)("is marked exactly once on %s", (page) => {
    expect(pageCtas(readDist(page))).toHaveLength(1);
  });

  it.each(withoutPageCta)("is not marked on %s", (page) => {
    expect(pageCtas(readDist(page))).toHaveLength(0);
  });
});

describe("section labels", () => {
  const withLabels = [
    ...withPageCta,
    "about.html",
    "en/about.html",
    "styleguide.html",
  ];

  it.each(withLabels)("are found on %s", (page) => {
    expect(eyebrows(readDist(page)).length).toBeGreaterThan(0);
  });

  it.each(withLabels)("have no dots on %s", (page) => {
    const labels = eyebrows(readDist(page));

    expect(labels.filter((inner) => dots.test(inner))).toEqual([]);
  });

  it.each(withLabels)("start with their words on %s", (page) => {
    const labels = eyebrows(readDist(page));

    expect(labels.filter((inner) => inner.trim().startsWith("<"))).toEqual([]);
  });
});
