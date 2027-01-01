/*
 * The plans band's copy (src/components/sections/Plans.astro), shown on the home page and on the
 * Business page. Same shape as a page dictionary (src/i18n/pages/home.ts): `es` is the source and
 * the Inicio artboard's, word for word; `en` is typed as `typeof es`; no `as const`.
 * tests/i18n-dictionaries.test.ts reads every file in this folder too.
 *
 * Prices are in src/plans/price.ts, not in the words: one number for both languages, written by
 * `formatPrice` in the page's language. The two sentences that hold a price are functions of the
 * formatted prices. Plan names are in src/i18n/plan-names.ts, the same in both languages.
 *
 * `calculator` is the green card's copy. Its script fills the sentences in the browser, so they
 * hold placeholders ({base}, {count}, {each}, {net}, {plan}, {total}) and not functions.
 *
 * `carousel` names the controls the cards get below lg, where they are a carousel: the buttons,
 * one per plan, and the position a screen reader hears when the centered plan changes.
 */
import type { Lang } from "../routing";

const es = {
  eyebrow: "Planes",
  title: "Elija su plan según cuántas personas atienden.",
  lead: "Sin límite mensual de citas. Las cuentas de su equipo no tienen costo. Precios mensuales en dólares estadounidenses.",
  perMonth: "+ IVA al mes",
  withTax: (total: string) => `${total} con IVA`,
  /** What both plans have, under the number of people of each. */
  featuresIntro: "Incluye:",
  features: [
    "Catálogo, agenda, citas, seguimientos y clientes",
    "Recordatorios por correo antes de cada cita",
    "Conexión con su herramienta de chat",
    "Las cuentas de su equipo no tienen costo",
  ],
  basic: {
    description: "Para un profesional independiente, sin personal.",
    people: "1 persona que atiende",
  },
  plus: {
    pill: "Para equipos",
    description:
      "Para un negocio con personal: un spa, un salón, una academia.",
    people: "Hasta 10 personas que atienden",
    extraPerson: (price: string, total: string) =>
      `Cada persona más: ${price} + IVA al mes (${total} con IVA)`,
  },
  calculator: {
    title: "Calcule su plan",
    question: "¿Cuántas personas atienden en su negocio?",
    fewer: "Una persona menos",
    more: "Una persona más",
    yourPlan: "Le corresponde",
    perMonth: "al mes, con IVA",
    sumOne: "{base} + 1 persona × {each} =",
    sumMany: "{base} + {count} personas × {each} =",
    net: "{net} + IVA",
    announce: "{plan}: {total} al mes, con IVA",
    free: "Recepción y administración entran sin costo. Los espacios y los equipos tampoco cuentan.",
    several: "¿Tiene varios negocios?",
    write: "Escríbanos.",
  },
  // An add-on, not a plan. Its price is not published; when it is, it goes in this strip.
  assistant: {
    text: "Se agrega a cualquier plan. Responde a los clientes que usted elija y agenda sus citas.",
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
    // True while a business pays by hand: it changes the day a card is charged by itself.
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
  featuresIntro: "Includes:",
  features: [
    "Catalog, scheduling, bookings, follow-ups, and customers",
    "Email reminders before each booking",
    "Connection to your chat tool",
    "Your team's accounts cost nothing",
  ],
  basic: {
    description: "For an independent professional with no staff.",
    people: "1 person who attends",
  },
  plus: {
    pill: "For teams",
    description: "For a business with staff: a spa, a salon, a school.",
    people: "Up to 10 people who attend",
    extraPerson: (price: string, total: string) =>
      `Each additional person: ${price} + IVA a month (${total} with IVA)`,
  },
  calculator: {
    title: "Work out your plan",
    question: "How many people attend in your business?",
    fewer: "One person fewer",
    more: "One person more",
    yourPlan: "Your plan is",
    perMonth: "a month, with IVA",
    sumOne: "{base} + 1 person × {each} =",
    sumMany: "{base} + {count} people × {each} =",
    net: "{net} + IVA",
    announce: "{plan}: {total} a month, with IVA",
    free: "Reception and administration join at no cost. Spaces and equipment do not count either.",
    several: "Do you have several businesses?",
    write: "Write to us.",
  },
  assistant: {
    text: "An add-on to any plan. It answers the customers you choose and books their appointments.",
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
