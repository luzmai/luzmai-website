/*
 * The Open Graph images, one per indexable page and language, drawn at build time:
 * /og/<page>-<lang>.png. The words are the page's own (src/seo/og.ts), the drawing is
 * src/seo/og-image.ts, and the font files are Inter Tight's WOFF from the Fonts API: satori reads
 * WOFF, not WOFF2.
 */
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { experimental_getFontFileURL, fontData } from "astro:assets";
import { langs } from "../../i18n/routing";
import { ogCard, ogPages } from "../../seo/og";
import { drawOgImage } from "../../seo/og-image";

export const getStaticPaths = (() =>
  ogPages.flatMap((page) =>
    langs.map((lang) => ({
      params: { image: `${page}-${lang}` },
      props: { page, lang },
    })),
  )) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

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
  const png = await drawOgImage({
    name: `${props.page}-${props.lang}`,
    ...ogCard(props.page, props.lang),
    fonts: await Promise.all([interTight(300, url), interTight(500, url)]),
  });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
