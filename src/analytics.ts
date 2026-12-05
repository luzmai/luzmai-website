/*
 * Cloudflare Web Analytics, the one measurement on the site: a cookieless beacon that the layout
 * loads and the CSP in astro.config.ts allows. Nothing else measures visits.
 *
 * Only the production build carries it. Workers Builds sets WORKERS_CI_BRANCH to the branch it
 * builds, and production is `main`. Branch previews, GitHub CI and a local `pnpm build` ship no
 * beacon and allow no extra origin. `WORKERS_CI_BRANCH=main pnpm build` builds production locally.
 * docs/deploy.md, Analytics.
 */

/** Whether this build carries the beacon. */
export const analyticsEnabled = process.env.WORKERS_CI_BRANCH === "main";

/** The luzmai.com site in Cloudflare Web Analytics. Public: every page that loads the beacon shows it. */
export const analyticsToken = "48fc42fe5ba14bab8ba5547601243903";

/** Where the beacon script comes from (CSP `script-src`). */
export const beaconOrigin = "https://static.cloudflareinsights.com";

export const beaconSrc = `${beaconOrigin}/beacon.min.js`;

/** Where the beacon reports a page view (CSP `connect-src`). */
export const reportOrigin = "https://cloudflareinsights.com";
