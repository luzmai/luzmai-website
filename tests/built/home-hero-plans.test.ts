import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import home from "../../src/i18n/pages/home";
import type { Lang } from "../../src/i18n/routing";
import plans, { planNames } from "../../src/i18n/sections/plans";
import { dist, readDist } from "./dist";

/*
 * The home hero's title is three fixed lines: one block span each, a plain space between them and
 * no <br>, so a screen reader reads one sentence. Its lead is one sentence in one paragraph, at the
 * lead size. The hero names no tool and no Meta network. The plans band, on Home and Business, carries the carousel's controls and labels for
 * the widths below lg, and starts on the featured plan (Plus).
 *
 * CI has no browser, so what these pages do (three lines at every width, a centered card, the
 * controls) is measured in the pull request that changes them. The guards at the end fail when a
 * piece that behaviour rests on is removed: the hero's container and the cqi size, the snap
 * classes and their CSS, and the carousel's script.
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

/** The hero's lead: the first paragraph after the title, with Astro's escaped apostrophe read back. */
const lead = (html: string) =>
  (/<\/h1>[\s\S]*?<p\b[^>]*>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? "").replaceAll(
    "&#39;",
    "'",
  );

/** The class names of the lead's paragraph. */
const leadClasses = (html: string) => {
  const tag = /<\/h1>[\s\S]*?(<p\b[^>]*>)/.exec(html)?.[1] ?? "";
  return (/\bclass="([^"]*)"/.exec(tag)?.[1] ?? "").split(/\s+/);
};

describe("the home hero's lead", () => {
  it.each(homes)(
    "is its one sentence, with no element inside, on %s",
    (page, lang) => {
      expect(lead(readDist(page)).trim()).toBe(home[lang].hero.lead);
    },
  );

  it.each(homes)("is set at the lead size on %s", (page) => {
    expect(leadClasses(readDist(page))).toContain("text-lead");
  });

  it.each(homes)(
    "avoids a lone last word, with balance where pretty is unsupported, on %s",
    (page) => {
      const names = leadClasses(readDist(page));

      expect(
        ["text-pretty", "not-supports-[text-wrap:pretty]:text-balance"].every(
          (name) => names.includes(name),
        ),
      ).toBe(true);
    },
  );
});

/** The hero: the page's first section, which holds the title, with its markup and no script. */
const hero = (html: string) =>
  (
    /<section\b[^>]*>(?:(?!<\/section>)[\s\S])*?<h1\b[\s\S]*?<\/section>/.exec(
      html,
    )?.[0] ?? ""
  ).replace(/<script\b[\s\S]*?<\/script>/g, "");

/*
 * A tool is named in a "works with" claim only after a working recipe against the production API
 * (docs/claims-and-words.md, rule 19). None is verified, so the hero names none
 * (docs/launch-check.md).
 */
