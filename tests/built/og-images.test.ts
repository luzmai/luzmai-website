import { join } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { builtPages, dist } from "./dist";

/*
 * The Open Graph images (src/pages/og/[image].png.ts): one per indexable page and language, a PNG
 * of 1200 × 630, and every page that links one links a file the build made.
 */
const images = ["home", "business", "assistant", "about"].flatMap((page) =>
  ["es", "en"].map((lang) => `og/${page}-${lang}.png`),
);

const linked = builtPages().flatMap(({ path, html }) => {
  const url = /<meta property="og:image" content="([^"]*)"/.exec(html)?.[1];
  return url ? [{ path, url }] : [];
});

describe("Open Graph images", () => {
  it.each(images)("builds %s as a 1200 × 630 PNG", async (image) => {
    const { format, width, height } = await sharp(join(dist, image)).metadata();

    expect({ format, width, height }).toEqual({
      format: "png",
      width: 1200,
      height: 630,
    });
  });

  it("is linked by every indexable page and the home page's alias", () => {
    expect(linked.map(({ path }) => path).sort()).toEqual(
      [
        "/",
        "/about",
        "/assistant",
        "/business",
        "/en",
        "/en/about",
        "/en/assistant",
        "/en/business",
        "/home",
      ].sort(),
    );
  });

  it.each(linked)("links $path to an image the build made", ({ url }) => {
    expect(url).toMatch(/^https:\/\/luzmai\.com\/og\/[a-z]+-(es|en)\.png$/);
    expect(images).toContain(url.slice("https://luzmai.com/".length));
  });
});
