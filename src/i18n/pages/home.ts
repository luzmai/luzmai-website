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
 * lead is two sentences, each on its own line: the first at the lead size, the second smaller.
 * `worksWith` names the tools that call Luzmai Business's operations, as names: no official logo
 * of theirs may be shown in the site's one tone (docs/credits.md). Both meta descriptions leave
 * out the title's sentence, which the <title> already says, to stay within 160 characters.
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Luzmai — Que su negocio le devuelva tiempo",
    description:
      "Su agenda en línea, lista para el bot de su chat. Sus clientes reservan en el mismo chat donde ya le escriben. Prueba de 14 días, sin tarjeta.",
  },
  hero: {
    title: ["Que su negocio", "le devuelva", "tiempo"],
    lead: [
      "Su agenda en línea, lista para el bot de su chat.",
      "Sus clientes reservan en el mismo chat donde ya le escriben.",
    ],
    worksWith: {
      label: "Funciona con",
      tools: ["ManyChat", "n8n", "Make"],
    },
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
    title: "Un mismo propósito, devolverle tiempo.",
    business: {
      statement:
        "Su agenda, sus servicios, sus clientes y su equipo, en un solo lugar.",
      cta: "Conocer Luzmai Business",
      today: "Citas de hoy",
      confirmed: "Confirmado",
      pending: "Pendiente",
      services: ["Corte de cabello", "Manicura"],
    },
    assistant: {
      statement:
        "Un asistente con inteligencia artificial que conoce su negocio y le ayuda a manejarlo.",
      cta: "Conocer Luzmai Assistant",
      rows: [
        {
          title: "Para sus clientes",
          text: "Los atiende por WhatsApp, agenda y cambia sus citas.",
        },
        {
          title: "Para usted",
          text: "Le responde sobre su agenda, sus servicios y sus números.",
        },
        {
          title: "Para su equipo",
          text: "Dentro de Luzmai Business: crea servicios y enseña a usarlo.",
        },
      ],
    },
  },
  story: {
    title: ["Todo buen producto", "nace de una buena historia."],
    body: "Luzmai lleva el nombre de Luz María: repostera, comerciante, madre y emprendedora, siempre al servicio de los demás.",
    closing: ["Esta es la nuestra.", "Escribamos juntos la de su negocio."],
    link: "Leer la historia de Luz María",
    alt: "Manos de una abuela que amasan sobre la mesa de la cocina",
  },
};

const en: typeof es = {
  meta: {
    title: "Luzmai — Let your business give you back your time",
    description:
      "Your online schedule, ready for your chat's bot. Your customers book in the same chat where they already message you. 14-day trial, no card needed.",
  },
  hero: {
    title: ["Let your business", "give you back", "your time"],
    lead: [
      "Your online schedule, ready for your chat's bot.",
      "Your customers book in the same chat where they already message you.",
    ],
    worksWith: {
      label: "Works with",
      tools: ["ManyChat", "n8n", "Make"],
    },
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
    title: "One purpose: to give you back your time.",
    business: {
      statement:
        "Your schedule, your services, your customers, and your team, in one place.",
      cta: "Learn about Luzmai Business",
      today: "Today's bookings",
      confirmed: "Confirmed",
      pending: "Pending",
      services: ["Haircut", "Manicure"],
    },
    assistant: {
      statement:
        "An AI assistant that will know your business and help you run it.",
      cta: "Learn about Luzmai Assistant",
      rows: [
        {
          title: "For your customers",
          text: "Will attend to them on WhatsApp, and book and change their bookings.",
        },
        {
          title: "For you",
          text: "Will answer you about your schedule, your services, and your numbers.",
        },
        {
          title: "For your team",
          text: "Inside Luzmai Business: will create services and teach how to use it.",
        },
      ],
    },
  },
  story: {
    title: ["Every good product", "is born from a good story."],
    body: "Luzmai is named after Luz María: baker, merchant, mother, and entrepreneur, always serving others.",
    closing: ["This is ours.", "Let's write yours together."],
    link: "Read Luz María's story",
    alt: "A grandmother's hands kneading dough on the kitchen table",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
