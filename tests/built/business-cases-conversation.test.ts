import { describe, expect, it } from "vitest";
import business from "../../src/i18n/pages/business";
import type { Lang } from "../../src/i18n/routing";
import { readDist } from "./dist";

/*
 * The Business page names its two cases (a bot in the business's chat tool, or its team answering)
 * and draws an example conversation beside the flow to the three operations. Luzmai does not
 * receive WhatsApp, Instagram or Facebook messages, so those names appear in one sentence only,
 * the one that says where customers write (docs/claims-and-words.md, rules 16 and 19), and no
 * other network name appears at all.
 */
const pages: [string, Lang][] = [
  ["business.html", "es"],
  ["en/business.html", "en"],
];

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** The inside of the first <ol> marked with `hook`; these lists hold no nested <ol>. */
const list = (html: string, hook: string) =>
  new RegExp(`<ol\\b[^>]*\\b${hook}\\b[^>]*>([\\s\\S]*?)</ol>`).exec(
    html,
  )?.[1] ?? "";

/** Top-level <li> elements of a list's inside, nested lists included in their item. */
const items = (inside: string) => {
  const found: string[] = [];
  let depth = 0;
  let start = 0;
  for (const match of inside.matchAll(/<(\/?)li\b[^>]*>/g)) {
    if (match[1] === "") {
      if (depth === 0) start = match.index + match[0].length;
      depth += 1;
    } else {
      depth -= 1;
      if (depth === 0) found.push(inside.slice(start, match.index));
    }
  }
  return found;
};

const cases = (html: string) => items(list(html, "data-cases"));

const figure = (html: string) =>
  /<figure\b[^>]*>([\s\S]*?)<\/figure>/.exec(html)?.[1] ?? "";

const messages = (html: string) =>
  items(/<ol\b[^>]*>([\s\S]*)<\/ol>/.exec(figure(html))?.[1] ?? "");

describe("the two cases", () => {
  it.each(pages)("are a list of two titled items on %s", (page, lang) => {
    const titles = cases(readDist(page)).map(
      (item) => /<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(item)?.[1]?.trim() ?? "",
    );

    expect(titles).toEqual(business[lang].problem.cases.map((c) => c.title));
  });

  it.each(pages)(
    "are followed by Luzmai Assistant, soon, on %s",
    (page, lang) => {
      const html = readDist(page);
      const link = lang === "es" ? 'href="/assistant"' : 'href="/en/assistant"';

      expect([
        text(html).includes(business[lang].problem.assistant.text),
        html.includes(link),
      ]).toEqual([true, true]);
    },
  );
});

describe("the example conversation", () => {
  it.each(pages)("is a figure named by its caption on %s", (page, lang) => {
    const html = readDist(page);
    const id = /<figure\b[^>]*aria-labelledby="([^"]+)"/.exec(html)?.[1];
    const caption = new RegExp(
      `<figcaption\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)</figcaption>`,
    ).exec(html)?.[1];

    expect(text(caption ?? "")).toBe(business[lang].conversation.label);
  });

  it.each(pages)(
    "is an ordered list of messages, each opened by who says it, on %s",
    (page, lang) => {
      const copy = business[lang].conversation;
      const speakers = messages(readDist(page)).map((message) =>
        text(message).startsWith(`${copy.customer}:`)
          ? "customer"
          : text(message).startsWith(`${copy.bot}:`)
            ? "bot"
            : "nobody",
      );

      expect(speakers).toEqual([
        "customer",
        "bot",
        "customer",
        "bot",
        "customer",
        "bot",
      ]);
    },
  );

  it.each(pages)("ends with the booking confirmed on %s", (page, lang) => {
    const last = messages(readDist(page)).at(-1) ?? "";

    expect(text(last)).toContain(business[lang].conversation.confirmation);
  });
});

describe("the flow beside it", () => {
  it.each(pages)(
    "goes from the chat tool through the three operations to the agenda on %s",
    (page, lang) => {
      const copy = business[lang].chat;
      const flow = items(list(readDist(page), "data-flow"));

      expect(flow.map(text)).toEqual([
        copy.tool,
        [copy.operationsTitle, ...copy.operations].join(" "),
        copy.agenda,
      ]);
    },
  );
});

describe("the networks customers write on", () => {
  const networks = /\b(WhatsApp|Instagram|Facebook|Messenger|Meta)\b/g;

  it.each(pages)(
    "are named only where the page says customers write, on %s",
    (page, lang) => {
      const where = business[lang].problem.where;
      const html = readDist(page);
      const rest = html.split(where);

      expect([rest.length - 1, rest.join(" ").match(networks)]).toEqual([
        1,
        null,
      ]);
    },
  );
});
