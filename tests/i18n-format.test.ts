import { describe, expect, it } from "vitest";
import { formatDate, formatPrice } from "../src/i18n/format";

// es-CR groups thousands with a no-break space.
const NBSP = " ";

describe("formatPrice", () => {
  it.each([
    [29, "es", "US$29"],
    [29, "en", "US$29"],
    [32.77, "es", "US$32,77"],
    [32.77, "en", "US$32.77"],
    [5.6, "es", "US$5,60"],
    [5.6, "en", "US$5.60"],
    [1234.5, "es", `US$1${NBSP}234,50`],
    [1234.5, "en", "US$1,234.50"],
  ] as const)("writes %s in %s as %s", (amount, lang, expected) => {
    expect(formatPrice(amount, lang)).toBe(expected);
  });
});

describe("formatDate", () => {
  it.each([
    ["es", "4 de diciembre de 2026"],
    ["en", "December 4, 2026"],
  ] as const)("writes a date in %s as %s", (lang, expected) => {
    const date = new Date("2026-12-04T15:00:00Z");

    expect(formatDate(date, lang)).toBe(expected);
  });

  it("reads the date on Costa Rica's clock, not UTC's", () => {
    // 03:00 UTC on 5 December is still 21:00 on 4 December in Costa Rica (UTC-6).
    const date = new Date("2026-12-05T03:00:00Z");

    expect(formatDate(date, "en")).toBe("December 4, 2026");
  });

  it("takes the fields it is given", () => {
    const date = new Date("2026-12-04T15:00:00Z");

    expect(
      formatDate(date, "es", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    ).toBe("vie, 4 dic");
  });
});
