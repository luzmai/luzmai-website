/*
 * The assistant page's copy. Spanish is the Assistant artboard's, word for word
 * (design/canvas/Assistant.dc.html, the cards, the manners and the later items from its data
 * block). The meta title is the product's name and the header's summary of it (src/i18n/ui.ts); the
 * meta description is the heading and the lead, shortened, with the header's "Próximamente". "Próximamente" is the header's `soon` key in
 * src/i18n/ui.ts. The shape is home.ts's: `en` is typed as `typeof es`.
 *
 * The English says what Luzmai Assistant will do, never that it is available now: the product is
 * in development (the note), and the English carries the same claim as the Spanish, not a stronger
 * one (docs/claims-and-words.md).
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Luzmai Assistant — Asistente con inteligencia artificial",
    description:
      "Un asistente con inteligencia artificial que conoce su negocio. Atiende a sus clientes, le responde a usted y acompaña a su equipo. Próximamente.",
  },
  eyebrow: "Luzmai Assistant",
  heading: "Un asistente con inteligencia artificial que conoce su negocio.",
  lead: "Trabaja con la misma agenda, los mismos servicios y los mismos clientes de Luzmai Business. Atiende a sus clientes, le responde a usted y acompaña a su equipo.",
  cta: "Probar Luzmai Business",
  ctaNote: "Su agenda puede empezar hoy.",
  conversation: {
    label:
      "Ejemplo de una conversación: un cliente pide una cita y el asistente le ofrece los horarios libres",
    initials: "SA",
    business: "Salón Aurora",
    role: "Asistente con inteligencia artificial",
    // The times are the artboard's, on the 24-hour clock, as the footer's support hours write them.
    question: "Hola, ¿tienen espacio mañana para un corte?",
    answer:
      "¡Hola! Mañana hay espacio a las 10:30 y a las 15:00. ¿Cuál le sirve?",
    choice: "A las 10:30, por favor.",
  },
  ways: {
    eyebrow: "Tres formas de ayudar",
    title: "Para sus clientes, para usted y para su equipo.",
    cards: [
      {
        title: "Para sus clientes",
        text: "Atiende el WhatsApp de su negocio con lo que usted ofrece y los horarios que de verdad están libres.",
        items: [
          "Responde qué ofrece y cuánto cuesta",
          "Agenda, cambia y cancela citas",
          "Habla con las palabras de su negocio",
        ],
      },
      {
        title: "Para usted",
        text: "Su asistente personal. Pregúntele lo que necesita saber de su negocio, sin abrir una pantalla.",
        items: [
          "Su agenda del día y de la semana",
          "Cómo va el mes",
          "Qué servicios se piden más",
        ],
      },
      {
        title: "Para su equipo",
        text: "Dentro de Luzmai Business, acompaña a quien está aprendiendo y hace el trabajo repetido.",
        items: [
          "Crea servicios cuando se lo piden",
          "Explica cómo se usa cada pantalla",
          "Lleva a donde hace falta",
        ],
      },
    ],
  },
  agenda: {
    eyebrow: "Una sola agenda",
    title: "Lo que agenda el asistente, lo ve su equipo.",
    body: "Luzmai Assistant usa la misma agenda, los mismos servicios y los mismos clientes de Luzmai Business. Una cita es la misma, la cree su equipo, su herramienta de chat o el asistente.",
    mannersTitle: "Cómo se comporta",
    manners: [
      "Dice que es un asistente con inteligencia artificial.",
      "Le pasa la conversación a su equipo cuando hace falta.",
      "Usa sus palabras: cita o reserva, cliente o paciente.",
    ],
  },
  later: {
    eyebrow: "Después",
    title: "Lo que viene después.",
    items: [
      {
        title: "Enlaces de pago",
        text: "Para que sus clientes paguen una cita desde la conversación.",
      },
      {
        title: "Campañas programadas",
        text: "Mensajes a sus clientes con las herramientas que usted ya usa, como ManyChat o n8n, o por API.",
      },
    ],
  },
  closing: {
    heading: "Empiece hoy con Luzmai Business.",
    body: "Su agenda, sus servicios y sus clientes pueden estar en Luzmai desde hoy. Luzmai Assistant trabajará con lo que usted ya tiene.",
    cta: "Probar Luzmai",
    note: "Luzmai Assistant está en desarrollo. Lo que describe esta página puede cambiar antes de su lanzamiento. Precio por anunciar.",
  },
};

const en: typeof es = {
  meta: {
    title: "Luzmai Assistant — AI assistant",
    description:
      "An AI assistant that will know your business. It will attend to your customers, answer you, and support your team. Coming soon.",
  },
  eyebrow: "Luzmai Assistant",
  heading: "An AI assistant that will know your business.",
  lead: "It will work with the same schedule, the same services, and the same customers as Luzmai Business. It will attend to your customers, answer you, and support your team.",
  cta: "Try Luzmai Business",
  ctaNote: "Your schedule can start today.",
  conversation: {
    label:
      "Example of a conversation: a customer asks for a booking and the assistant offers the free times",
    initials: "SA",
    business: "Salón Aurora",
    role: "AI assistant",
    // The times as Intl writes them for en-US, the admin's English format, never split over a line.
    question: "Hi, do you have an opening tomorrow for a haircut?",
    answer:
      "Hi! Tomorrow there are openings at 10:30\u00a0AM and 3:00\u00a0PM. Which works for you?",
    choice: "10:30\u00a0AM, please.",
  },
  ways: {
    eyebrow: "Three ways to help",
    title: "For your customers, for you, and for your team.",
    cards: [
      {
        title: "For your customers",
        text: "It will answer your business's WhatsApp with what you offer and the times that are truly free.",
        items: [
          "Answers what you offer and what it costs",
          "Creates, changes, and cancels bookings",
          "Speaks in your business's words",
        ],
      },
      {
        title: "For you",
        text: "Your personal assistant. You will be able to ask it what you need to know about your business, without opening a screen.",
        items: [
          "Your schedule for the day and the week",
          "How the month is going",
          "Which services are requested most",
        ],
      },
      {
        title: "For your team",
        text: "Inside Luzmai Business, it will guide whoever is learning and do the repetitive work.",
        items: [
          "Creates services when asked",
          "Explains how each screen is used",
          "Takes people where they need to go",
        ],
      },
    ],
  },
  agenda: {
    eyebrow: "One schedule",
    title: "What the assistant books, your team will see.",
    body: "Luzmai Assistant will use the same schedule, the same services, and the same customers as Luzmai Business. A booking will be the same whether your team, your chat tool, or the assistant creates it.",
    mannersTitle: "How it will behave",
    manners: [
      "It will say it is an AI assistant.",
      "It will hand the conversation to your team when needed.",
      "It will use your words: booking or reservation, customer or patient.",
    ],
  },
  later: {
    eyebrow: "Later",
    title: "What comes later.",
    items: [
      {
        title: "Payment links",
        text: "So your customers can pay for a booking from the conversation.",
      },
      {
        title: "Scheduled campaigns",
        text: "Messages to your customers through the tools you already use, such as ManyChat or n8n, or through the API.",
      },
    ],
  },
  closing: {
    heading: "Start today with Luzmai Business.",
    body: "Your schedule, your services, and your customers can be in Luzmai starting today. Luzmai Assistant will work with what you already have.",
    cta: "Try Luzmai",
    note: "Luzmai Assistant is in development. What this page describes may change before launch. Price to be announced.",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
