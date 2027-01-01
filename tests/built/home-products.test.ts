import { describe, expect, it } from "vitest";
import home from "../../src/i18n/pages/home";
import type { Lang } from "../../src/i18n/routing";
import plans from "../../src/i18n/sections/plans";
import { readDist } from "./dist";

/*
 * Home's products: a picture of both at work and one row for each, which is one link. And the
 * plans band's calculator, on Home and Business. CI has no browser: what the calculator does as
 * the number changes is measured in the pull request that changes it, and its rule is tested in
 * tests/plan-price.test.ts.
 */
const homes: [string, Lang, string][] = [
  ["index.html", "es", ""],
  ["en.html", "en", "/en"],
];
const withPlans: [string, Lang][] = [
  ["index.html", "es"],
  ["en.html", "en"],
  ["business.html", "es"],
  ["en/business.html", "en"],
];

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&#39;", "'")
    .replace(/[ \n]+/g, " ")
    .trim();

/** Each row, from its hook to the next one's, cut at the end of its link. */
const rows = (page: string) =>
  readDist(page)
    .split("data-product-row")
    .slice(1)
    .map((row) => row.slice(0, row.indexOf("</a>")));

describe("the home product rows", () => {
  it.each(homes)("say what each product is on %s", (page, lang) => {
    const { business, assistant } = home[lang].products;
    const statements = rows(page).map((row) =>
      plain(/<p\b[^>]*>([\s\S]*?)<\/p>/.exec(row)?.[1] ?? ""),
    );

    expect(statements).toEqual([business.statement, assistant.statement]);
  });

  it.each(homes)(
    "name each link with its product, for a list of links, on %s",
    (page, lang, prefix) => {
      const { more, about } = home[lang].products;
      const links = rows(page).map((row) => ({
        href: /<a\b[^>]*\bhref="([^"]*)"/.exec(row)?.[1],
        name: plain(
          (/<a\b[^>]*>([\s\S]*)$/.exec(row)?.[1] ?? "").replace(
            /<span aria-hidden="true"[\s\S]*$/,
            "",
          ),
        ),
      }));

      expect(links).toEqual([
        {
          href: `${prefix}/business`,
          name: `${more} ${about("Luzmai Business")}`,
        },
        {
          href: `${prefix}/assistant`,
          name: `${more} ${about("Luzmai Assistant")}`,
        },
      ]);
    },
  );
});

/** The service offers only the people a business lists (docs/claims-and-words.md, rule 16). */
describe("who Luzmai Assistant answers", () => {
  it.each(["index.html", "en.html", "assistant.html", "en/assistant.html"])(
    "is never everyone on %s",
    (page) => {
      expect(plain(readDist(page))).not.toMatch(
        /responde a todos|a todos o a|answers everyone|everyone or/i,
      );
    },
  );
});

describe("the plan calculator", () => {
  const calculator = (page: string) => {
    const html = readDist(page);
    const start = html.indexOf("data-plan-calculator");
    return html.slice(start, html.indexOf("</article>", start));
  };

  it.each(withPlans)(
    "reads as Basic's price before its script runs on %s",
    (page, lang) => {
      const text = plain(calculator(page));

      expect(text).toContain(lang === "es" ? "US$32,77" : "US$32.77");
      expect(text).toContain("US$29 + IVA");
    },
  );

  it.each(withPlans)(
    "labels its field with the question on %s",
    (page, lang) => {
      const label = /<label for="plan-people"[^>]*>([^<]*)<\/label>/.exec(
        calculator(page),
      )?.[1];

      expect(label?.trim()).toBe(plans[lang].calculator.question);
    },
  );

  it.each(withPlans)("announces the new total politely on %s", (page) => {
    expect(calculator(page)).toMatch(
      /<p\b[^>]*data-plan-status[^>]*aria-live="polite"/,
    );
  });

  it.each(withPlans)("is the only place past Basic and Plus on %s", (page) => {
    expect(readDist(page)).not.toMatch(/premium/i);
  });
});
