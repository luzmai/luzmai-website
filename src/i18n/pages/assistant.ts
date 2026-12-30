/*
 * The assistant page's copy. The first card is what Luzmai Assistant does today; the other two are
 * what comes later, so each carries the header's `soon` word (src/i18n/ui.ts) and is written in
 * the future. No price is published: when it is, it goes in the hero's note and in the plans'
 * strip (src/i18n/sections/plans.ts). The shape is home.ts's: `en` is typed as `typeof es`, and
 * carries the same claim as the Spanish, not a stronger one (docs/claims-and-words.md).
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Luzmai Assistant — Asistente con inteligencia artificial",
    description:
      "Un asistente con inteligencia artificial que responde por WhatsApp a los clientes que usted elija y agenda sus citas. Se agrega a cualquier plan.",
  },
  eyebrow: "Luzmai Assistant",
  heading: "Un asistente con inteligencia artificial que conoce su negocio.",
  lead: "Responde a los clientes que usted elija en el WhatsApp de su negocio, y agenda, cambia y cancela citas en la misma agenda de Luzmai Business.",
  cta: "Probar Luzmai Business",
  ctaNote: "Luzmai Assistant se agrega a cualquier plan.",
  conversation: {
    label:
      "Ejemplo de una conversación: un cliente pide una cita y el asistente le ofrece los horarios libres",
    initials: "SA",
    business: "Salón Aurora",
    role: "Asistente con inteligencia artificial",
    // As Luzmai Assistant writes: it says it is an AI, asks for a name and a contact, and writes "a. m.".
    question: "Hola, ¿tienen espacio mañana para un corte?",
    answer:
      "Hola, le escribe el asistente de inteligencia artificial de Salón Aurora. Mañana hay espacio a las 10:30\u00a0a.\u00a0m. y a las 3:00\u00a0p.\u00a0m. ¿Cuál le sirve? Indíqueme también su nombre completo y un teléfono o correo.",
    choice: "A las 10:30\u00a0a.\u00a0m. Soy Ana Mora, ana@example.com.",
  },
  ways: {
    eyebrow: "Tres formas de ayudar",
    title: "Para sus clientes, para usted y para su equipo.",
    cards: [
      {
        title: "Para sus clientes",
        soon: false,
        text: "Atiende con lo que usted ofrece y los horarios que de verdad están libres.",
        items: [
          "Responde qué servicios ofrece y sus precios",
          "Agenda, cambia y cancela citas",
          "Usted sigue usando WhatsApp Business en el mismo número",
        ],
      },
      {
        title: "Para usted",
        soon: true,
        text: "Su asistente personal. Podrá preguntarle lo que necesita saber de su negocio, sin abrir una pantalla.",
        items: [
          "Su agenda del día y de la semana",
          "Cómo va el mes",
          "Qué servicios se piden más",
        ],
      },
      {
        title: "Para su equipo",
        soon: true,
        text: "Dentro de Luzmai Business, acompañará a quien está aprendiendo y hará el trabajo repetido.",
        items: [
          "Creará servicios cuando se lo pidan",
          "Explicará cómo se usa cada pantalla",
          "Llevará a donde hace falta",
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
      "Le avisa por correo cuando un cliente necesita a una persona.",
      "Usted elige a quién le responde.",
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
    heading: "Empiece con Luzmai Business.",
    body: "Pruébelo 14 días, sin tarjeta. Cuando quiera agregar Luzmai Assistant, escríbanos a soporte@luzmai.com.",
    cta: "Probar Luzmai",
    note: "Luzmai Assistant es un servicio aparte de Luzmai Business. Meta le cobra directamente a su negocio los mensajes de WhatsApp que tengan costo.",
  },
};

const en: typeof es = {
  meta: {
    title: "Luzmai Assistant — AI assistant",
    description:
      "An AI assistant that answers the customers you choose on WhatsApp and creates, changes, and cancels their bookings. An add-on to any plan.",
  },
  eyebrow: "Luzmai Assistant",
  heading: "An AI assistant that knows your business.",
  lead: "It answers the customers you choose on your business's WhatsApp, and creates, changes, and cancels bookings in the same schedule as Luzmai Business.",
  cta: "Try Luzmai Business",
  ctaNote: "Luzmai Assistant is an add-on to any plan.",
  conversation: {
    label:
      "Example of a conversation: a customer asks for a booking and the assistant offers the free times",
    initials: "SA",
    business: "Salón Aurora",
    role: "AI assistant",
    // As Luzmai Assistant writes in English, "a. m." included; the times are never split over a line.
    question: "Hi, do you have an opening tomorrow for a haircut?",
    answer:
      "Hello, you are chatting with the artificial intelligence assistant of Salón Aurora. Tomorrow there are openings at 10:30\u00a0a.\u00a0m. and 3:00\u00a0p.\u00a0m. Which works for you? Please also tell me your full name and a phone or email.",
    choice: "10:30\u00a0a.\u00a0m. I am Ana Mora, ana@example.com.",
  },
  ways: {
    eyebrow: "Three ways to help",
    title: "For your customers, for you, and for your team.",
    cards: [
      {
        title: "For your customers",
        soon: false,
        text: "It answers with what you offer and the times that are truly free.",
        items: [
          "Answers what services you offer and their prices",
          "Creates, changes, and cancels bookings",
          "You keep using WhatsApp Business on the same number",
        ],
      },
      {
        title: "For you",
        soon: true,
        text: "Your personal assistant. You will be able to ask it what you need to know about your business, without opening a screen.",
        items: [
          "Your schedule for the day and the week",
          "How the month is going",
          "Which services are requested most",
        ],
      },
      {
        title: "For your team",
        soon: true,
        text: "Inside Luzmai Business, it will guide whoever is learning and do the repetitive work.",
        items: [
          "Will create services when asked",
          "Will explain how each screen is used",
          "Will take people where they need to go",
        ],
      },
    ],
  },
  agenda: {
    eyebrow: "One schedule",
    title: "What the assistant books, your team sees.",
    body: "Luzmai Assistant uses the same schedule, the same services, and the same customers as Luzmai Business. A booking is the same whether your team, your chat tool, or the assistant creates it.",
    mannersTitle: "How it behaves",
    manners: [
      "It says it is an AI assistant.",
      "It emails you when a customer needs a person.",
      "You choose who it answers.",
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
    heading: "Start with Luzmai Business.",
    body: "Try it for 14 days, no card needed. When you want to add Luzmai Assistant, write to us at soporte@luzmai.com.",
    cta: "Try Luzmai",
    note: "Luzmai Assistant is a separate service from Luzmai Business. Meta charges your business directly for the WhatsApp messages that have a cost.",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
