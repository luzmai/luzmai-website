/*
 * The palette's hex values, read from src/styles/tokens.css, for the three places a CSS variable
 * cannot reach: the theme-color meta, the web app manifest, and the Open Graph images. The tokens
 * stay the one source; nothing here retypes a color.
 */
import tokens from "../styles/tokens.css?raw";

const palette = new Map(
  [...tokens.matchAll(/--color-([a-z-]+):\s*(#[0-9a-fA-F]{6});/g)].map(
    ([, name, hex]) => [name, hex.toLowerCase()],
  ),
);

/** A palette color's hex value. A name the tokens do not hold fails the build. */
export function tokenColor(name: string): string {
  const hex = palette.get(name);
  if (!hex) throw new Error(`No color token --color-${name}`);
  return hex;
}