describe("the home hero's claims", () => {
  it.each(homes)("names no tool that calls the operations on %s", (page) => {
    expect(hero(readDist(page))).not.toMatch(/manychat|n8n|\bmake\b/i);
  });

  it.each(homes)("has no works-with list on %s", (page) => {
    const section = hero(readDist(page));

    expect({
      label: /funciona con|works with/i.test(section),
      list: /<[uo]l\b/.test(section),
    }).toEqual({ label: false, list: false });
  });

  it.each(homes)("names no Meta product on %s", (page) => {
    expect(hero(readDist(page))).not.toMatch(
      /whatsapp|instagram|messenger|facebook|\bmeta\b/i,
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

/** Every stylesheet of the build, as one text. */
const css = () => {
  const assets = join(dist, "_astro");
  return readdirSync(assets)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(assets, file), "utf8"))
    .join("\n");
};

/** The classes of the first tag that carries `hook`. */
const classesOf = (html: string, hook: string) =>
  (
    new RegExp(`<[a-z]+\\b[^>]*\\b${hook}(?![\\w-])[^>]*>`).exec(html)?.[0] ??
    ""
  )
    .match(/\bclass="([^"]*)"/)?.[1]
    ?.split(/\s+/) ?? [];

describe("guards for what CI cannot see", () => {
  it.each(homes)("keeps the hero title's column a container on %s", (page) => {
    const column =
      /<div class="([^"]*)">\s*<h1 class="[^"]*\btext-display-lines\b/.exec(
        readDist(page),
      )?.[1];

    expect(column?.split(/\s+/)).toContain("@container");
  });

  it("keeps the container and the title's size in the CSS", () => {
    const styles = css();

    expect({
      container: /\.\\@container\{container-type:inline-size\}/.test(styles),
      size: /--text-display-lines:min\(var\(--text-display\),\s*100cqi\s*\/\s*[\d.]+\)/.test(
        styles,
      ),
      utility:
        /\.text-display-lines\{font-size:var\(--text-display-lines\)/.test(
          styles,
        ),
    }).toEqual({ container: true, size: true, utility: true });
  });

  it.each(withPlans)("keeps the snap classes on the row on %s", (page) => {
    expect(classesOf(readDist(page), "data-plans-track")).toEqual(
      expect.arrayContaining([
        "max-lg:flex",
        "max-lg:overflow-x-auto",
        "max-lg:snap-x",
        "max-lg:snap-mandatory",
        "max-lg:*:snap-center",
        "max-lg:*:snap-always",
        "max-lg:data-moving:*:snap-normal",
      ]),
    );
  });

  it("keeps the snap rules in the CSS", () => {
    const styles = css();

    expect({
      type: styles.includes(
        "scroll-snap-type:x var(--tw-scroll-snap-strictness)",
      ),
      mandatory: styles.includes("--tw-scroll-snap-strictness:mandatory"),
      align: styles.includes("scroll-snap-align:center"),
      always: styles.includes("scroll-snap-stop:always"),
    }).toEqual({ type: true, mandatory: true, align: true, always: true });
  });

  it.each(withPlans)("ships the carousel's script on %s", (page) => {
    const scripts = [
      ...readDist(page).matchAll(/<script type="module">([\s\S]*?)<\/script>/g),
    ].map(([, body]) => body ?? "");
    const carousel = scripts.find((body) =>
      body.includes("[data-plans-track]"),
    );

    expect({
      found: carousel !== undefined,
      centers: carousel?.includes("scrollTo") ?? false,
      ready: carousel?.includes("data-ready") ?? false,
      fragment: carousel?.includes("scrollIntoView") ?? false,
    }).toEqual({ found: true, centers: true, ready: true, fragment: true });
  });

  /** Sign-up opens with the plan the person chose; the other "Probar Luzmai" buttons name none. */
  it.each(withPlans)(
    "links each plan's button to its sign-up on %s",
    (page) => {
      const html = readDist(page);
      const band = html.slice(html.indexOf("data-plans-track"));
      const hrefs = [
        ...band.matchAll(/href="(https:\/\/app\.luzmai\.com\/sign-up[^"]*)"/g),
      ].map(([, href]) => href);

      expect(hrefs.slice(0, 2)).toEqual([
        "https://app.luzmai.com/sign-up?plan=basic",
        "https://app.luzmai.com/sign-up?plan=plus",
      ]);
    },
  );

  it.each(withPlans)("names no plan outside the plans band on %s", (page) => {
    const html = readDist(page);
    const before = html.slice(0, html.indexOf("data-plans-track"));

    expect(before).not.toMatch(/sign-up\?plan=/);
  });

  it.each(withPlans)(
    "sets the plans' lists at 14 px and Premium's pill at 11 px on %s",
    (page) => {
      const html = readDist(page);
      const band = html.slice(html.indexOf("data-plans-track"));
      const cards = [...band.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(
        ([card]) => card,
      );

      expect({
        lists: cards.map((card) =>
          /<ul class="([^"]*)"/.exec(card)?.[1]?.includes("text-small"),
        ),
        premiumPill: /rounded-full[^"]*\btext-label-sm\b/.test(cards[2] ?? ""),
      }).toEqual({ lists: [true, true, undefined], premiumPill: true });
    },
  );
});
