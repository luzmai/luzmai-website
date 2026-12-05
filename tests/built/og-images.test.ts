import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { drawOgImage } from "../../src/seo/og-image";
import { builtPages, dist } from "./dist";

/*
 * The Open Graph images (src/pages/og/[image].png.ts): one per indexable page and language, a PNG
 * of 1200 × 630, and every page that links one links a file the build made. A headline too long
 * for the image stops the build (src/seo/og-image.ts).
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

// A WOFF the build made, as Inter Tight in both weights: enough to lay a headline out.
const woff = readdirSync(join(dist, "_astro/fonts")).find((file) =>
  file.endsWith(".woff"),
);
const font = readFileSync(join(dist, "_astro/fonts", woff ?? ""));
const fonts = ([300, 500] as const).map((weight) => ({
  name: "Inter Tight",
  data: font,
  weight,
  style: "normal" as const,
}));

describe("the Open Graph headline guard", () => {
  it("draws an image whose headline fits", async () => {
    const png = await drawOgImage({
      name: "home-es",
      headline: "Que su negocio le devuelva tiempo",
      fonts,
    });

    expect((await sharp(png).metadata()).format).toBe("png");
  });

  it("stops the build, naming the image, when the headline needs more than four lines", async () => {
    const draw = drawOgImage({
      name: "business-en",
      eyebrow: "For your business",
      headline:
        "Two products with one purpose: to give you back your time. ".repeat(3),
      fonts,
    });

    await expect(draw).rejects.toThrow(
      /^Open Graph image business-en: the headline needs \d+ lines at 76 px; at most 4 fit/,
    );
  });
});
