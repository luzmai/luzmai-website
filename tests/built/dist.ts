import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** The built site, as `pnpm build` leaves it. */
export const dist = fileURLToPath(new URL("../../dist/", import.meta.url));

export const readDist = (path: string) =>
  readFileSync(join(dist, path), "utf8");

const htmlFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });

/** Every built page, by its URL path: dist/en/about.html is "/en/about", dist/index.html "/". */
export const builtPages = () =>
  htmlFiles(dist).map((file) => {
    const path =
      `/${relative(dist, file).split(sep).join("/")}`
        .replace(/\.html$/, "")
        .replace(/\/index$/, "") || "/";
    return { path, html: readFileSync(file, "utf8") };
  });
