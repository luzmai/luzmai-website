/*
 * The site's JSON-LD, typed with schema-dts (Google's Schema.org types), so `pnpm check` refuses a
 * property or a value type Schema.org does not define. It says only what the pages show
 * (.rulesync/rules/seo.md): the organization on every page, and Luzmai Business with its two
 * priced plans on /business. No `sameAs` until Luzmai has real profiles, no rating, no review.
 */
import type {
  Graph,
  Offer,
  Organization,
  SoftwareApplication,
  Thing,
} from "schema-dts";
import type { Lang } from "../i18n/routing";
import { planNames } from "../i18n/plan-names";
import plans from "../i18n/sections/plans";
import { ui } from "../i18n/ui";
import { planPrices } from "../plans/price";

const organizationId = (site: URL) => new URL("/#organization", site).href;

/**
 * Luzmai, the company: its name, its address, its logo, and support's mailbox, the one the footer
 * shows.
 */
export function organization(site: URL): Organization {
  const email = ui.es.supportEmail;
  return {
    "@type": "Organization",
    "@id": organizationId(site),
    name: ui.es.logoName,
    url: new URL("/", site).href,
    logo: new URL("/logo.png", site).href,
    email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email,
    },
  };
}

/**
 * A plan as an offer: the total with IVA, which is what the business pays, in US dollars, by the
 * month (docs/claims-and-words.md rule 5). The number is plans.ts's, never retyped.
 */
function offer(plan: "basic" | "plus", lang: Lang, url: string): Offer {
  const price = planPrices[plan].total;
  return {
    "@type": "Offer",
    name: planNames[plan],
    description: plans[lang][plan].description,
    url,
    price,
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "USD",
      valueAddedTaxIncluded: true,
      unitCode: "MON",
      billingDuration: "P1M",
    },
  };
}

/**
 * Luzmai Business on its own page, in that page's language: the page's description, and Basic and
 * Plus with their prices.
 */
export function softwareApplication(
  site: URL,
  lang: Lang,
  page: { url: string; description: string; plansAnchor: string },
): SoftwareApplication {
  const plansUrl = `${page.url}#${page.plansAnchor}`;
  return {
    "@type": "SoftwareApplication",
    name: ui[lang].business,
    description: page.description,
    url: page.url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: lang,
    publisher: { "@id": organizationId(site) },
    offers: [offer("basic", lang, plansUrl), offer("plus", lang, plansUrl)],
  };
}

/** Every node of a page in one script, the Organization first. */
export function graph(nodes: Thing[]): Graph {
  return { "@context": "https://schema.org", "@graph": nodes };
}
