import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { analyticsLive, analyticsToken } from "../src/analytics";

/*
 * scripts/check-built-analytics.mjs over a small built site in a temporary folder, run in the
 * environment of each kind of build, so the check is proved to pass a right site and to fail a
 * wrong one.
 */
const script = fileURLToPath(
  new URL("../scripts/check-built-analytics.mjs", import.meta.url),
);

const productionCsp =
  "default-src 'self';connect-src 'self' https://cloudflareinsights.com; script-src 'self' https://static.cloudflareinsights.com 'sha256-abc=';";
const previewCsp =
  "default-src 'self';connect-src 'self'; script-src 'self' 'sha256-abc=';";

const beacon = (token = analyticsToken) =>
  `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="{&quot;token&quot;:&quot;${token}&quot;}"></script>`;

const page = (csp: string, body: string) =>
  `<!doctype html><html lang="es"><head><meta http-equiv="content-security-policy" content="${csp}"></head><body>${body}</body></html>`;

type Build = { WORKERS_CI_BRANCH: string; LUZMAI_ANALYTICS_LIVE?: "1" };

/** Production with the beacon on, as CI forces it while `analyticsLive` is off. */
const live: Build = { WORKERS_CI_BRANCH: "main", LUZMAI_ANALYTICS_LIVE: "1" };
/** Production as Workers Builds makes it: no override. */
const production: Build = { WORKERS_CI_BRANCH: "main" };
const preview: Build = { WORKERS_CI_BRANCH: "a-feature-branch" };

let dir = "";

function run(build: Build, files: Record<string, string>) {
  dir = mkdtempSync(join(tmpdir(), "built site "));
  for (const [name, html] of Object.entries(files)) {
    writeFileSync(join(dir, name), html);
  }
  const env = { ...process.env, ...build };
  if (!build.LUZMAI_ANALYTICS_LIVE) delete env.LUZMAI_ANALYTICS_LIVE;
  return spawnSync(process.execPath, [script, dir], { encoding: "utf8", env });
}

afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
});

describe("check-built-analytics", () => {
  it("passes a production page with one beacon and a CSP that allows it", () => {
    const result = run(live, {
      "index.html": page(productionCsp, beacon()),
    });

    expect(result.status).toBe(0);
  });

  it("fails a production page with two beacons", () => {
    const result = run(live, {
      "index.html": page(productionCsp, beacon() + beacon()),
    });

    expect(result.stderr).toContain("/index.html: has 2 beacons");
  });

  it("fails a production indexable page with no beacon", () => {
    const result = run(live, { "index.html": page(productionCsp, "") });

    expect(result.stderr).toContain("/index.html: has no beacon");
  });

  it("fails a production beacon with another token", () => {
    const result = run(live, {
      "index.html": page(productionCsp, beacon("another")),
    });

    expect(result.stderr).toContain("data-cf-beacon is");
  });

  it("fails a production page whose CSP does not allow the report", () => {
    const result = run(live, {
      "index.html": page(
        productionCsp.replace(" https://cloudflareinsights.com", ""),
        beacon(),
      ),
    });

    expect(result.stderr).toContain(
      "connect-src does not allow https://cloudflareinsights.com",
    );
  });

  it("passes a preview page with no beacon", () => {
    const result = run(preview, {
      "index.html": page(previewCsp, ""),
    });

    expect(result.status).toBe(0);
  });

  it("fails a preview page that carries the beacon", () => {
    const result = run(preview, {
      "index.html": page(productionCsp, beacon()),
    });

    expect(result.stderr).toContain(
      "names cloudflareinsights, but this build carries no beacon",
    );
  });

  it("fails a page that loads another third-party script", () => {
    const result = run(live, {
      "index.html": page(
        productionCsp,
        beacon() +
          '<script async src="https://www.googletagmanager.com/gtag/js"></script>',
      ),
    });

    expect(result.stderr).toContain(
      "loads a third-party script https://www.googletagmanager.com/gtag/js",
    );
  });
});

// The flag's one-line change to true turns these off: production then carries the beacon, which
// the `live` cases above already prove.
describe.runIf(!analyticsLive)(
  "check-built-analytics, production while analyticsLive is off",
  () => {
    it("passes a production page with no beacon", () => {
      const result = run(production, { "index.html": page(previewCsp, "") });

      expect(result.status).toBe(0);
    });

    it("fails a production page that carries the beacon", () => {
      const result = run(production, {
        "index.html": page(productionCsp, beacon()),
      });

      expect(result.stderr).toContain(
        "names cloudflareinsights, but this build carries no beacon",
      );
    });
  },
);
