/*
 * The plans band's copy (src/components/sections/Plans.astro), shown on the home page and on the
 * Business page. Same shape as a page dictionary (src/i18n/pages/home.ts): `es` is the source and
 * the Inicio artboard's, word for word; `en` is typed as `typeof es`; no `as const`.
 * tests/i18n-dictionaries.test.ts reads every file in this folder too.
 *
 * Prices are in `planPrices`, not in the words: one number for both languages, written by
 * `formatPrice` in the page's language. The two sentences that hold a price are functions of the
 * formatted prices. Plan names are names, the same in both languages (the glossary).
 *
 * `carousel` names the controls the cards get below lg, where they are a carousel: the buttons,
 * one per plan, and the position a screen reader hears when the centered plan changes.
 */
import type { Lang } from "../routing";

/** The plans' names: names, never translated (the glossary, "Subscription"). */
export const planNames = {
  basic: "Basic",
  plus: "Plus",
  premium: "Premium",
};

/**
 * US dollars a month: the price before IVA and the total with 13 % IVA, which is what the business
 * pays (docs/claims-and-words.md rule 5). `extraPerson` is Plus's price for each person past 10.
 */
export const planPrices = {
  basic: { price: 29, total: 32.77 },
  plus: { price: 49, total: 55.37 },
  extraPerson: { price: 5, total: 5.65 },
};

const es = {
  eyebrow: "Planes",
  title: "Elija su plan según cuántas personas atienden.",
  lead: "Sin límite mensual de citas. Las cuentas de su equipo no tienen costo. Precios mensuales en dólares estadounidenses.",
  perMonth: "+ IVA al mes",
  withTax: (total: string) => `${total} con IVA`,
  basic: {
    description: "Para un profesional independiente, sin personal.",
    featuresIntro: "Incluye:",
    features: [
      "1 persona que atiende",
      "Catálogo, agenda, citas, seguimientos y clientes",
      "Recordatorios por correo antes de cada cita",
      "Conexión con su herramienta de chat",
      "Las cuentas de su equipo no tienen costo",
    ],
  },
  plus: {
    pill: "Para equipos",
    description:
      "Para un negocio con personal: un spa, un salón, una academia.",
    featuresIntro: "Todo lo de Basic, más:",
    features: ["Hasta 10 personas que atienden"],
    extraPerson: (price: string, total: string) =>
      `Cada persona más: ${price} + IVA al mes (${total} con IVA)`,
  },
  premium: {
    description: "Para quien tiene varios negocios propios.",
    price: "Pronto",
    priceDetail: "Precio por anunciar",
    featuresIntro: "Incluirá:",
    features: [
      "Todos sus negocios con una sola cuenta",
      "Cada negocio con sus propias citas, clientes y equipo",
    ],
  },
  // An add-on, not a plan. Its price is not published; when it is, it goes in this strip.
  assistant: {
    text: "Se agrega a cualquier plan. Responde por WhatsApp a sus clientes y crea sus citas.",
    cta: "Conocer Luzmai Assistant",
  },
  carousel: {
    roleDescription: "carrusel",
    previous: "Ver plan anterior",
    next: "Ver plan siguiente",
    show: (name: string) => `Ver plan ${name}`,
    position: (current: number, total: number) => `Plan ${current} de ${total}`,
  },
  conditionsLabel: "Condiciones",
  conditions: [
    "Prueba de 14 días, sin tarjeta.",
    "Luzmai no le cobra automáticamente.",
    "Cancele cuando quiera.",
  ],
};

const en: typeof es = {
  eyebrow: "Plans",
  title: "Choose your plan by how many people attend.",
  lead: "No monthly limit on bookings. Your team's accounts cost nothing. Monthly prices in US dollars.",
  perMonth: "+ IVA a month",
  withTax: (total: string) => `${total} with IVA`,
  basic: {
    description: "For an independent professional with no staff.",
    featuresIntro: "Includes:",
    features: [
      "1 person who attends",
      "Catalog, scheduling, bookings, follow-ups, and customers",
      "Email reminders before each booking",
      "Connection to your chat tool",
      "Your team's accounts cost nothing",
    ],
  },
  plus: {
    pill: "For teams",
    description: "For a business with staff: a spa, a salon, a school.",
    featuresIntro: "Everything in Basic, and:",
    features: ["Up to 10 people who attend"],
    extraPerson: (price: string, total: string) =>
      `Each additional person: ${price} + IVA a month (${total} with IVA)`,
  },
  premium: {
    description: "For an owner of several businesses.",
    price: "Coming soon",
    priceDetail: "Price to be announced",
    featuresIntro: "It will include:",
    features: [
      "All your businesses with one account",
      "Each business with its own bookings, customers, and team",
    ],
  },
  assistant: {
    text: "An add-on to any plan. It answers your customers on WhatsApp and creates their bookings.",
    cta: "Learn about Luzmai Assistant",
  },
  carousel: {
    roleDescription: "carousel",
    previous: "Show the previous plan",
    next: "Show the next plan",
    show: (name: string) => `Show the ${name} plan`,
    position: (current: number, total: number) => `Plan ${current} of ${total}`,
  },
  conditionsLabel: "Conditions",
  conditions: [
    "14-day trial, no card needed.",
    "Nothing is charged automatically.",
    "Cancel any time.",
  ],
};

export default { es, en } satisfies Record<Lang, typeof es>;
