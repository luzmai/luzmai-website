# luzmai.com

The public website for Luzmai. Astro, fully prerendered, served by Cloudflare Workers as static assets.

## Requirements

- Node.js 24 (`.nvmrc`). With nvm or fnm: `nvm use` / `fnm use`.
- pnpm, the version in `package.json` `packageManager`. `corepack enable` picks it up.

## Run

```bash
pnpm install
pnpm dev            # http://localhost:4321
```

## Build and check

```bash
pnpm build          # writes dist/
pnpm check:built    # after the build: <html lang>, canonical, hreflang and the language switch; the analytics beacon; tests/built (sitemap, JSON-LD, Open Graph images)
pnpm check          # astro check (types and .astro diagnostics)
pnpm lint           # Prettier check, then ESLint for .astro and .ts
pnpm test           # Vitest: the design tokens agree with the design; the language helpers and dictionaries; the pages' titles and descriptions
pnpm format         # Prettier write
```

CI (`.github/workflows/ci.yml`) runs `check`, `lint`, `test` and `build` (then `check:built`) on every pull request and on `main`; the build job then builds production twice, as Workers Builds makes it and with the analytics beacon forced on (docs/deploy.md, Analytics), and checks each. The job `links` builds production and runs [lychee](https://github.com/lycheeverse/lychee) over `dist/`: every internal link, fragment and asset, and every external link (`lychee.toml` lists the exclusions and when each one ends). The job `required` passes only when all of them pass; branch protection requires that single check.

## Agents

Agents follow `AGENTS.md`. The rules are in `.rulesync/`; `pnpm sync:rules` generates the agent files from them, and the git hooks rerun it after a pull, a merge, or a branch switch.

```bash
pnpm sync:agents      # rules and /web-* (sync:rules), /opsx:* (sync:openspec), stack skills (sync:stack-skills)
pnpm check:reference  # needs the local CLAUDE.local.md
```

## Preview on Workers

```bash
pnpm preview:worker # builds, then serves dist/ with Wrangler at http://localhost:8787
```

`wrangler.jsonc` declares the Worker `luzmai-website`. It has no Worker script: Cloudflare serves `dist/` as static assets, answers a missing path with `dist/404.html` and status 404, and serves URLs without a trailing slash: Astro builds `/about` as `dist/about.html`, and `/about/` redirects to `/about`. A server adapter is added only when a page needs on-demand rendering.

Cloudflare Workers Builds deploys `main` to production and every other branch to a Preview URL. Headers, rollback, and the record of moving luzmai.com off Azure: [`docs/deploy.md`](docs/deploy.md).

## Design

The design source is a private Claude Design canvas, linked from the Linear issue LUZWEB-4. Its snapshot, the assets, and the sync procedure are in `design/` (start with `design/README.md`). The design tokens are in `src/styles/tokens.css`.

## Building pages

- `src/layouts/BaseLayout.astro` is every page's frame: `<html lang>`, the Inter Tight font (Astro Fonts API, `astro.config.ts`), the skip link, the header, `<main>`, and the footer. A page passes `lang` and `title`.
- `src/components/` holds the shared pieces of the Componentes artboard. A page composes them and does not restyle them.
- The header's and the footer's words are in `src/i18n/ui.ts`. Components take their text as props or slots.
- Focus has one style, in `src/styles/global.css`: a 2 px navy ring, 2 px out, on the element's corners. A dark section or card carries `data-surface="dark"`, and the ring inside it turns paper.
- `/styleguide` shows every component and variant, for review against Componentes. It is `noindex`.
- `compressHTML` is `true`: Astro's default drops the space between two inline elements written on separate lines.
