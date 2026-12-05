import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const foundations = readFileSync(
  new URL("../design/canvas/Foundations.dc.html", import.meta.url),
  "utf8",
);
const tokens = readFileSync(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);

// Fundamentos lists its palette as `colors: [{ name: '…', hex: '#RRGGBB', token: '--name', … }]`.
// The token `--ink` is the Tailwind theme variable `--color-ink`.
const colorsArray = /colors:\s*\[([\s\S]*?)\]/.exec(foundations)?.[1] ?? "";
const paletteEntries = colorsArray.match(/token:\s*'--/g)?.length ?? 0;
const palette = new Map(
  [
    ...colorsArray.matchAll(
      /hex:\s*'(#[0-9a-fA-F]{6})',\s*token:\s*'--([a-z-]+)'/g,
    ),
  ].map(([, hex, name]) => [`--color-${name}`, hex.toLowerCase()]),
);

// Every color declaration, whatever its value, so a value that is not a hex fails instead of
// being skipped. `--color-*: initial` is the reset, not a color.
const colorDeclarations = [
  ...tokens.matchAll(/(--color-[^:*]+):\s*([^;]+);/g),
].map(([, name, value]) => ({ name, value: value.trim() }));

describe("design tokens", () => {
  it("reads every color in the Fundamentos palette", () => {
    expect(paletteEntries).toBeGreaterThan(0);
    expect(palette.size).toBe(paletteEntries);
  });

  it("declares every color token as a 6-digit hex", () => {
    const notHex = colorDeclarations.filter(
      ({ value }) => !/^#[0-9a-fA-F]{6}$/.test(value),
    );

    expect(notHex).toEqual([]);
  });

  it("gives every Fundamentos color the same value in the tokens", () => {
    const colorTokens = Object.fromEntries(
      colorDeclarations.map(({ name, value }) => [name, value.toLowerCase()]),
    );

    expect(colorTokens).toEqual(Object.fromEntries(palette));
  });
});
