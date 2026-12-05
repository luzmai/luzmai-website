/*
 * The Open Graph images, one per indexable page and language, drawn at build time:
 * /og/<page>-<lang>.png, 1200 × 630. Navy, as the footer: the logo in rose, the page's label in
 * mist, and its headline in paper, in Inter Tight. The colors are the tokens' (src/seo/colors.ts),
 * the words the page's own (src/seo/og.ts), and the logo is design/assets/logo-rose.svg.
 *
 * satori lays the text out and draws every glyph as a path from the font file itself; sharp turns
 * that SVG into a PNG. Text inside an SVG for sharp alone would be drawn by the system's font
 * stack: sharp's FreeType cannot read WOFF2, and on macOS its Pango ignores a font file and asks
 * CoreText, so the same build would draw a different font on each machine. Paths make the image
 * the same wherever it is built.
 */
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { experimental_getFontFileURL, fontData } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import logo from "../../../design/assets/logo-rose.svg?raw";
import { langs } from "../../i18n/routing";
import { tokenColor } from "../../seo/colors";
import { ogCard, ogImageSize, ogPages } from "../../seo/og";

export const getStaticPaths = (() =>
  ogPages.flatMap((page) =>
    langs.map((lang) => ({
      params: { image: `${page}-${lang}` },
      props: { page, lang },
    })),
  )) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

// The logo's own proportions (its viewBox, 112 × 33), 64 px high.
const logoSize = { width: Math.round((64 * 112) / 33), height: 64 };
const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

async function interTight(weight: 300 | 500, url: URL) {
  const file = fontData["--font-inter-tight"]
    ?.find((face) => face.weight === String(weight))
    ?.src.find((source) => source.format === "woff");
  if (!file) throw new Error(`No Inter Tight ${weight} WOFF in the Fonts API`);
  const response = await fetch(experimental_getFontFileURL(file.url, url));
  if (!response.ok)
    throw new Error(`Inter Tight ${weight}: ${response.status}`);
  return {
    name: "Inter Tight",
    data: await response.arrayBuffer(),
    weight,
    style: "normal" as const,
  };
}

export const GET: APIRoute<Props> = async ({ props, url }) => {
  const { eyebrow, headline } = ogCard(props.page, props.lang);
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          // satori sizes a box without its padding by default, which would push the headline off
          // the bottom of the image.
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: tokenColor("navy"),
          fontFamily: "Inter Tight",
        },
        children: [
          {
            type: "img",
            props: { src: logoSrc, ...logoSize },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: 28,
                width: 960,
              },
              children: [
                eyebrow && {
                  type: "div",
                  props: {
                    style: {
                      color: tokenColor("mist"),
                      fontSize: 26,
                      fontWeight: 500,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    },
                    children: eyebrow,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      color: tokenColor("paper"),
                      fontSize: 76,
                      fontWeight: 300,
                      lineHeight: 1.05,
                      letterSpacing: "-0.025em",
                    },
                    children: headline,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      ...ogImageSize,
      fonts: await Promise.all([interTight(300, url), interTight(500, url)]),
    },
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
