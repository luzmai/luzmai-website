import { describe, expect, it } from "vitest";
import conversation from "../../src/i18n/sections/conversation";
import { readDist } from "./dist";

/** The page's opening: from its main content to the end of the first section. */
function hero(page: string): string {
  const html = readDist(page);
  const start = html.indexOf("<main");
  return html.slice(start, html.indexOf("</section>", start));
}

describe("The hero of a product page", () => {
  it.each([
    ["business.html", "Ejemplo de la agenda de un día"],
    ["en/business.html", "Example of one day's schedule"],
    ["assistant.html", "Ejemplo: a las 9:04 de la noche"],
    ["en/assistant.html", "Example: at 9:04 at night"],
  ])("shows one named picture on %s", (page, name) => {
    const names = [...hero(page).matchAll(/role="img" aria-label="([^"]+)"/g)];

    expect(names.map((match) => match[1].replace(/&#39;/g, "'"))).toEqual([
      expect.stringContaining(name),
    ]);
  });

  it.each([
    ["business.html", "agenda-day-es", "agenda-day-en"],
    ["en/business.html", "agenda-day-en", "agenda-day-es"],
  ])("shows the agenda in the page's language on %s", (page, own, other) => {
    expect(hero(page)).toContain(own);
    expect(hero(page)).not.toContain(other);
  });

  it.each([
    ["index.html", "es"],
    ["assistant.html", "es"],
    ["en.html", "en"],
    ["en/assistant.html", "en"],
  ] as const)("shares the example conversation, on %s", (page, lang) => {
    expect(readDist(page)).toContain(conversation[lang].messages[3]);
  });
});
