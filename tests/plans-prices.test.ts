import { describe, expect, it } from "vitest";
import { planPrices } from "../src/i18n/sections/plans";

/*
 * docs/claims-and-words.md rule 5: every price shows its total with IVA beside it. The totals are
 * written out in src/i18n/sections/plans.ts; this checks each is the price with 13 % IVA, to the cent.
 */
describe("plan prices", () => {
  it.each(Object.entries(planPrices))(
    "gives %s a total that is its price with 13 %% IVA",
    (_plan, { price, total }) => {
      expect(total).toBe(Math.round(price * 113) / 100);
    },
  );
});
