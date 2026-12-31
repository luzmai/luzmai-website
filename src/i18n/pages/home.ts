/*
 * The home page's copy. Every page's copy file has this shape: `es` is the source, `en` is typed
 * as `typeof es`, so a key missing from English, or one English adds, fails `pnpm check`. Lists
 * and nested objects follow the same rule. The default export is the pair, keyed by language;
 * tests/i18n-dictionaries.test.ts reads every file in this folder and checks that both languages
 * hold the same keys, the same list lengths, and no empty string.
 *
 * A page reads its language's half: `home[lang].hero.title`. `meta` is the page's <title> and meta
 * description (src/components/Seo.astro): written only from the page's own approved sentences,
 * within docs/claims-and-words.md, and 120 to 160 characters (tests/seo-meta.test.ts).
 *
 * Do not write `as const` on `es`: `en: typeof es` would then demand the Spanish strings
 * themselves. An indexable page ships in Spanish and English in the same pull request;
 * `pnpm check:built` fails a page whose other language was not built.
 *
 * Spanish is the Inicio artboard's (design/canvas/Home.dc.html), word for word. The product
 * names, "Productos", "Nosotros", and "Próximamente" come from src/i18n/ui.ts; the plans band
 * from src/i18n/sections/plans.ts.
 *
 * The hero's title is its three lines, which hold at every width (src/components/Lines.astro). Its
 * lead is one sentence, at the lead size. The hero names no tool: one is named in a "works with"
 * claim only after a working recipe against the production API (docs/claims-and-words.md, rule
 * 19; docs/launch-check.md). Both meta descriptions leave out the title's sentence, which the
 * <title> already says, to stay within 160 characters. They are the lead, the Luzmai Business
 * statement of the products band without "Su agenda", which the lead already says, and the trial
 * line.
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Luzmai — Que su negocio le devuelva tiempo",
    description:
      "Su agenda en línea, lista para el bot de su chat. Sus servicios, sus clientes y su equipo, en un solo lugar. Prueba de 14 días, sin tarjeta.",
  },
  hero: {
    title: ["Que su negocio", "le devuelva", "tiempo"],
    lead: "Su agenda en línea, lista para el bot de su chat.",
    cta: "Probar Luzmai",
    trial: "Prueba de 14 días, sin tarjeta.",
  },
  carousel: {
    label: "Videos de presentación",
    roleDescription: "carrusel",
    slides: ["Ver video 1 de 3", "Ver video 2 de 3", "Ver video 3 de 3"],
    pause: "Pausar los videos",
    play: "Reanudar los videos",
  },
  products: {
    title: [
      "De día o de noche, su negocio avanza",
      "mientras usted atiende lo importante.",
    ],
    scene: {
      label:
        "Ejemplo: a las 9:04 de la noche una clienta pide una cita por mensaje, el asistente se la agenda y la cita aparece en la agenda del negocio",
    },
    more: "Conocer más",
    about: (product: string) => `sobre ${product}`,
    business: {
      statement:
        "Su agenda, su equipo, sus clientes, sus seguimientos y mucho más.",
    },
    // It answers only the people the business lists: "a todos" is written the day the app offers it.
    assistant: {
      statement:
        "Informa, agenda, cambia y cancela citas en su WhatsApp, con quien usted elija.",
    },
  },
  story: {
    title: ["Todo buen producto", "nace de una buena historia."],
    body: "Esta es la nuestra: Luzmai lleva el nombre de Luz María, madre, emprendedora y siempre al servicio de los demás.",
    link: "Leer la historia de Luz María",
    alt: "Manos de una abuela que amasan sobre la mesa de la cocina",
  },
};

const en: typeof es = {
  meta: {
    title: "Luzmai — Let your business give you back your time",
    description:
      "Your online schedule, ready for your chat's bot. Your services, your customers, and your team, in one place. 14-day trial, no card needed.",
  },
  hero: {
    title: ["Let your business", "give you back", "your time"],
    lead: "Your online schedule, ready for your chat's bot.",
    cta: "Try Luzmai",
    trial: "14-day trial, no card needed.",
  },
  carousel: {
    label: "Introduction videos",
    roleDescription: "carousel",
    slides: ["Show video 1 of 3", "Show video 2 of 3", "Show video 3 of 3"],
    pause: "Pause the videos",
    play: "Resume the videos",
  },
  products: {
    title: [
      "Day or night, your business moves forward",
      "while you take care of what matters.",
    ],
    scene: {
      label:
        "Example: at 9:04 at night a customer asks for a booking by message, the assistant books it, and the booking appears in the business's schedule",
    },
    more: "Learn more",
    about: (product: string) => `about ${product}`,
    business: {
      statement: "Your schedule, team, customers, follow-ups, and much more.",
    },
    assistant: {
      statement:
        "It answers, books, reschedules, and cancels on your WhatsApp, for whoever you choose.",
    },
  },
  story: {
    title: ["Every good product", "is born from a good story."],
    body: "This is ours: Luzmai is named after Luz María, mother, entrepreneur, and always at the service of others.",
    link: "Read Luz María's story",
    alt: "A grandmother's hands kneading dough on the kitchen table",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
