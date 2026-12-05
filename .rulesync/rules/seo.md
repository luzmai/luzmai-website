---
description: Metadata, canonical URLs, hreflang, sitemap, structured data, and social cards
globs: ["src/**", "public/**", "astro.config.ts"]
---

# SEO

Read `seo` from the locked stack skills before changing metadata, the sitemap, or structured data. The pieces below are built once by the SEO issue (LUZWEB-12) and used by every page.

## Every page

- One SEO component sets the `<title>`, the meta description, the canonical URL, the `hreflang` alternates, and the Open Graph and Twitter cards. A page passes its values to it; a page does not write its own `<meta>` tags.
- The title and the description are unique per page and per language, and come from the page's copy dictionary like any other text.
- The canonical URL is absolute, on `https://luzmai.com`, with no trailing slash, and matches the URL the page is served at.
- `hreflang`: each page names its Spanish and English versions, and `x-default` points to Spanish.
- One Open Graph image per page, 1200 × 630, generated at build time from the brand.

## The whole site

- `@astrojs/sitemap` with the i18n alternates. `robots.txt` points to the sitemap.
- A page that is not for search (`/styleguide`) is `noindex` and out of the sitemap.
- The 404 page is designed, in both languages, and answers with status 404.
- JSON-LD: `Organization` on every page; `SoftwareApplication` on `/business` with the plans as `Offer`, priced as `docs/claims-and-words.md` rule 5 says. `sameAs` only for profiles that exist. Structured data never claims more than the page shows.
- Search Console is verified by a DNS record, not a meta tag.

## Do not

- Do not add keywords meta, hidden text, or copy written for crawlers instead of people.
- Do not change a published URL without a 301 from the old one.
