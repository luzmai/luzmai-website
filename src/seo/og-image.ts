/*
 * Draws one Open Graph image, 1200 × 630. Navy, as the footer: the logo in rose, the page's label
 * in mist, and its headline in paper, in Inter Tight. The colors are the tokens'
 * (src/seo/colors.ts) and the logo is design/assets/logo-rose.svg. src/pages/og/[image].png.ts
 * gives it the words and the font files.
 *
 * satori lays the text out and draws every glyph as a path from the font file itself; sharp turns
 * that SVG into a PNG. Text inside an SVG for sharp alone would be drawn by the system's font
 * stack: sharp's FreeType cannot read WOFF2, and on macOS its Pango ignores a font file and asks
 * CoreText, so the same build would draw a different font on each machine. Paths make the image
 * the same wherever it is built.
 */
import satori, { type Font } from "satori";
import sharp from "sharp";
import logo from "../../design/assets/logo-rose.svg?raw";
import { tokenColor } from "./colors";
import { ogImageSize } from "./og";

// The logo's own proportions (its viewBox, 112 × 33), 64 px high.
const logoSize = { width: Math.round((64 * 112) / 33), height: 64 };
const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

const headlineSize = 76;
const headlineLineHeight = 1.05;
// Four lines of the headline, the label and the logo fill the image; a fifth line would run off it.
const maxHeadlineLines = 4;

interface OgImage {
  /** The image's name, page and language (business-en), for the error that stops the build. */
  name: string;
  eyebrow?: string;
  headline: string;
  fonts: Font[];
}

/**
 * The image as a PNG.
 *
 * @throws Error naming the image when its headline needs more than four lines at 76 px; the build
 *   stops rather than publish a card whose text is cut off.
 */
export async function drawOgImage({ name, eyebrow, headline, fonts }: OgImage) {
  let headlineHeight = 0;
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
                  key: "headline",
                  props: {
                    style: {
                      color: tokenColor("paper"),
                      fontSize: headlineSize,
                      fontWeight: 300,
                      lineHeight: headlineLineHeight,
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
      fonts,
      onNodeDetected: (node) => {
        if (node.key === "headline") headlineHeight = node.height;
      },
    },
  );
  const lines = Math.round(
    headlineHeight / (headlineSize * headlineLineHeight),
  );
  if (lines > maxHeadlineLines)
    throw new Error(
      `Open Graph image ${name}: the headline needs ${lines} lines at ${headlineSize} px; at most ${maxHeadlineLines} fit. Shorten it.`,
    );
  return sharp(Buffer.from(svg)).png().toBuffer();
}
