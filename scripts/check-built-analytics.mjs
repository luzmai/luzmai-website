#!/usr/bin/env node
/*
 * Checks the analytics of the built site in dist/ (run after `pnpm build`, with the same
 * environment). src/analytics.ts decides whether the build carries the beacon: production, once
 * `analyticsLive` is on (or `LUZMAI_ANALYTICS_LIVE=1` in the build CI checks).
 *
 * Every build: no page loads a script from another origin, except the Web Analytics beacon.
 *
 * Beacon off (a preview, CI, a local build, production while `analyticsLive` is off): no page names
 * cloudflareinsights at all, neither a beacon nor a CSP origin.
 *
 * Beacon on: no page has more than one beacon, and every indexable page has exactly one. The
 * beacon is a module script with the site's token and nothing else in data-cf-beacon. Every
 * page's CSP allows the beacon in script-src and its report in connect-src, without
 * 'unsafe-inline'.
 *
 * No dependency: the tags are Astro's own output, so a regular expression reads them.
 *
 * Usage: node scripts/check-built-analytics.mjs [dir], where dir defaults to dist/.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  analyticsEnabled,
  analyticsToken,
  beaconOrigin,
  beaconSrc,
  reportOrigin,
} from "../src/analytics.ts";

const dist = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL("../dist/", import.meta.url));

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });

const unescape = (value) =>
  value
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");

const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([a-z-]+)(?:="([^"]*)")?/g)]
      .slice(1)
      .map(([, name, value]) => [name, unescape(value ?? "")]),
  );

const directive = (csp, name) =>
  csp
    .split(";")
    .map((part) => part.trim().split(/\s+/))
    .find(([first]) => first === name)
    ?.slice(1) ?? [];

const files = htmlFiles(dist);
const errors = [];

for (const file of files) {
  const page = `/${relative(dist, file)}`;
  const fail = (message) => errors.push(`${page}: ${message}`);
  const html = readFileSync(file, "utf8");

  const external = [...html.matchAll(/<script\s[^>]*>/g)]
    .map(([tag]) => attributes(tag))
    .filter((script) => /^(https?:)?\/\//.test(script.src ?? ""));
  const beacons = external.filter((script) => script.src === beaconSrc);
  for (const script of external) {
    if (script.src !== beaconSrc)
      fail(`loads a third-party script ${script.src}`);
  }

  if (!analyticsEnabled) {
    if (html.includes("cloudflareinsights"))
      fail("names cloudflareinsights, but this build carries no beacon");
    continue;
  }

  const noindex = /<meta\s[^>]*name="robots"[^>]*content="[^"]*noindex/.test(
    html,
  );
  if (beacons.length > 1) fail(`has ${beacons.length} beacons`);
  if (!noindex && beacons.length !== 1) fail("has no beacon");
  for (const beacon of beacons) {
    if (beacon.type !== "module") fail("the beacon is not type=module");
    let config;
    try {
      config = JSON.parse(beacon["data-cf-beacon"] ?? "");
    } catch {
      fail("the beacon's data-cf-beacon is not JSON");
      continue;
    }
    if (JSON.stringify(config) !== JSON.stringify({ token: analyticsToken }))
      fail(`the beacon's data-cf-beacon is ${JSON.stringify(config)}`);
  }

  const csp = unescape(
    /<meta\s[^>]*http-equiv="content-security-policy"[^>]*content="([^"]*)"/.exec(
      html,
    )?.[1] ?? "",
  );
  if (!csp) {
    fail("has no CSP");
    continue;
  }
  const scriptSrc = directive(csp, "script-src");
  if (!scriptSrc.includes(beaconOrigin))
    fail(`script-src does not allow ${beaconOrigin}`);
  if (scriptSrc.includes("'unsafe-inline'"))
    fail("script-src allows 'unsafe-inline'");
  if (!directive(csp, "connect-src").includes(reportOrigin))
    fail(`connect-src does not allow ${reportOrigin}`);
}

if (files.length === 0) errors.push("dist/ has no HTML: run pnpm build first");

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  analyticsEnabled
    ? `Analytics checked on ${files.length} pages: beacon on, one per indexable page.`
    : `Analytics checked on ${files.length} pages: beacon off, none.`,
);
