# Deploy

How luzmai.com is built, deployed, previewed, and rolled back on Cloudflare Workers, and the record of moving the domain off Azure.

Account: the Luzmai Cloudflare account (Free plan). Worker: `luzmai-website`. workers.dev subdomain: `luzmai`.

## How it works

- Astro prerenders every page into `dist/`. There is no adapter and no Worker script: `wrangler.jsonc` has an `assets` block and no `main`, so Cloudflare serves `dist/` as static assets. Asset requests never run Worker code and are not billed or counted against the Workers request limit.
- `not_found_handling: "404-page"` answers an unknown path with `dist/404.html` and status 404.
- URLs have no trailing slash. Astro builds `/about` as `dist/about.html` (`build.format: "file"`, `trailingSlash: "never"`). With `html_handling: "auto-trailing-slash"`, `/about/` and `/index.html` redirect (307) to the slash-less form. Links, canonicals and the sitemap use that one form.
- `public/_headers` is copied to `dist/_headers`. Wrangler reads it at deploy time and Cloudflare applies it to every asset response (see [Headers](#headers)).
- A page that later needs on-demand rendering adds `@astrojs/cloudflare`, keeps the static default, and sets `export const prerender = false` on that route only. `_headers` does not apply to Worker-generated responses; that route sets its own headers.

## Workers Builds

Cloudflare's Git integration builds and deploys the repository. No GitHub Actions workflow deploys and no Cloudflare token is stored in GitHub.

| Setting (Worker > Settings > Build)    | Value                                                |
| -------------------------------------- | ---------------------------------------------------- |
| Git repository                         | `luzmai/luzmai-website`                              |
| Production branch                      | `main`                                               |
| Build command                          | `pnpm build`                                         |
| Deploy command                         | `npx wrangler deploy` (the default)                  |
| Branch control > Enable Preview Builds | on                                                   |
| Preview command                        | `npx wrangler preview` (the default for new Workers) |
| Root directory                         | empty (repository root)                              |
| API token                              | the one Cloudflare generates                         |

- A push to `main` builds and runs `wrangler deploy`: a new version goes to 100% of production.
- A push to any other branch builds and runs `wrangler preview`: it creates or updates a Preview named after the branch and never touches production.
- Each build is a GitHub check run on the commit. On a pull request, Cloudflare also posts a comment with the build status and the Preview URL, and updates it on later pushes.
- The Worker name in the dashboard must equal `name` in `wrangler.jsonc`, or the build fails.
- Node: the build image reads `.nvmrc` (or `.node-version`, or the `NODE_VERSION` build variable). `.nvmrc` holds `24`, the same file CI uses, so no second file.
- pnpm: Workers Builds runs pnpm through Corepack, which takes the exact `packageManager` in `package.json` before the image default (9.10.0). Keep it exact (`pnpm@x.y.z`), never a range.
- Free plan: 3,000 build minutes a month, 1 concurrent build, 20-minute timeout.

### Connecting the repository (one-time, an organization owner)

The connection needs the **Cloudflare Workers & Pages** GitHub App on the `luzmai` organization. Installing a GitHub App and authorizing it are browser steps that only a person can do.

1. Cloudflare dashboard > Workers & Pages > `luzmai-website` > Settings > Build > **Connect**.
2. Choose GitHub. If the app is not installed, Cloudflare opens GitHub: install **Cloudflare Workers & Pages** on the `luzmai` organization with **Only select repositories** > `luzmai-website`, then authorize it for your GitHub account.
3. Back in Cloudflare, pick `luzmai/luzmai-website`, branch `main`, and enter the settings in the table above. Under Settings > Build > Branch control, turn on **Enable Preview Builds**. Save.
4. Push a commit (or re-run the build from the dashboard) and check that the GitHub check appears on the commit.
5. Optional: in GitHub branch protection for `main`, require the Cloudflare check next to `required`.

### Manual deploy (fallback)

From a clean checkout of `main`, signed in with `pnpm exec wrangler login`:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm exec wrangler deploy     # production
pnpm exec wrangler preview    # a Preview named after the current branch
```

## Previews

- Preview URL: `<preview-name>-luzmai-website.luzmai.workers.dev`, always the latest deployment of that branch. Deployment URL: `<deployment-id>-luzmai-website.luzmai.workers.dev`, one deployment, never changes.
- Production on workers.dev: `https://luzmai-website.luzmai.workers.dev`.
- `wrangler.jsonc` carries an empty `"previews": {}` block. `wrangler preview` refuses to run without one; the site has no bindings, so nothing in it differs from production.
- Previews are public. They stay on workers.dev and carry `X-Robots-Tag: noindex` (set in `_headers` for every `*.*.workers.dev` host). A Preview on a custom domain would need Cloudflare Access; we do not use one.
- Free plan: 100 Previews per Worker, 100 deployments per Preview; the oldest are deleted automatically.

## Headers

`public/_headers` holds the response headers, versioned with the site. Rules apply in file order; a header set by two rules is joined with a comma, so a narrower rule removes it first with `! Name`.

| Header                                                      | Value                                                                                                        | Why                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Cache-Control` (everything)                                | `public, max-age=0, must-revalidate`                                                                         | Browsers re-check HTML and unhashed files on every visit, so a deploy or a rollback shows at once. HTML responses carry no `ETag`, so a page is fetched again in full each time; the pages are small.                                                                                                                                                                                                                                |
| `Cache-Control` (`/_astro/*`)                               | `public, max-age=31536000, immutable`                                                                        | Vite fingerprints every file in `/_astro/`; a changed file gets a new name.                                                                                                                                                                                                                                                                                                                                                          |
| `Strict-Transport-Security`                                 | `max-age=31536000; includeSubDomains`                                                                        | Set here only, never also at the zone (two headers). The Azure site sent `max-age=10886400; includeSubDomains; preload` until the cutover, and browsers have stored it; the Worker must not loosen it, so `includeSubDomains` stays and `max-age` grows to a year. Every web host under luzmai.com answers over HTTPS (checked: `www`, `test`). No `preload`: applying for the preload list is a separate decision and hard to undo. |
| `X-Content-Type-Options`                                    | `nosniff`                                                                                                    |                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `Referrer-Policy`                                           | `strict-origin-when-cross-origin`                                                                            |                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `Permissions-Policy`                                        | camera, microphone, geolocation, sensors, payment, USB, MIDI and screen capture denied; autoplay same-origin | The site uses none of them; autoplay stays for the hero videos.                                                                                                                                                                                                                                                                                                                                                                      |
| `Content-Security-Policy`                                   | `frame-ancestors 'none'`                                                                                     | No site may frame luzmai.com. A `<meta>` CSP cannot carry `frame-ancestors`, so it is a header.                                                                                                                                                                                                                                                                                                                                      |
| `Cross-Origin-Opener-Policy`                                | `same-origin`                                                                                                | A page opened from luzmai.com in another origin gets no handle on it, and the other way round.                                                                                                                                                                                                                                                                                                                                       |
| `X-Robots-Tag` (`https://:worker.:subdomain.workers.dev/*`) | `noindex`                                                                                                    | Only luzmai.com is indexed: the workers.dev production URL, Preview URLs and Version URLs are not.                                                                                                                                                                                                                                                                                                                                   |

The rest of the CSP comes from Astro's `security.csp` in `astro.config.ts`: every page gets a `<meta http-equiv="content-security-policy">` with SHA-256 hashes of Astro's own scripts and styles, plus `default-src 'self'` and the directives listed there. Browsers enforce the header and the meta policy together. Consequences:

- A build that carries the Web Analytics beacon (production, once `analyticsLive` is on; see [Analytics](#analytics)) allows it: `scriptDirective: { resources: ["'self'", "https://static.cloudflareinsights.com"] }` (`resources` replaces Astro's default, so `'self'` is listed again; Astro still adds its hashes) and `connect-src 'self' https://cloudflareinsights.com`. Any other build has neither. Any other external script or style is added the same way, and only with an issue that allows it (`.rulesync/rules/performance-media.md`).
- Inline `style="…"` attributes are blocked. Avoid them. If one is ever unavoidable, the documented escape is `styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }] }`, which allows style attributes only (`style-src-attr`) and keeps `<style>` elements hashed. Use it only if needed.
- Shiki is off (`markdown.syntaxHighlight: false`): its inline styles break the CSP. Use Prism if code blocks are ever needed.
- `<ClientRouter />` is not supported under Astro's CSP.
- The CSP is not active in `astro dev`. Check it with `pnpm preview:worker`.

## Analytics

Cloudflare Web Analytics is the site's only measurement. No other tracker, pixel, tag manager, or cookie.

- **What loads.** `BaseLayout` ends every page's body with Cloudflare's manual snippet: `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "…"}'>`. The token is the luzmai.com site in Web Analytics (`src/analytics.ts`); it is public, as every page that loads the beacon shows it. A manual snippet reports to `https://cloudflareinsights.com/cdn-cgi/rum`.
- **Two gates.** `src/analytics.ts` turns the beacon on only when `WORKERS_CI_BRANCH` is `main` **and** `analyticsLive` is `true`. Workers Builds sets `WORKERS_CI_BRANCH` to the branch it builds, and `main` is the production branch ([Workers Builds](#workers-builds)); a branch preview, GitHub CI and a local `pnpm build` leave it unset or set to another branch. If the production branch ever changes, this check changes with it. `analyticsLive` is `false` until Privacy Policy 2.1 is live in production (see the next points), so today no build ships the beacon or a Cloudflare origin in the CSP, and production logs no console error.
- **The CSP** of a build with the beacon allows the beacon and its report, and nothing else (see [Headers](#headers)).
- **Cookieless.** Cloudflare: "Cloudflare Web Analytics does not use any client-side state, such as cookies or localStorage, to collect usage metrics", and "does not collect or use your visitors' personal data". It does not log query strings.
- **Check it.** `LUZMAI_ANALYTICS_LIVE=1` stands in for `analyticsLive` in a build, for checks only; production never sets it. `WORKERS_CI_BRANCH=main LUZMAI_ANALYTICS_LIVE=1 pnpm build`, then `pnpm check:built` with the same two variables, builds production with the beacon and checks it: one beacon on every indexable page, the site's token, the CSP origins. `pnpm exec wrangler dev` then serves it. CI builds and checks three ways on every pull request: the default build, production as Workers Builds makes it (no beacon while `analyticsLive` is off), and production with the beacon forced on.
- **No injected beacon.** The luzmai.com site in Web Analytics was created with automatic setup, which injects Cloudflare's own beacon script into every proxied HTML response of the zone. On this site that is a second beacon, and one the CSP blocks. The cutover switched the site to manual setup on 2026-12-14, and that did not stop the injection: only the zone's RUM setting, turned off, did ([Web Analytics at the cutover](#web-analytics-at-the-cutover), step 1). Today the zone setting is off, the site is `auto_install: false` and its one rule is paused.
- **How to see an injection.** Cloudflare injects only for a browser request. Ask with a browser `User-Agent` and `Accept: text/html`; a plain `curl` gets the page without the injected script and proves nothing.
- **Why the flag waits.** Today it waits for Privacy Policy 2.1 to be live in production; then it turns on in its own pull request. Before the cutover it waited for manual setup: while the site was in automatic setup, `https://cloudflareinsights.com/cdn-cgi/rum` answered the manual snippet's report with 404 and no CORS header (checked 2026-12-05, from a local production build served as luzmai.com). The browser would have logged that as a console error on every page, nothing would have been counted, and Lighthouse Best Practices would have been 96, not 100. Whether Cloudflare accepts the report today is not known: the state that stopped the injection has the zone's RUM setting off, which may refuse the report as well. A state that accepts the report and injects nothing must be found before the flag turns on ([Web Analytics at the cutover](#web-analytics-at-the-cutover), step 2; [To test](#to-test), item 6).
- **Visitors in the EU.** The site was set to "Enable, excluding visitor data in the EU", which only stops Cloudflare's injection for those visitors. The manual snippet is in the page, so it loads for every visitor, in the EU too.
- **404 pages and `/styleguide`.** They load the beacon too, as every page does; `check:built` requires it only on indexable pages. That is wanted: the 404 pages' hits in Web Analytics show which addresses people still request.

## Rollback

Every deploy creates an immutable Worker version; a deployment points production at a version.

- Dashboard: Workers & Pages > `luzmai-website` > Deployments > pick an earlier version > **Rollback**.
- CLI: `pnpm exec wrangler deployments list` (or `wrangler versions list`) to find the version, then `pnpm exec wrangler rollback <version-id> -m "reason"`.
- A rollback switches traffic at once. It does not change Git: revert the commit on `main` too, or the next push deploys the bad change again.
- Each version carries its own assets and `_headers`, so a rollback restores those as well. Zone settings (DNS, redirect rules) are not versioned with the Worker.

## Cutover from Azure (done 2026-12-14)

luzmai.com moved from the Azure Static Web App to the Worker on 2026-12-14, at about 21:15 CST. `app.luzmai.com` went live the same day, which the cutover waited for: every call to action and the three legal paths lead there.

Current DNS:

- **luzmai.com zone.** The apex `luzmai.com` is the Worker's Custom Domain: Cloudflare created its record (`AAAA 100::`, proxied) and its certificate, and owns both. `www` is a proxied CNAME to `luzmai.com`. The Search Console TXT record is still on the apex.
- **luzmai.ai zone.** The apex and `www` are proxied records with no origin (`AAAA 100::`); the redirect rule answers them. The three mail records refuse all mail.

`wrangler.jsonc` lists the Custom Domain (`routes: [{ "pattern": "luzmai.com", "custom_domain": true }]`), so every deploy keeps it. It also sets `workers_dev: true`: with a route in the config, wrangler turns the workers.dev URL off unless told otherwise.

Still open:

- **The analytics flag.** `analyticsLive` stays `false` until Privacy Policy 2.1 is live in production; then its own pull request turns it on, after a Cloudflare state that accepts its reports and injects nothing is found ([Web Analytics at the cutover](#web-analytics-at-the-cutover), from step 2).
- **Search Console.** [Search Console at the cutover](#search-console-at-the-cutover), steps 1 to 3, 5 and 6.
- **The launch check.** The after-cutover half of `docs/launch-check.md`: Lighthouse on luzmai.com and the rest.
- **Retire Azure** (step 9), a week after the cutover: not before 2026-12-21.

The steps, as they were done:

1. **Zone settings first** (luzmai.com and luzmai.ai zones). Done earlier on 2026-12-14.
   - Caching > Configuration > Browser Cache TTL: **Respect Existing Headers** (it was 4 hours, which would override the `Cache-Control` above).
   - Scrape Shield > Email Address Obfuscation: **off**. It injects a `/cdn-cgi/` script into HTML, which the CSP blocks.
   - SSL/TLS > Edge Certificates > Always Use HTTPS: **on**.
   - Zone HSTS and the Managed Transform "Add security headers" stay off; `_headers` sends them.
2. **Check the Worker.** On the workers.dev URL: every page, the 404 page and the headers in [Headers](#headers) are the before-cutover half of `docs/launch-check.md`. The hero videos in Safari are still open ([To test](#to-test), item 1).
3. **Bridge.** A Route `luzmai.com/*` to the Worker was added while the proxied Azure CNAME still existed. The Worker then answered every request at the edge and Azure was no longer reached: `curl -sI https://luzmai.com/` showed the Worker's headers and no `x-ms-*` headers.
4. **Custom Domain.** A Custom Domain cannot be created while a CNAME exists on the name, so the apex CNAME to Azure was deleted and the Custom Domain attached back to back; the gap was under 1 s. Cloudflare created the Custom Domain's DNS record and certificate. The Route from step 3 was then removed. A resolver that asked during the gap caches the NXDOMAIN for up to 1800 s (the zone's SOA negative TTL), which is why it ran at a quiet hour. The script prepared for it:

   ```bash
   #!/usr/bin/env bash
   # Needs an API token with Zone DNS Edit on luzmai.com and Workers Scripts Edit on the account.
   set -euo pipefail
   : "${CLOUDFLARE_API_TOKEN:?}" "${CLOUDFLARE_ACCOUNT_ID:?}"
   API=https://api.cloudflare.com/client/v4
   AUTH=(-H "Authorization: Bearer $CLOUDFLARE_API_TOKEN")

   ZONE_ID=$(curl -fsS "${AUTH[@]}" "$API/zones?name=luzmai.com" | jq -r '.result[0].id')
   RECORD_ID=$(curl -fsS "${AUTH[@]}" "$API/zones/$ZONE_ID/dns_records?type=CNAME&name=luzmai.com" | jq -r '.result[0].id')

   curl -fsS -X DELETE "${AUTH[@]}" "$API/zones/$ZONE_ID/dns_records/$RECORD_ID"
   curl -fsS -X PUT "${AUTH[@]}" -H "Content-Type: application/json" \
     "$API/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/domains" \
     --data "{\"hostname\":\"luzmai.com\",\"service\":\"luzmai-website\",\"zone_id\":\"$ZONE_ID\"}"
   ```

5. **www.** The `www` CNAME to Azure was replaced with a proxied record (`CNAME www luzmai.com`, proxied), and the Single Redirect "www to the apex" was enabled: request URL `http*://www.luzmai.com/*`, target `https://luzmai.com/${2}`, 301, query string kept.
6. **Legal paths.** The Single Redirect "Legal paths to the app" was enabled: `/terms`, `/privacy`, `/subprocessors` and their sub-paths go to the same path on `https://app.luzmai.com`, 301, query string kept. They are zone rules, not `_redirects` lines. The three pages answer 200 on the app. The link check no longer excludes the three paths or the app: `lychee.toml` checks the three links on luzmai.com, where the redirect answers.
7. **luzmai.ai.** Proxied records with no origin on the apex and `www` (`AAAA 100::`), and the Single Redirect to `https://luzmai.com/assistant` enabled (301) for both hosts. Mail records that refuse all mail: `MX 0 .`, `TXT v=spf1 -all`, `_dmarc TXT v=DMARC1; p=reject`.
8. **Verify.** Checked with `curl` on 2026-12-14:
   - `https://luzmai.com/` answers 200, with each security header once and no `X-Robots-Tag`. `http://luzmai.com/` answers 301 to https.
   - `www.luzmai.com` answers 301 to the apex, with the query string.
   - `/terms`, `/privacy` and `/subprocessors` answer 301 to the app.
   - `luzmai.ai`, `www.luzmai.ai` and `http://luzmai.ai` answer 301 to `https://luzmai.com/assistant`.
   - `/nope` and `/en/nope` answer 404. `robots.txt`, the sitemap index and `/og/home-es.png` answer 200.
   - The Search Console TXT record is still on the apex.
9. **Retire Azure.** Open. After a week without traffic to Azure, delete the Azure Static Web App and the repository secret that deployed it.

Rollback of the cutover, while the Azure app still exists: detach the Custom Domain first (Settings > Domains & Routes, or `DELETE /accounts/{account_id}/workers/domains/{domain_id}`), which removes its DNS record, then re-create the apex CNAME to `orange-bay-004d7c80f.2.azurestaticapps.net`, proxied. The same 1800 s negative-cache window applies. Remove the `routes` entry from `wrangler.jsonc` in the same change, or the next deploy attaches the Custom Domain again. Before step 4, removing the Route alone would have sent traffic back to Azure.

### Web Analytics at the cutover

Step 1 was done on 2026-12-14, right after the Custom Domain served the Worker. Until then the Web Analytics site stayed in automatic setup, because it still counted the old site. Step 2 is open and can be done at any time. Steps 3 to 5 wait for it and for Privacy Policy 2.1 in production.

1. **Done, 2026-12-14: Cloudflare injects nothing.** It took three changes, and only the last one worked.
   - The luzmai.com site in Web Analytics was put in manual setup (`auto_install: false`): Analytics & Logs > Web Analytics > `luzmai.com` > Manage site > **Enable with JS Snippet installation**, or `PUT /accounts/{account_id}/rum/site_info/{site_id}` with `auto_install: false`. The site token did not change.
   - Cloudflare still injected its beacon script into every HTML page of luzmai.com, for browser requests: seen with a browser `User-Agent` and `Accept: text/html`, while a plain `curl` got none. The CSP blocked the script, so every page logged a console error and nothing was counted.
   - Pausing the site's one rule did not stop it either.
   - Turning the zone's RUM setting off stopped it within a minute: `PATCH /zones/{zone_id}/settings/rum` with `value: "off"`, or in the dashboard the zone's Web Analytics / RUM toggle.

   The state now: the zone setting is off, the site is `auto_install: false`, its rule is paused, and the site token is unchanged. The zone setting covers every proxied host of the zone. If `app.luzmai.com` or `test.luzmai.com` is ever proxied, it gets no beacon either; `luzmai-core` decides its own analytics.

2. **Open: a state that counts and injects nothing.** Before the flag turns on, find a state of the zone setting, the site and its rule in which `cloudflareinsights.com/cdn-cgi/rum` accepts the manual beacon's report from luzmai.com and Cloudflare injects no script of its own. The state of step 1 stops the injection; whether it still accepts the report is not known. Check the injection with a browser `User-Agent` and `Accept: text/html` on several pages, never with a plain `curl`. Check the report from a production build with the beacon forced on ([Analytics](#analytics), "Check it") served as luzmai.com. Record here the state that works.
3. **Open.** Once step 2 has its answer and Privacy Policy 2.1 is live in production, merge a one-line pull request that sets `analyticsLive = true` in `src/analytics.ts`. Its production build carries the beacon and the two CSP origins.
4. Verify: on `https://luzmai.com`, the browser's network panel shows the `POST` to `cloudflareinsights.com/cdn-cgi/rum` answering 2xx and the console is clean; the page a browser gets (browser `User-Agent`, `Accept: text/html`) holds `beacon.min.js` once, the page's own snippet, and no other Cloudflare script; visits appear in the Web Analytics dashboard.
5. If Cloudflare refuses the report, or injects its script again: revert the flag's pull request, or roll the Worker back to the version before it ([Rollback](#rollback)), turn the zone's RUM setting off again, and open an issue. The site stays out of measurement rather than ship a console error on every page.

### Search Console at the cutover

Open, except step 4. Search Console is verified by a DNS record, never by a meta tag or an HTML file (`.rulesync/rules/seo.md`): a record survives every deploy and covers every host of the domain.

1. **Property.** Search Console > Add property > **Domain** > `luzmai.com`. If a Domain property already exists and verifies (its `google-site-verification=…` TXT record is still on the apex, checked on 2026-12-14), keep it and skip to step 2. Otherwise copy the TXT value Search Console shows, add it on the apex of the luzmai.com zone (`TXT @ "google-site-verification=…"`, DNS only, TTL auto), wait until `dig +short TXT luzmai.com` shows it, then **Verify**. Leave the record in place: removing it unverifies the property.
2. **Sitemap.** Sitemaps > add `https://luzmai.com/sitemap-index.xml` > Submit. Its status reads Success and it lists 8 URLs: the four pages in Spanish and English. `robots.txt` names the same index, so other search engines find it without a submission.
3. **Inspect.** URL Inspection on `https://luzmai.com/` and `https://luzmai.com/en`: indexing allowed, and the user-declared canonical is the URL itself. On `https://luzmai.com/home` the user-declared canonical is `https://luzmai.com/`.
4. **Verify. Done, 2026-12-14.** `curl -s https://luzmai.com/robots.txt`; `curl -sI https://luzmai.com/nope` and `curl -sI https://luzmai.com/en/nope` answer 404 (the Spanish and the English 404 page); the sitemap index and `https://luzmai.com/og/home-es.png` answer 200.
5. **A week later.** Pages > Not found (404): an address of the Azure site that Google still requests and that had traffic gets a 301 to its new page (a zone redirect rule or `public/_redirects`), since a published URL never changes without one.
6. **Expected warning.** Enhancements may flag the Software App (`/business`, `/en/business`) for a missing `aggregateRating` or `review`. That is expected: the site has no ratings to state, and the warning does not stop indexing.

## To test

These are not stated in the documentation, or are inferred. Test each before relying on it. Items 2 to 5 were confirmed on luzmai.com at the cutover.

1. **Open, on a real iPhone.** Safari plays the hero videos. Static assets answer a `Range` request with 200 and the whole file, not 206. Checked on luzmai.com on 2026-12-14 with Playwright's WebKit 26.4 on macOS: it plays the WebM and the MP4 from those answers. What kept WebKit on the poster was the markup, not the server: a media query on the video's sources, now removed ([media.md](media.md), "Safari and a media query on a source"). A test browser cannot stand in for a real iPhone, which is still to check. If playback fails there: a small Worker on the video path (`run_worker_first` plus an `ASSETS` binding) that answers 206, or serve video from R2.
2. **Confirmed, 2026-12-14.** `/en/unknown` returns the English 404 page (nearest `404.html` lookup): `https://luzmai.com/en/nope` answers 404 with the English page, `/nope` with the Spanish one.
3. **Confirmed, 2026-12-14.** The Route bridge serves an assets-only Worker on every path.
4. **Confirmed, 2026-12-14.** Redirect rules fire before the Worker on its Custom Domain (`curl -sI https://luzmai.com/terms` answers 301 to the app).
5. **Confirmed, 2026-12-14.** Security headers appear once on luzmai.com.
6. **Open.** There is a state in which `cloudflareinsights.com/cdn-cgi/rum` accepts the manual beacon's report from luzmai.com and Cloudflare injects no script of its own. Disproved on 2026-12-14: that manual setup (`auto_install: false`) alone stops the injection. It did not, and neither did pausing the site's rule; the zone's RUM setting turned off did. Not known: whether the report is accepted with that setting off (it was refused while the site was in automatic setup, see [Analytics](#analytics)). Injection is checked with a browser `User-Agent`, not a plain `curl`. [Web Analytics at the cutover](#web-analytics-at-the-cutover), steps 2 and 4.
7. **Open.** Workers Builds on a pull request from a fork of this public repository: whether it builds, and that it has no secrets to leak.

## Sources

- Astro on Workers: <https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/>, <https://docs.astro.build/en/guides/deploy/cloudflare/>
- Static assets, HTML handling, 404: <https://developers.cloudflare.com/workers/static-assets/>, <https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/>, <https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/>
- `_headers` and `_redirects`: <https://developers.cloudflare.com/workers/static-assets/headers/>, <https://developers.cloudflare.com/workers/static-assets/redirects/>
- Workers Builds: <https://developers.cloudflare.com/workers/ci-cd/builds/>, <https://developers.cloudflare.com/workers/ci-cd/builds/configuration/>, <https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/>, <https://developers.cloudflare.com/workers/ci-cd/builds/build-image/>, <https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/>
- Previews: <https://developers.cloudflare.com/workers/previews/>
- Versions and rollbacks: <https://developers.cloudflare.com/workers/versions-and-deployments/>, <https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/>
- Custom Domains and Routes: <https://developers.cloudflare.com/workers/configuration/routing/custom-domains/>, <https://developers.cloudflare.com/workers/configuration/routing/routes/>
- Redirects: <https://developers.cloudflare.com/rules/url-forwarding/>, <https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/>, <https://developers.cloudflare.com/ruleset-engine/reference/phases-list/>
- HSTS: <https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/>
- Astro CSP: <https://docs.astro.build/en/reference/configuration-reference/#securitycsp>
- Web Analytics: <https://developers.cloudflare.com/web-analytics/get-started/>, <https://developers.cloudflare.com/web-analytics/faq/> (the CSP, automatic and manual setup), <https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/> (where the beacon reports), <https://developers.cloudflare.com/web-analytics/about/> and <https://www.cloudflare.com/web-analytics/> (no cookies, no personal data)
- Workers Builds build variables (`WORKERS_CI_BRANCH`): <https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#environment-variables>
