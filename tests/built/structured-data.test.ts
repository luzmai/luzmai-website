import { describe, expect, it } from "vitest";
import { planPrices } from "../../src/i18n/sections/plans";
import { builtPages } from "./dist";

/*
 * The JSON-LD of every built page (src/seo/structured-data.ts): one script that parses, with the
 * Organization first, and Luzmai Business with its two plans only on /business and /en/business,
 * priced at the totals with IVA of src/i18n/sections/plans.ts. The types are checked by
 * `pnpm check` (schema-dts); this checks the output.
 */
interface Node {
  "@type": string;
  [key: string]: unknown;
}

const pages = builtPages().map(({ path, html }) => {
  const scripts = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ].map(([, json]) => json);
  return { path, scripts };
});
const graph = (json: string): Node[] => JSON.parse(json)["@graph"];
const businessPages = ["/business", "/en/business"];

describe("structured data", () => {
  it.each(pages)(
    "gives $path one JSON-LD script that parses",
    ({ scripts }) => {
      expect(scripts).toHaveLength(1);
      expect(() => JSON.parse(scripts[0] ?? "")).not.toThrow();
    },
  );

  it.each(pages)("puts the Organization first on $path", ({ scripts }) => {
    expect(graph(scripts[0] ?? "{}")[0]).toMatchObject({
      "@type": "Organization",
      name: "Luzmai",
      url: "https://luzmai.com/",
      logo: "https://luzmai.com/logo.png",
      email: "soporte@luzmai.com",
    });
  });

  it.each(pages)("names no profile in sameAs on $path", ({ scripts }) => {
    expect(scripts[0]).not.toContain("sameAs");
  });

  it.each(pages.filter(({ path }) => !businessPages.includes(path)))(
    "describes no SoftwareApplication on $path",
    ({ scripts }) => {
      expect(graph(scripts[0] ?? "{}").map((node) => node["@type"])).toEqual([
        "Organization",
      ]);
    },
  );

  it.each(businessPages)(
    "prices Basic and Plus on %s at the plans' monthly totals with IVA, in US dollars",
    (path) => {
      const scripts = pages.find((page) => page.path === path)?.scripts ?? [];
      const application = graph(scripts[0] ?? "{}").find(
        (node) => node["@type"] === "SoftwareApplication",
      );

      expect(application?.offers).toEqual(
        [
          ["Basic", planPrices.basic.total],
          ["Plus", planPrices.plus.total],
        ].map(([name, price]) =>
          expect.objectContaining({
            "@type": "Offer",
            name,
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
          }),
        ),
      );
    },
  );
});
