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

// Fundamentos lists its palette as `{ name: '…', hex: '#RRGGBB', token: '--name', … }`.
// The token `--ink` is the Tailwind theme variable `--color-ink`.
const palette = new Map(
  [
    ...foundations.matchAll(
      /hex:\s*'(#[0-9a-fA-F]{6})',\s*token:\s*'--([a-z-]+)'/g,
    ),
  ].map(([, hex, name]) => [`--color-${name}`, hex.toLowerCase()]),
);
const colorTokens = new Map(
  [...tokens.matchAll(/(--color-[a-z-]+):\s*(#[0-9a-fA-F]{6});/g)].map(
    ([, name, hex]) => [name, hex.toLowerCase()],
  ),
);

describe("design tokens", () => {
  it("reads the palette from Fundamentos", () => {
    expect(palette.size).toBeGreaterThan(0);
  });

  it("gives every Fundamentos color the same value in the tokens", () => {
    expect(Object.fromEntries(colorTokens)).toEqual(
      Object.fromEntries(palette),
    );
  });
});
