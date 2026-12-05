import { describe, expect, it } from "vitest";
import { langFromPath, localizePath, pagePath } from "../src/i18n/routing";
import { localizedLinks } from "../src/i18n/ui";

describe("pagePath", () => {
  it.each([
    ["/", "/"],
    ["/index.html", "/"],
    ["/en", "/en"],
    ["/en.html", "/en"],
    ["/en/", "/en"],
    ["/en/index.html", "/en"],
    ["/about.html", "/about"],
    ["/en/business/", "/en/business"],
  ])("writes %s as %s", (pathname, expected) => {
    expect(pagePath(pathname)).toBe(expected);
  });
});

describe("langFromPath", () => {
  it.each([
    ["/", "es"],
    ["/index.html", "es"],
    ["/business", "es"],
    ["/styleguide", "es"],
    ["/en", "en"],
    ["/en.html", "en"],
    ["/en/", "en"],
    ["/en/business", "en"],
    ["/en/404.html", "en"],
    // A Spanish path that only starts with the letters "en" stays Spanish.
    ["/entrar", "es"],
    ["/english", "es"],
  ] as const)("reads %s as %s", (pathname, expected) => {
    expect(langFromPath(pathname)).toBe(expected);
  });
});

describe("localizePath", () => {
  it.each([
    ["/", "en", "/en"],
    ["/", "es", "/"],
    ["/en", "es", "/"],
    ["/en", "en", "/en"],
    ["/business", "en", "/en/business"],
    ["/en/business", "es", "/business"],
    ["/en/about", "en", "/en/about"],
    ["/about/", "en", "/en/about"],
    ["/en/assistant/", "es", "/assistant"],
    ["/index.html", "en", "/en"],
    ["/en.html", "es", "/"],
    ["/about.html", "en", "/en/about"],
    ["/en/business/plans", "es", "/business/plans"],
  ] as const)("takes %s to %s as %s", (pathname, lang, expected) => {
    expect(localizePath(pathname, lang)).toBe(expected);
  });

  it.each([
    "/",
    "/en",
    "/business",
    "/en/about",
    "/index.html",
    "/en.html",
    "/about/",
  ])("writes no path with a trailing slash, from %s", (pathname) => {
    const results = [
      localizePath(pathname, "es"),
      localizePath(pathname, "en"),
    ];

    expect(
      results.filter((path) => path !== "/" && path.endsWith("/")),
    ).toEqual([]);
  });
});

describe("localizedLinks", () => {
  it("links Spanish pages to the root paths", () => {
    const links = localizedLinks("es");

    expect(links).toMatchObject({
      home: "/",
      business: "/business",
      assistant: "/assistant",
      plans: "/#planes",
      about: "/about",
    });
  });

  it("links English pages to the paths under /en", () => {
    const links = localizedLinks("en");

    expect(links).toMatchObject({
      home: "/en",
      business: "/en/business",
      assistant: "/en/assistant",
      plans: "/en#plans",
      about: "/en/about",
    });
  });

  it("keeps sign-in, support, and the legal texts at one address in both languages", () => {
    const pick = ({
      signIn,
      terms,
      privacy,
      subprocessors,
      support,
    }: ReturnType<typeof localizedLinks>) => ({
      signIn,
      terms,
      privacy,
      subprocessors,
      support,
    });

    expect(pick(localizedLinks("en"))).toEqual(pick(localizedLinks("es")));
  });
});
