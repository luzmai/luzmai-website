/*
 * What Luzmai Business costs by how many people attend: the plan cards and the calculator read it,
 * and the calculator's script runs it in the browser, so it holds no words. The rule is the Terms'
 * (2.4) and Business View §1.8: one person is Basic; two or more are Plus, which holds ten, and
 * each person past the tenth is charged apart. There is no upper limit to the team.
 */

/**
 * US dollars a month: the price before IVA and the total with 13 % IVA, which is what the business
 * pays (docs/claims-and-words.md rule 5). `extraPerson` is Plus's price for each person past 10.
 */
export const planPrices = {
  basic: { price: 29, total: 32.77 },
  plus: { price: 49, total: 55.37 },
  extraPerson: { price: 5, total: 5.65 },
};

const plusPeople = 10;

/**
 * The plan for a number of people who attend, with its price: `extra` people past Plus's ten,
 * `price` before IVA, and `total` with it, to the cent.
 */
export function planFor(people: number) {
  const plan = people <= 1 ? ("basic" as const) : ("plus" as const);
  const extra = Math.max(0, people - plusPeople);
  const price = planPrices[plan].price + extra * planPrices.extraPerson.price;
  return { plan, extra, price, total: Math.round(price * 113) / 100 };
}
