// Builds the raster icons from public/favicon.svg: `pnpm icons`, then commit the outputs.
// favicon.ico: one 32×32 PNG in an ICO container, transparent.
// apple-touch-icon.png: 180×180, the mark centred on paper #FDFEFE with about 14 % padding.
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

const touch = 180;
const inner = Math.round(touch * (1 - 2 * 0.14));
await sharp({
  create: { width: touch, height: touch, channels: 3, background: paper },
})
  .composite([{ input: await mark(inner), gravity: "centre" }])
  .removeAlpha()
  .png()
  .toFile(fileURLToPath(new URL("apple-touch-icon.png", publicDir)));
