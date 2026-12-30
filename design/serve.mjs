// Serves design/ so the artboards open in a browser: http://127.0.0.1:4400/canvas/Home.dc.html
// The artboards load images from /_blob/<id>; design/_blob/ maps each id to its file in
// design/assets/ with a symlink, and the content type comes from that file's extension
// (an <img> does not render an SVG served without image/svg+xml).
import { createReadStream } from "node:fs";
import { realpath } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root =
  (await realpath(fileURLToPath(new URL(".", import.meta.url)))) + sep;
const port = Number(process.env.PORT ?? 4400);
const types = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png",
};

createServer(async (request, response) => {
  let path;
  try {
    path = decodeURIComponent(
      new URL(request.url ?? "/", "http://localhost").pathname,
    );
  } catch {
    response.writeHead(400).end();
    return;
  }
  try {
    const file = await realpath(join(root, path));
    if (!file.startsWith(root)) throw new Error("outside");
    response.setHeader(
      "content-type",
      types[extname(file)] ?? "application/octet-stream",
    );
    createReadStream(file)
      .on("error", () => response.writeHead(404).end())
      .pipe(response);
  } catch {
    response.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Artboards: http://127.0.0.1:${port}/canvas/Home.dc.html`);
});
