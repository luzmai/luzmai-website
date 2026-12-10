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
      }).toEqual({ lifted: ["-translate-y-1/16"], link: [] });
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

  it.each(pages[lang])("names the link to the plans on %s", (page) => {
    const header = headerOf(readDist(page));

    expect(header).toMatch(new RegExp(`#[a-z]+"[^>]*>\\s*${plans}\\s*<`));
  });
});
