import { describe, expect, it } from "vitest";
import home from "../../src/i18n/pages/home";
import type { Lang } from "../../src/i18n/routing";
import plans, { planNames } from "../../src/i18n/sections/plans";
import { readDist } from "./dist";

/*
 * The home hero's title is three fixed lines: one block span each, a plain space between them and
 * no <br>, so a screen reader reads one sentence. Beside it, the "Funciona con" row is a list named
 * by its label. The plans band, on Home and Business, carries the carousel's controls and labels for
 * the widths below lg, and starts on the featured plan (Plus).
 */
const homes: [string, Lang][] = [
  ["index.html", "es"],
  ["en.html", "en"],
];
const withPlans: [string, Lang][] = [
  ...homes,
  ["business.html", "es"],
  ["en/business.html", "en"],
];

const h1 = (html: string) =>
  /<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1] ?? "";
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const attribute = (tag: string, name: string) =>
  new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];

describe("the home hero's title", () => {
  it.each(homes)("is three line spans on %s", (page, lang) => {
    const inner = h1(readDist(page));
    const lines = [
      ...inner.matchAll(/<span class="block">([^<]*)<\/span>/g),
    ].map(([, line]) => line);

    expect(lines).toEqual(home[lang].hero.title);
  });

  it.each(homes)("has no line break element on %s", (page) => {
    expect(h1(readDist(page))).not.toMatch(/<br/);
  });

  it.each(homes)("reads as one sentence on %s", (page, lang) => {
    expect(text(h1(readDist(page)))).toBe(home[lang].hero.title.join(" "));
  });
});

/** The items of the hero's works-with list, found by its label. */
const worksWith = (html: string, lang: Lang) => {
  const list = new RegExp(
    `<ul aria-label="${home[lang].hero.worksWith.label}"[^>]*>([\\s\\S]*?)</ul>`,
  ).exec(html)?.[1];
  return [...(list ?? "").matchAll(/<li>([^<]*)<\/li>/g)].map(
    ([, item]) => item,
  );
};

describe("the home hero's works-with row", () => {
  it.each(homes)("lists the tools under its label on %s", (page, lang) => {
    expect(worksWith(readDist(page), lang)).toEqual(
      home[lang].hero.worksWith.tools,
    );
  });

  it.each(homes)("names no Meta product on %s", (page, lang) => {
    expect(worksWith(readDist(page), lang).join(" ")).not.toMatch(
      /whatsapp|instagram|messenger|facebook|meta/i,
    );
  });
});

describe("the plans carousel", () => {
  const tags = (html: string, hook: string) =>
    html.match(new RegExp(`<[a-z]+\\b[^>]*\\b${hook}(?![\\w-])[^>]*>`, "g")) ??
    [];

  it.each(withPlans)("starts on the featured plan on %s", (page) => {
    const [track] = tags(readDist(page), "data-plans-track");

    expect(attribute(track ?? "", "data-start")).toBe("1");
  });

  it.each(withPlans)(
    "names its previous and next buttons on %s",
    (page, lang) => {
      const steps = tags(readDist(page), "data-plans-step").map((tag) =>
        attribute(tag, "aria-label"),
      );

      expect(steps).toEqual([
        plans[lang].carousel.previous,
        plans[lang].carousel.next,
      ]);
    },
  );

  it.each(withPlans)(
    "has one named dot per plan, with its position, on %s",
    (page, lang) => {
      const names = Object.values(planNames);
      const dots = tags(readDist(page), "data-plans-dot").map((tag) => ({
        label: attribute(tag, "aria-label"),
        current: attribute(tag, "aria-current"),
        position: attribute(tag, "data-position"),
      }));

      expect(dots).toEqual(
        names.map((name, index) => ({
          label: plans[lang].carousel.show(name),
          current: String(index === 1),
          position: plans[lang].carousel.position(index + 1, names.length),
        })),
      );
    },
  );

  it.each(withPlans)("has a polite live region on %s", (page) => {
    const [status] = tags(readDist(page), "data-plans-status");

    expect(attribute(status ?? "", "aria-live")).toBe("polite");
  });

  it.each(withPlans)("names its region and role on %s", (page, lang) => {
    const [root] = tags(readDist(page), "data-plans");

    expect({
      label: attribute(root ?? "", "data-label"),
      role: attribute(root ?? "", "data-role-description"),
    }).toEqual({
      label: plans[lang].eyebrow,
      role: plans[lang].carousel.roleDescription,
    });
  });
});
