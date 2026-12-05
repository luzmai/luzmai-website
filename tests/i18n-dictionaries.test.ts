import { describe, expect, it } from "vitest";
import { langs } from "../src/i18n/routing";
import { languageNames, plansAnchor, ui } from "../src/i18n/ui";

/*
 * The types already make `en` hold Spanish's keys. This checks the same at run time, and deeper:
 * nested objects, the length of lists, and that no string is empty. Every page dictionary in
 * src/i18n/pages is read, so a new page is checked without being added here.
 */
const pages = import.meta.glob<{ default: Record<string, unknown> }>(
  "../src/i18n/pages/*.ts",
  { eager: true },
);

/** Every path in a value, with the length of each list, and " (empty)" after an empty string. */
function shape(value: unknown, at = ""): string[] {
  if (Array.isArray(value)) {
    return [
      `${at}[${value.length}]`,
      ...value.flatMap((item, index) => shape(item, `${at}[${index}]`)),
    ];
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, item]) =>
      shape(item, `${at}.${key}`),
    );
  }
  if (typeof value === "string" && value.trim() === "")
    return [`${at} (empty)`];
  return [at];
}

/** The shape a dictionary must have: Spanish's, with no empty string in it. */
const expected = (source: unknown) =>
  shape(source).map((path) => path.replace(" (empty)", ""));

describe("ui", () => {
  it.each(langs)("holds the same keys in %s as in Spanish", (lang) => {
    expect(shape(ui[lang])).toEqual(expected(ui.es));
  });

  it("names every language", () => {
    expect(Object.keys(languageNames).sort()).toEqual([...langs].sort());
  });

  it("has a plans anchor for every language", () => {
    expect(Object.keys(plansAnchor).sort()).toEqual([...langs].sort());
  });
});

describe("page dictionaries", () => {
  it("finds at least the home page", () => {
    expect(Object.keys(pages)).toContain("../src/i18n/pages/home.ts");
  });

  describe.each(Object.entries(pages))("%s", (_file, module) => {
    it("has exactly the site's languages", () => {
      expect(Object.keys(module.default).sort()).toEqual([...langs].sort());
    });

    it.each(langs)(
      "holds the same keys, lists, and no empty string in %s",
      (lang) => {
        expect(shape(module.default[lang])).toEqual(
          expected(module.default.es),
        );
      },
    );
  });
});
