import { describe, expect, it } from "vitest";
import { planFor, planPrices } from "../src/plans/price";

/*
 * docs/claims-and-words.md rule 5: every price shows its total with IVA. The totals of the cards
 * are written out in src/plans/price.ts; this checks each is the price with 13 % IVA, to the cent,
 * and that the calculator's rule is the Terms': one person Basic, two to ten Plus, five dollars
 * for each person past the tenth.
 */
describe("plan prices", () => {
  it.each(Object.entries(planPrices))(
    "gives %s a total that is its price with 13 %% IVA",
    (_plan, { price, total }) => {
      expect(total).toBe(Math.round(price * 113) / 100);
    },
  );
});

describe("the plan for a number of people", () => {
  it.each([
    [1, { plan: "basic", extra: 0, price: 29, total: 32.77 }],
    [2, { plan: "plus", extra: 0, price: 49, total: 55.37 }],
    [10, { plan: "plus", extra: 0, price: 49, total: 55.37 }],
    [11, { plan: "plus", extra: 1, price: 54, total: 61.02 }],
    [14, { plan: "plus", extra: 4, price: 69, total: 77.97 }],
    [999, { plan: "plus", extra: 989, price: 4994, total: 5643.22 }],
  ])("is right for %i", (people, expected) => {
    expect(planFor(people)).toEqual(expected);
  });
});
