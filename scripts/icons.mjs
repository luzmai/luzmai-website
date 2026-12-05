// Builds the raster icons from public/favicon.svg: `pnpm icons`, then commit the outputs.
// favicon.ico: one 32×32 PNG in an ICO container, transparent.
// apple-touch-icon.png (180×180), icon-192.png and icon-512.png (the web app manifest's): the
// mark centred on paper #FDFEFE with about 14 % padding.
// logo.png: the whole logo in rose from design/assets/logo-rose.svg, 600 px wide, transparent;
// the Organization's logo in the site's JSON-LD.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = new URL("../public/", import.meta.url);
const svg = await readFile(new URL("favicon.svg", publicDir));
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const paper = "#FDFEFE";

// The SVG has no width or height, so it renders at its viewBox size (29 units) at 72 dpi.
// Rasterize at twice the target size, then downscale.
function mark(size) {
  return sharp(svg, { density: Math.ceil(((72 * size) / 29) * 2) })
    .resize(size, size, { fit: "contain", background: transparent })
    .png()
    .toBuffer();
}

const png32 = await mark(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // no palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png32.length, 14); // image size
header.writeUInt32LE(22, 18); // image offset
await writeFile(
  new URL("favicon.ico", publicDir),
  Buffer.concat([header, png32]),
);

async function onPaper(size, name) {
  const inner = Math.round(size * (1 - 2 * 0.14));
  await sharp({
    create: { width: size, height: size, channels: 3, background: paper },
  })
    .composite([{ input: await mark(inner), gravity: "centre" }])
    .removeAlpha()
    .png()
    .toFile(fileURLToPath(new URL(name, publicDir)));
}

await onPaper(180, "apple-touch-icon.png");
await onPaper(192, "icon-192.png");
await onPaper(512, "icon-512.png");

// The logo's viewBox is 112 units wide: rasterize at twice 600 px, then downscale.
const logo = await readFile(
  new URL("../design/assets/logo-rose.svg", import.meta.url),
);
await sharp(logo, { density: Math.ceil(((72 * 600) / 112) * 2) })
  .resize({ width: 600 })
  .png()
  .toFile(fileURLToPath(new URL("logo.png", publicDir)));
