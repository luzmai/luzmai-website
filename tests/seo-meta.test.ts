import { describe, expect, it } from "vitest";
import about from "../src/i18n/pages/about";
import assistant from "../src/i18n/pages/assistant";
import business from "../src/i18n/pages/business";
import home from "../src/i18n/pages/home";
import { langs } from "../src/i18n/routing";

/*
 * The title and the description of every indexable page, in both languages, from the page
 * dictionaries (src/components/Seo.astro writes them). A description is 120 to 160 characters: long
 * enough to say what the page is, short enough that a search result does not cut it.
 */
const pages = { home, business, assistant, about };
const metas = Object.entries(pages).flatMap(([page, dictionary]) =>
  langs.map((lang) => ({ page, lang, ...dictionary[lang].meta })),
);

describe("page metadata", () => {
  it("gives every indexable page a title of its own in each language", () => {
    const titles = metas.map(({ title }) => title);

    expect(new Set(titles).size).toBe(titles.length);
  });

  it("gives every indexable page a description of its own in each language", () => {
    const descriptions = metas.map(({ description }) => description);

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it.each(metas)(
    "keeps the $page description in $lang between 120 and 160 characters",
    ({ description }) => {
      expect([...description].length).toBeGreaterThanOrEqual(120);
      expect([...description].length).toBeLessThanOrEqual(160);
    },
  );
});
