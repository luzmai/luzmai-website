import { describe, expect, it } from "vitest";
import { readDist } from "./dist";

/*
 * The order of the header (Header.astro), read from the built pages. From lg: the logo, the
 * navigation, then the language switch, "Iniciar sesión" and "Probar Luzmai". On a phone the
 * switch sits beside the logo in the menu's top row, and the menu panel opens with "Probar Luzmai"
 * and "Iniciar sesión", then the navigation. Focus follows the source, so the source holds the
 * order a person reads.
 */
const pages = {
  es: ["index.html", "about.html", "business.html", "assistant.html"],
  en: ["en.html", "en/about.html", "en/business.html", "en/assistant.html"],
};
const words = {
  es: { logo: "Luzmai, inicio", plans: "Precios" },
  en: { logo: "Luzmai, home", plans: "Pricing" },
};
const signUp = 'href="https://app.luzmai.com/sign-up"';
const signIn = 'href="https://app.luzmai.com"';

const headerOf = (html: string) =>
  /<header\b[\s\S]*?<\/header>/.exec(html)?.[0] ?? "";

/**
 * Where each part first appears in the text: a tag, an attribute or a data- mark as written, or a
 * word as a link's text.
 */
const positions = (text: string, parts: string[]) =>
  parts.map((part) =>
    part.startsWith("<") || part.includes("=") || part.startsWith("data-")
      ? text.indexOf(part)
      : text.search(new RegExp(`>\\s*${part}\\b`)),
  );

/** True when every part is found, each after the one before. */
const inOrder = (at: number[]) =>
  at.every((position, i) => position > -1 && position > (at[i - 1] ?? -1));

/** The class lists of the header's language switches, in source order. */
const switchClasses = (header: string) =>
  [...header.matchAll(/<a\b[^>]*\bdata-lang-switch\b[^>]*>/g)].map(([tag]) =>
    (/\bclass="([^"]*)"/.exec(tag)?.[1] ?? "").split(/\s+/),
  );

/** The class lists of the header's buttons, the links drawn by Button, in source order. */
const buttonClasses = (header: string) =>
  [...header.matchAll(/<a\b[^>]*\bclass="([^"]*\bmin-h-1[02]\b[^"]*)"/g)]
    .map(([, names = ""]) => names.split(/\s+/))
    .filter((names) => names.includes("justify-center"));

/** A type size of the scale, with or without variants. */
const typeSize = /^(?:[\w-]+:)*text-(?:body|small|label|label-sm|lead)$/;

/** A display utility, with or without variants: "max-lg:in-data-menu-open:inline-flex". */
const display =
  /^(?:[\w-]+:)*(?:hidden|block|inline|inline-block|flex|inline-flex|grid|contents)$/;

