/*
 * Cloudflare Web Analytics, the one measurement on the site: a cookieless beacon that the layout
 * loads and the CSP in astro.config.ts allows. Nothing else measures visits.
 *
 * Two gates, both needed. Only the production build: Workers Builds sets WORKERS_CI_BRANCH to the
 * branch it builds, and production is `main`, so branch previews, GitHub CI and a local
 * `pnpm build` ship no beacon and allow no extra origin. And only once `analyticsLive` is on.
 * docs/deploy.md, Analytics.
 */

/**
 * On since 2026-12-15, with Privacy Policy 2.1 in force. Cloudflare accepts the beacon's reports
 * only while the luzmai.com site in Web Analytics is in manual setup; in automatic setup it refuses
 * them, a console error on every page, and injects a script of its own (docs/deploy.md, Web
 * Analytics at the cutover). Turn this off if that state is ever lost.
 */
export const analyticsLive = true;

/**
 * Whether this build carries the beacon. `LUZMAI_ANALYTICS_LIVE=1` stands in for `analyticsLive` in
 * the build CI checks, so the beacon path stays tested while the flag is off. Production never sets
 * it.
 */
export const analyticsEnabled =
  process.env.WORKERS_CI_BRANCH === "main" &&
  (analyticsLive || process.env.LUZMAI_ANALYTICS_LIVE === "1");

/** The luzmai.com site in Cloudflare Web Analytics. Public: every page that loads the beacon shows it. */
export const analyticsToken = "48fc42fe5ba14bab8ba5547601243903";

/** Where the beacon script comes from (CSP `script-src`). */
export const beaconOrigin = "https://static.cloudflareinsights.com";

export const beaconSrc = `${beaconOrigin}/beacon.min.js`;

/** Where the beacon reports a page view (CSP `connect-src`). */
export const reportOrigin = "https://cloudflareinsights.com";
