import { describe, expect, it } from "vitest";
import { langs } from "../src/i18n/routing";
import { tokenColor } from "../src/seo/colors";
import { ogCard, ogPages } from "../src/seo/og";

/*
 * The Open Graph images' text (src/pages/og/[image].png.ts) on their navy: the headline in paper,
 * the label in mist. WCAG 2.2 asks 4.5:1 of text; the images exist only as pictures, so this
 * checks the same pairs the page would.
 */
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

describe("Open Graph images", () => {
  it.each(["paper", "mist"])(
    "draws %s text on navy at 4.5:1 or more",
    (color) => {
      expect(
        contrast(tokenColor(color), tokenColor("navy")),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(ogPages.flatMap((page) => langs.map((lang) => ({ page, lang }))))(
    "gives the $page image in $lang a headline",
    ({ page, lang }) => {
      expect(ogCard(page, lang).headline.trim()).not.toBe("");
    },
  );
});
