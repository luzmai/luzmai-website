# Deploy

How luzmai.com is built, deployed, previewed, and rolled back on Cloudflare Workers, and the plan for moving the domain off Azure.

Account: the Luzmai Cloudflare account (Free plan). Worker: `luzmai-website`. workers.dev subdomain: `luzmai`.

## How it works

- Astro prerenders every page into `dist/`. There is no adapter and no Worker script: `wrangler.jsonc` has an `assets` block and no `main`, so Cloudflare serves `dist/` as static assets. Asset requests never run Worker code and are not billed or counted against the Workers request limit.
- `not_found_handling: "404-page"` answers an unknown path with `dist/404.html` and status 404.
- URLs have no trailing slash. Astro builds `/about` as `dist/about.html` (`build.format: "file"`, `trailingSlash: "never"`). With `html_handling: "auto-trailing-slash"`, `/about/` and `/index.html` redirect (307) to the slash-less form. Links, canonicals and the sitemap use that one form.
- `public/_headers` is copied to `dist/_headers`. Wrangler reads it at deploy time and Cloudflare applies it to every asset response (see [Headers](#headers)).
- A page that later needs on-demand rendering adds `@astrojs/cloudflare`, keeps the static default, and sets `export const prerender = false` on that route only. `_headers` does not apply to Worker-generated responses; that route sets its own headers.

## Workers Builds

Cloudflare's Git integration builds and deploys the repository. No GitHub Actions workflow deploys and no Cloudflare token is stored in GitHub.

| Setting (Worker > Settings > Build) | Value                                                |
| ----------------------------------- | ---------------------------------------------------- |
| Git repository                      | `luzmai/luzmai-website`                              |
| Production branch                   | `main`                                               |
| Build command                       | `pnpm build`                                         |
| Deploy command                      | `npx wrangler deploy` (the default)                  |
| Non-production branch builds        | on                                                   |
| Preview command                     | `npx wrangler preview` (the default for new Workers) |
| Root directory                      | empty (repository root)                              |
| API token                           | the one Cloudflare generates                         |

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
3. Back in Cloudflare, pick `luzmai/luzmai-website`, branch `main`, and enter the settings in the table above. Turn on builds for non-production branches. Save.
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
- Previews are public. They stay on workers.dev and carry `X-Robots-Tag: noindex` (set in `_headers` for every `*.*.workers.dev` host). A Preview on a custom domain would need Cloudflare Access; we do not use one.
- Free plan: 100 Previews per Worker, 100 deployments per Preview; the oldest are deleted automatically.

## Headers

`public/_headers` holds the response headers, versioned with the site. Rules apply in file order; a header set by two rules is joined with a comma, so a narrower rule removes it first with `! Name`.

| Header                                                      | Value                                                                                                        | Why                                                                                                                                                                                                                                  |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Cache-Control` (everything)                                | `public, max-age=0, must-revalidate`                                                                         | HTML and unhashed files revalidate on every visit with their `ETag` (a cheap 304). A deploy or a rollback shows at once.                                                                                                             |
| `Cache-Control` (`/_astro/*`)                               | `public, max-age=31536000, immutable`                                                                        | Vite fingerprints every file in `/_astro/`; a changed file gets a new name.                                                                                                                                                          |
| `Strict-Transport-Security`                                 | `max-age=31536000`                                                                                           | HTTPS for a year. Set here only, never also at the zone (two headers). No `includeSubDomains` yet: it would bind every subdomain of luzmai.com, including the mail and test hosts, to HTTPS. Decide that, and `preload`, separately. |
| `X-Content-Type-Options`                                    | `nosniff`                                                                                                    |                                                                                                                                                                                                                                      |
| `Referrer-Policy`                                           | `strict-origin-when-cross-origin`                                                                            |                                                                                                                                                                                                                                      |
| `Permissions-Policy`                                        | camera, microphone, geolocation, sensors, payment, USB, MIDI and screen capture denied; autoplay same-origin | The site uses none of them; autoplay stays for the hero videos.                                                                                                                                                                      |
| `Content-Security-Policy`                                   | `frame-ancestors 'none'`                                                                                     | No site may frame luzmai.com. A `<meta>` CSP cannot carry `frame-ancestors`, so it is a header.                                                                                                                                      |
| `X-Robots-Tag` (`https://:worker.:subdomain.workers.dev/*`) | `noindex`                                                                                                    | Only luzmai.com is indexed: the workers.dev production URL, Preview URLs and Version URLs are not.                                                                                                                                   |

The rest of the CSP comes from Astro's `security.csp` in `astro.config.ts`: every page gets a `<meta http-equiv="content-security-policy">` with SHA-256 hashes of Astro's own scripts and styles, plus `default-src 'self'` and the directives listed there. Browsers enforce the header and the meta policy together. Consequences:

- An external script or style (for example the Cloudflare Web Analytics beacon in manual mode, `https://static.cloudflareinsights.com`) must be added to `security.csp.scriptDirective.resources`, and its endpoint to `connect-src`.
- Shiki is off (`markdown.syntaxHighlight: false`): its inline styles break the CSP. Use Prism if code blocks are ever needed.
- `<ClientRouter />` is not supported under Astro's CSP.
- The CSP is not active in `astro dev`. Check it with `pnpm preview:worker`.

## Rollback

Every deploy creates an immutable Worker version; a deployment points production at a version.

- Dashboard: Workers & Pages > `luzmai-website` > Deployments > pick an earlier version > **Rollback**.
- CLI: `pnpm exec wrangler deployments list` (or `wrangler versions list`) to find the version, then `pnpm exec wrangler rollback <version-id> -m "reason"`.
- A rollback switches traffic at once. It does not change Git: revert the commit on `main` too, or the next push deploys the bad change again.
- Each version carries its own assets and `_headers`, so a rollback restores those as well. Zone settings (DNS, redirect rules) are not versioned with the Worker.

## Cutover from Azure (not done yet)

Current DNS on the luzmai.com zone: the apex `luzmai.com` is a proxied CNAME to the Azure Static Web App; `www` is a DNS-only CNAME to the same app. The cutover waits for the pages, SEO and the launch check.

1. **Check the Worker.** On the workers.dev URL: every page, the 404 page, the headers below, and the hero videos in Safari on iOS and macOS.
2. **Bridge (no gap).** Add a Route `luzmai.com/*` to the Worker while the proxied Azure CNAME still exists. The Worker then answers every request at the edge and Azure is no longer reached. Check `curl -sI https://luzmai.com/` shows the Worker's headers and no `x-ms-*` headers.
3. **Custom Domain.** Delete the apex CNAME to Azure, add the Custom Domain `luzmai.com` to the Worker at once (Settings > Domains & Routes > Add > Custom Domain, or `routes: [{ "pattern": "luzmai.com", "custom_domain": true }]` in `wrangler.jsonc` and a deploy), then remove the Route. A Custom Domain cannot be created while a CNAME exists on the name. The record stays proxied throughout, so resolvers keep Cloudflare's addresses and there is no TTL wait.
4. **www.** Replace the `www` CNAME to Azure with a proxied record (`CNAME www luzmai.com`, proxied), and add one Single Redirect: request URL `http*://www.luzmai.com/*`, target `https://luzmai.com/${2}`, 301, preserve query string.
5. **Legal paths.** Zone redirect rules (or `_redirects` lines in this repository; pick one) send `/terms`, `/privacy`, `/subprocessors` and their sub-paths to the same path on `https://app.luzmai.com`, 301, query string kept. If production is not live at cutover, they point to the current legal pages and the issue records it.
6. **luzmai.ai.** A proxied apex record and a Single Redirect to `https://luzmai.com/assistant` (301). Mail records that refuse all mail: `MX 0 .`, `TXT v=spf1 -all`, `_dmarc TXT v=DMARC1; p=reject`.
7. **Verify.** `curl -sI https://luzmai.com/ https://www.luzmai.com/ https://luzmai.com/terms https://luzmai.ai/`. Search Console still verifies (its DNS TXT record is untouched).
8. **Retire Azure.** After a week without traffic to Azure, delete the Azure Static Web App and the repository secret that deployed it.

Rollback during the cutover: re-create the apex CNAME to Azure (proxied) and remove the Custom Domain. With the bridge in place, removing the Route alone sends traffic back to Azure.

## To test

These are not stated in the documentation, or are inferred. Test each before relying on it.

1. Safari plays the hero videos from the workers.dev URL. Static assets answer a `Range` request with 200 and the whole file, not 206. If playback fails: a small Worker on the video path (`run_worker_first` plus an `ASSETS` binding) that answers 206, or serve video from R2.
2. `/en/unknown` returns an English 404 page, if one exists (nearest `404.html` lookup).
3. The Route bridge serves an assets-only Worker on every path.
4. Redirect rules fire before the Worker on its Custom Domain (`curl -sI https://luzmai.com/terms`).
5. Security headers appear once on luzmai.com, so zone HSTS and the Managed Transform "Add security headers" stay off.
6. Cloudflare Web Analytics injects its beacon on asset responses (`curl -s https://luzmai.com/ | grep beacon.min.js`); otherwise use manual mode and extend the CSP.
7. Workers Builds on a pull request from a fork of this public repository: whether it builds, and that it has no secrets to leak.
8. The zone's Browser Cache TTL setting leaves these `Cache-Control` headers alone ("Respect Existing Headers").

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
- Web Analytics: <https://developers.cloudflare.com/web-analytics/get-started/>
