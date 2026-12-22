import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dist, readDist } from "./dist";

/*
 * The two product cards of Home say what each product is under its name: the name
 * at the subtitle size, the sentence at the lead size, as a section's title and lead. From lg they sit side by side and share their three rows (the name and
 * what it is, the call, the picture), so the names, the calls and the pictures each start on one
 * line whatever the number of lines a title takes.
 *
 * CI has no browser, so the positions are measured in the pull request that changes them. The
 * guards fail when a piece that alignment rests on is removed: the shared rows, the name row's
 * height (the "Próximamente" pill is taller than a name alone), and the subgrid rule in the CSS.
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

  it.each(homes)("is set at the lead size on %s", (page) => {
    const sizes = statements(readDist(page)).map(({ classes }) =>
      classes.filter((name) => /^text-(statement|subtitle|lead)$/.test(name)),
    );

    expect(sizes).toEqual([["text-lead"], ["text-lead"]]);
  });

  it.each(homes)(
    "hides both pictures from assistive technology on %s",
    (page) => {
      const cards = readDist(page).split("data-product-card").slice(1);

      expect(
        cards.map((card) =>
          /<span aria-hidden="true" class="[^"]*rounded-panel/.test(card),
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
  it.each(homes)("shares the three rows between the cards on %s", (page) => {
    const cards = classesOf(readDist(page), "data-product-card").map(
      (classes) =>
        ["lg:row-span-3", "lg:grid", "lg:grid-rows-subgrid"].every((name) =>
          classes.includes(name),
        ),
    );

    expect(cards).toEqual([true, true]);
  });

  it.each(homes)("gives both name rows the pill's height on %s", (page) => {
    const rows = classesOf(readDist(page), "data-product-name").map((classes) =>
      classes.includes("min-h-8"),
    );

    expect(rows).toEqual([true, true]);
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
