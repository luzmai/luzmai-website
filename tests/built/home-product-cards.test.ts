import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dist, readDist } from "./dist";

/*
 * The two product cards of Home say what each product is under its name: the name
 * as a label, the sentence at the statement size. From lg they sit side by side and share their two
 * rows (the name and what it is, the picture), so the pictures start and end on one line whatever
 * the number of lines a sentence takes.
 *
 * CI has no browser, so the positions are measured in the pull request that changes them. The
 * guards fail when a piece that alignment rests on is removed: the shared rows and the
 * subgrid rule in the CSS.
 */
const homes: [string, string, string][] = [
  [
    "index.html",
    "Su agenda, sus servicios, sus clientes y su equipo, en un solo lugar.",
    "Un asistente con inteligencia artificial que conoce su negocio.",
  ],
  [
    "en.html",
    "Your schedule, your services, your customers, and your team, in one place.",
    "An AI assistant that will know your business.",
  ],
];

/** What each card says, with its classes, in the page's order: Business, then Assistant. */
const statements = (html: string) =>
  [
    ...html.matchAll(
      /<span\b[^>]*\bid="product-\w+-statement"[^>]*>([^<]*)<\/span>/g,
    ),
  ].map(([tag, text]) => ({
    text: text?.trim(),
    classes: /\bclass="([^"]*)"/.exec(tag)?.[1]?.split(/\s+/) ?? [],
  }));

/** The classes of every tag that carries `hook`. */
const classesOf = (html: string, hook: string) =>
  (
    html.match(new RegExp(`<[a-z]+\\b[^>]*\\b${hook}(?![\\w-])[^>]*>`, "g")) ??
    []
  ).map((tag) => /\bclass="([^"]*)"/.exec(tag)?.[1]?.split(/\s+/) ?? []);

describe("what the home product cards say", () => {
  it.each(homes)(
    "is the Business sentence, then the Assistant's, on %s",
    (page, business, assistant) => {
      expect(statements(readDist(page)).map(({ text }) => text)).toEqual([
        business,
        assistant,
      ]);
    },
  );

  it.each(homes)(
    "names each card's one link with the product on %s",
    (page) => {
      const links = readDist(page)
        .split("data-product-card")
        .slice(1)
        .map((card) => /<a\b[^>]*>([^<]*)<\/a>/.exec(card)?.[1]?.trim());

      expect(links).toEqual(["Luzmai Business", "Luzmai Assistant"]);
    },
  );

  it.each(homes)("is set at the statement size on %s", (page) => {
    const sizes = statements(readDist(page)).map(({ classes }) =>
      classes.filter((name) => /^text-(statement|subtitle|lead)$/.test(name)),
    );

    expect(sizes).toEqual([["text-statement"], ["text-statement"]]);
  });

  it.each(homes)(
    "hides both pictures from assistive technology on %s",
    (page) => {
      const cards = readDist(page).split("data-product-card").slice(1);

      expect(
        cards.map((card) =>
          /<span\b[^>]*data-product-picture[^>]*aria-hidden="true"/.test(card),
        ),
      ).toEqual([true, true]);
    },
  );

  it.each(homes)("balances its lines, so no word ends alone, on %s", (page) => {
    const wraps = statements(readDist(page)).map(({ classes }) =>
      classes.includes("text-balance"),
    );

    expect(wraps).toEqual([true, true]);
  });
});

describe("guards for the cards' alignment, which CI cannot see", () => {
  it.each(homes)("shares the two rows between the cards on %s", (page) => {
    const cards = classesOf(readDist(page), "data-product-card").map(
      (classes) =>
        ["lg:row-span-2", "lg:grid", "lg:grid-rows-subgrid"].every((name) =>
          classes.includes(name),
        ),
    );

    expect(cards).toEqual([true, true]);
  });

  it("keeps the subgrid rule in the CSS", () => {
    const assets = join(dist, "_astro");
    const styles = readdirSync(assets)
      .filter((file) => file.endsWith(".css"))
      .map((file) => readFileSync(join(assets, file), "utf8"))
      .join("\n");

    expect(styles).toContain("grid-template-rows:subgrid");
  });
});