describe.each(["es", "en"] as const)("the header in %s", (lang) => {
  const { logo, plans } = words[lang];

  it.each(pages[lang])(
    "puts the phone's language switch right after the logo on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const logoEnd = header.indexOf(
        "</a>",
        header.indexOf(`aria-label="${logo}"`),
      );

      expect(header.slice(logoEnd)).toMatch(
        /^<\/a>\s*<a\b[^>]*\bdata-lang-switch\b/,
      );
    },
  );

  it.each(pages[lang])(
    "lifts the logo inside its link, which stays where it is, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const [link = "", lifted = ""] =
        new RegExp(
          `<a\\b[^>]*aria-label="${logo}"[^>]*>\\s*(<[^>]*\\bdata-logo-lift\\b[^>]*>)\\s*<svg\\b`,
        ).exec(header) ?? [];
      const classOf = (tag: string) =>
        (/\bclass="([^"]*)"/.exec(tag)?.[1] ?? "").split(/\s+/);

      expect({
        lifted: classOf(lifted).filter((name) => name.includes("translate")),
        link: classOf(link.slice(0, link.indexOf(">") + 1)).filter((name) =>
          name.includes("translate"),
        ),
      }).toEqual({ lifted: ["-translate-y-1/7"], link: [] });
    },
  );

  it.each(pages[lang])(
    "keeps the phone's language switch hidden from lg on %s",
    (page) => {
      const [phone = []] = switchClasses(headerOf(readDist(page)));

      expect({
        first: phone[0],
        shown: phone.filter(
          (name) =>
            display.test(name) &&
            name !== "hidden" &&
            !name.startsWith("max-lg:"),
        ),
      }).toEqual({ first: "hidden", shown: [] });
    },
  );

  it.each(pages[lang])(
    "puts the wide row's language switch in the group shown only from lg on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const wide = header.indexOf(
        "data-lang-switch",
        header.indexOf("data-lang-switch") + 1,
      );
      const group =
        header
          .slice(0, wide)
          .match(/<div\b[^>]*>/g)
          ?.at(-1) ?? "";
      const groupClass = (/\bclass="([^"]*)"/.exec(group)?.[1] ?? "").split(
        /\s+/,
      );
      const [, own = []] = switchClasses(header);

      expect({
        group: ["hidden", "lg:flex"].every((name) => groupClass.includes(name)),
        ownHidden: own.some((name) => /(?:^|:)hidden$/.test(name)),
      }).toEqual({ group: true, ownHidden: false });
    },
  );

  it.each(pages[lang])(
    "opens the phone's menu with the buttons, then the navigation, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const panel = header.slice(header.indexOf('id="site-menu"'));

      expect(
        inOrder(
          positions(panel, [
            signUp,
            signIn,
            "<ul",
            "Luzmai Business",
            "Luzmai Assistant",
            plans,
          ]),
        ),
      ).toBe(true);
    },
  );

  it.each(pages[lang])(
    "lists both products as rows of the menu, before the Productos dropdown, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const list = header.slice(
        header.indexOf("<ul", header.indexOf('id="site-menu"')),
      );

      expect(
        inOrder(
          positions(list, [
            "Luzmai Business",
            "Luzmai Assistant",
            'id="products-menu"',
          ]),
        ),
      ).toBe(true);
    },
  );

  it.each(pages[lang])(
    "ends the wide row with the language switch, sign-in, then the call to try Luzmai, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const afterNav = header.slice(header.lastIndexOf("</ul>"));

      expect(
        inOrder(positions(afterNav, ["data-lang-switch", signIn, signUp])),
      ).toBe(true);
    },
  );

  it.each(pages[lang])(
    "sets the label of the bar's three buttons at the small size, and the menu's wide one at the body size, on %s",
    (page) => {
      const sizes = buttonClasses(headerOf(readDist(page))).map((names) => ({
        height: names.find((name) => /^min-h-1[02]$/.test(name)),
        type: names.filter((name) => typeSize.test(name)),
        target: names.includes("after:-inset-y-0.5"),
        caps: names.includes("uppercase"),
      }));
      const small = {
        height: "min-h-10",
        type: ["text-small"],
        target: true,
        caps: false,
      };

      expect(sizes).toEqual([
        small,
        { height: "min-h-12", type: ["text-body"], target: false, caps: false },
        small,
        small,
      ]);
    },
  );

  it.each(pages[lang])(
    "keeps the wide row's language switch 12 px further from the buttons than they are from each other, and the phone's with no margin, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const wide = header.indexOf(
        "data-lang-switch",
        header.indexOf("data-lang-switch") + 1,
      );
      const group =
        header
          .slice(0, wide)
          .match(/<div\b[^>]*>/g)
          ?.at(-1) ?? "";
      const margin = /^(?:[\w-]+:)*-?m[trblxyse]?-/;
      const [phone = [], own = []] = switchClasses(header);

      expect({
        gap: /\bclass="[^"]*\bgap-3\b/.test(group),
        phone: phone.filter((name) => margin.test(name)),
        own: own.filter((name) => margin.test(name)),
      }).toEqual({ gap: true, phone: [], own: ["mr-3"] });
    },
  );

  it.each(pages[lang])(
    "bridges the gap between Productos and its panel, so the pointer never leaves the item on the way down, on %s",
    (page) => {
      const header = headerOf(readDist(page));
      const panel = /<ul\b[^>]*\bid="products-menu"[^>]*>/.exec(header)?.[0];
      const names = (/\bclass="([^"]*)"/.exec(panel ?? "")?.[1] ?? "").split(
        /\s+/,
      );

      expect(
        [
          "top-full",
          "mt-1",
          "before:absolute",
          "before:inset-x-0",
          "before:-top-1.25",
          "before:h-1.25",
        ].filter((name) => !names.includes(name)),
      ).toEqual([]);
    },
  );

  /*
   * What a built page can hold of the pointer opening "Productos": that the pieces are in the
   * script, each where it belongs. Whether the menu opens, stays and closes is behaviour, and it
   * is measured in a browser for the pull request that changes it, not here: CI has no browser.
   * The script is read as the build minifies it, so the patterns allow either comparison.
   */
  it.each(pages[lang])(
    "asks whether the device hovers on the way in only, takes a mouse alone, and closes 150 ms after it leaves, on %s",
    (page) => {
      const html = readDist(page);
      const script =
        [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
          .map(([, code = ""]) => code)
          .find((code) => code.includes("data-site-header")) ?? "";
      const leaveAt = script.indexOf("pointerleave");
      const enter = script.slice(script.indexOf("pointerenter"), leaveAt);
      const leave =
        /^pointerleave[\s\S]*?setTimeout\([\s\S]*?,\s*150\)/.exec(
          script.slice(leaveAt),
        )?.[0] ?? "";
      const mouse = /pointerType\s*[!=]==\s*[`"']mouse[`"']/;
      const hovers =
        /(\w+)\s*=\s*window\.matchMedia\([`"']\(hover: hover\) and \(pointer: fine\)[`"']\)/.exec(
          script,
        )?.[1] ?? "no media query";

      expect({
        enterMouse: mouse.test(enter),
        enterHovers: enter.includes(`${hovers}.matches`),
        enterCancelsClose: enter.includes("clearTimeout"),
        leaveMouse: mouse.test(leave),
        leaveHovers: leave.includes(`${hovers}.matches`),
        leaveKeepsFocusInPanel: leave.includes(":focus-visible"),
        reflexClick: /timeStamp\s*-\s*\w+\s*<\s*400\b/.test(script),
      }).toEqual({
        enterMouse: true,
        enterHovers: true,
        enterCancelsClose: true,
        leaveMouse: true,
        leaveHovers: false,
        leaveKeepsFocusInPanel: true,
        reflexClick: true,
      });
    },
  );

  it.each(pages[lang])("names the link to the plans on %s", (page) => {
    const header = headerOf(readDist(page));

    expect(header).toMatch(new RegExp(`#[a-z]+"[^>]*>\\s*${plans}\\s*<`));
  });
});
