import { describe, expect, it } from "vitest";
import { readDist } from "./dist";

/** The visible words, without tags, scripts and styles. */
function words(page: string): string {
  return readDist(page)
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
}

function count(text: string, word: string): number {
  return text.split(word).length - 1;
}

describe("What comes later keeps its mark, and nothing else has it", () => {
  it.each([
    ["index.html", "Próximamente", 0],
    ["business.html", "Próximamente", 0],
    ["assistant.html", "Próximamente", 2],
  ])("in Spanish on %s", (page, word, times) => {
    expect(count(words(page), word)).toBe(times);
  });

  it.each(["assistant.html", "en/assistant.html"])(
    "shows no price of Luzmai Assistant on %s",
    (page) => {
      expect(words(page)).not.toMatch(/US\$|49|99/);
    },
  );
});

describe("The plans", () => {
  it.each([
    ["index.html", "Se agrega a cualquier plan.", "/assistant"],
    ["en.html", "An add-on to any plan.", "/en/assistant"],
  ])("offer Luzmai Assistant on any plan, on %s", (page, text, href) => {
    const html = readDist(page);
    const strip = html.slice(html.indexOf(text));

    expect(strip.slice(0, 1500)).toContain(`href="${href}"`);
  });
});

describe("The availability figure", () => {
  it.each([["business.html", /99,5(\u00a0|&nbsp;|&#160;|&#xA0;)%/i]])(
    "never leaves its percent sign alone on a line, on %s",
    (page, figure) => {
      expect(readDist(page)).toMatch(figure);
    },
  );
});
