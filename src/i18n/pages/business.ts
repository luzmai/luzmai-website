/*
 * The Business page's copy, in the shape of src/i18n/pages/home.ts: `es` is the source, `en` is
 * typed as `typeof es`, no `as const`.
 *
 * Spanish is the Business artboard's (design/canvas/Main.dc.html), word for word, lists included
 * (from its `text/x-dc` block), except the meta description. The two cases (a bot in the
 * business's chat tool, or its team answering), the conditional chat tool, and the example
 * conversation are the owner's decision of 2026-12-07, written against docs/claims-and-words.md
 * rules 16, 17 and 19 and §1. In Luzmai's own voice a free time is "cupo" ("cupos libres"), as the
 * glossary and the admin's "Cupos libres" say; "horario" is a resource's weekly hours. The example
 * conversation is the business's bot, in the business's own words. "Sus datos" is docs/claims-and-words.md's wording (rules 2, 3, 4,
 * 14, 15, 18); English carries the same claims, no stronger. The hero's label ("Luzmai Business")
 * comes from src/i18n/ui.ts and the plans band from src/i18n/sections/plans.ts.
 *
 * English takes the glossary's English column and the admin's own English (luzmai-core,
 * messages/en.json): the three operations are the admin's and the API's names.
 */
import type { Lang } from "../routing";

const es = {
  meta: {
    title: "Luzmai Business — Agenda en línea y reserva de citas",
    description:
      "Agenda en línea y reserva de citas para negocios que atienden con cita. Si su chat tiene un bot, puede conectarlo. Prueba de 14 días, sin tarjeta.",
  },
  hero: {
    title: "Su agenda, sus clientes y su equipo, en orden.",
    lead: "Agenda en línea y reserva de citas para negocios que atienden con cita. Sus servicios, sus clientes y su equipo en un solo lugar. Si su chat tiene un bot, puede conectarlo a su agenda.",
    cta: "Probar Luzmai",
    trial: "Prueba de 14 días, sin tarjeta.",
  },
  agenda: {
    label: "Ejemplo de la agenda de un día",
    today: "Citas de hoy",
    free: "Libres hoy",
    confirmed: "Confirmado",
    pending: "Pendiente",
    bookings: [
      { service: "Corte de cabello", who: "Ana Rojas · con Sofía" },
      { service: "Manicura", who: "Carlos Mora · con Lucía" },
      { service: "Tinte", who: "Laura Jiménez · con Sofía" },
      { service: "Corte de cabello", who: "Diego Vargas · con Andrés" },
    ],
  },
  problem: {
    eyebrow: "Quién responde",
    title: "Sus clientes le escriben para pedir una cita.",
    // The one sentence of the page that names WhatsApp, Instagram and Facebook: where customers
    // write, never something Luzmai connects to (docs/claims-and-words.md, rules 16 and 19).
    where: "Le escriben por WhatsApp, Instagram o Facebook.",
    body: "Luzmai Business no recibe esos mensajes. Les da una sola agenda, con sus servicios y sus cupos libres, a quienes responden: un bot en su herramienta o su equipo.",
    cases: [
      {
        title: "Si su chat ya tiene un bot",
        text: "Su herramienta, como ManyChat, n8n o Make, muestra sus servicios y los cupos libres, y crea la cita en su agenda por sí sola.",
      },
      {
        title: "Si su equipo responde",
        text: "Todos ven los mismos cupos libres y crean las citas en la misma agenda, para que nadie ofrezca dos veces el mismo cupo.",
      },
    ],
    assistant: {
      text: "Y si quiere que alguien responda por usted, Luzmai Assistant atiende el WhatsApp de su negocio.",
      cta: "Conocer Luzmai Assistant",
    },
  },
  features: {
    eyebrow: "Qué incluye",
    title: "Todo lo que una cita necesita, en un solo lugar.",
    items: [
      {
        title: "Catálogo",
        text: "Sus servicios y productos, con duración y precio. Si un servicio tiene variantes, cada una lleva el suyo.",
      },
      {
        title: "Agenda",
        text: "El horario semanal de cada recurso, con sus franjas y días cerrados.",
      },
      {
        title: "Citas",
        text: "Cree, confirme y reprograme citas, también las que se repiten. Usted decide si se confirman solas.",
      },
      {
        title: "Clientes y seguimientos",
        text: "Cada cliente con su historial de citas, y las fechas pendientes que no son una cita, como una llamada o una renovación.",
      },
      {
        title: "Recordatorios",
        text: "Recordatorios por correo de cada cita y cada seguimiento, y un correo cuando una cita se confirma, se cancela o se reprograma.",
      },
      {
        title: "Equipo",
        text: "Invite a su equipo con tres roles fijos. Las cuentas de su equipo no tienen costo.",
      },
    ],
  },
  chat: {
    eyebrow: "Para su herramienta de chat",
    title: "La conversación se queda en su chat. La agenda, en Luzmai.",
    body: "Su herramienta de chat recibe los mensajes y lleva la conversación. Luzmai le da sus servicios y sus cupos libres, y crea la cita en su agenda.",
    steps: [
      {
        title: "Cree un token y copie las tres direcciones",
        text: "Desde Configuración. Del lado de Luzmai, eso es todo.",
      },
      {
        title: "Conecte su herramienta de chat",
        text: "En ManyChat, n8n o Make, arme un flujo que use las tres operaciones.",
      },
      {
        title: "Su herramienta consulta y reserva",
        text: "Las citas llegan a la misma agenda que usa su equipo.",
      },
    ],
    flowLabel: "Del chat a su agenda",
    tool: "Su herramienta de chat",
    operationsTitle: "Tres operaciones",
    operations: ["Listar ofertas", "Consultar cupos libres", "Crear cita"],
    agenda: "Su agenda en Luzmai",
    // The booking the example conversation creates, as it appears in the agenda.
    booking: { service: "Corte de cabello", when: "mañana 14:00" },
    note: "Una cita es la misma, la cree su equipo en el panel o su herramienta de chat.",
  },
  // The example beside the flow: a made-up salon, the agenda example's services and free times.
  // The times are on the 24-hour clock, as the agenda example writes them.
  conversation: {
    label: "Ejemplo de conversación",
    initials: "SA",
    business: "Salón Aurora",
    role: "Bot del negocio",
    customer: "Cliente",
    bot: "Bot",
    ask: "Hola, quisiera una cita para mañana.",
    serviceQuestion: "¡Hola! Con gusto. ¿Qué servicio desea?",
    services: ["Corte de cabello", "Manicura", "Tinte"],
    serviceChoice: "Corte de cabello.",
    timesQuestion: "Mañana tengo estos horarios disponibles:",
    times: ["11:30", "14:00", "16:30"],
    timeChoice: "A las 14:00, por favor.",
    confirmation:
      "Listo. Su cita quedó confirmada: corte de cabello, mañana a las 14:00.",
  },
  data: {
    eyebrow: "Sus datos",
    title: "Lo que hacemos con sus datos, y lo que no.",
    facts: [
      {
        title: "Cada negocio, separado",
        text: "Cada negocio está separado de los demás en la base de datos.",
      },
      {
        title: "Copias de seguridad diarias",
        text: "Las medidas que aplicamos, entre ellas las copias diarias, están en el Contrato de Encargo.",
      },
      {
        title: "Dónde están sus datos",
        text: "Los datos se guardan en Brasil. El correo pasa por un proveedor en Estados Unidos.",
      },
      {
        title: "Sin fines propios",
        text: "Luzmai no vende sus datos, no los usa para fines propios ni entrena modelos de inteligencia artificial con ellos.",
      },
      {
        title: "Ley de Costa Rica",
        text: "Contrato de Encargo escrito sobre la Ley 8968 de Costa Rica.",
      },
      {
        // The claims page's "99,5 %", with a no-break space (U+00A0) so "%" never falls onto a line of its own.
        title: "Disponibilidad y soporte",
        text: "Procuramos una disponibilidad del 99,5\u00a0%. Primera respuesta en un día hábil.",
      },
    ],
  },
  closing: {
    title: "Pruebe Luzmai Business 14 días.",
    body: "Sin tarjeta. No se cobra nada por sí solo.",
    cta: "Probar Luzmai",
  },
};

const en: typeof es = {
  meta: {
    title: "Luzmai Business — Online scheduling and booking",
    description:
      "Online scheduling and booking for appointment-led businesses. If your chat has a bot, you can connect it. 14-day trial, no card needed.",
  },
  hero: {
    title: "Your schedule, your customers, and your team, in order.",
    lead: "Online scheduling and booking for appointment-led businesses. Your services, your customers, and your team in one place. If your chat has a bot, you can connect it to your schedule.",
    cta: "Try Luzmai",
    trial: "14-day trial, no card needed.",
  },
  agenda: {
    label: "Example of one day's schedule",
    today: "Today's bookings",
    free: "Free today",
    confirmed: "Confirmed",
    pending: "Pending",
    bookings: [
      { service: "Haircut", who: "Ana Rojas · with Sofía" },
      { service: "Manicure", who: "Carlos Mora · with Lucía" },
      { service: "Hair color", who: "Laura Jiménez · with Sofía" },
      { service: "Haircut", who: "Diego Vargas · with Andrés" },
    ],
  },
  problem: {
    eyebrow: "Who answers",
    title: "Your customers write to you to ask for a booking.",
    where: "They write on WhatsApp, Instagram, or Facebook.",
    body: "Luzmai Business does not receive those messages. It gives one schedule, with your services and your free times, to those who answer: a bot in your tool or your team.",
    cases: [
      {
        title: "If your chat already has a bot",
        text: "Your tool, such as ManyChat, n8n, or Make, shows your services and the free times, and creates the booking in your schedule on its own.",
      },
      {
        title: "If your team answers",
        text: "Everyone sees the same free times and creates bookings in the same schedule, so that no one offers the same time twice.",
      },
    ],
    assistant: {
      text: "And if you want someone to answer for you, Luzmai Assistant attends to your business's WhatsApp.",
      cta: "Learn about Luzmai Assistant",
    },
  },
  features: {
    eyebrow: "What's included",
    title: "Everything a booking needs, in one place.",
    items: [
      {
        title: "Catalog",
        text: "Your services and products, with duration and price. If a service has variants, each one has its own.",
      },
      {
        title: "Scheduling",
        text: "The weekly hours of each resource, with its ranges and closed dates.",
      },
      {
        title: "Bookings",
        text: "Create, confirm, and reschedule bookings, including the ones that repeat. You decide whether they are confirmed automatically.",
      },
      {
        title: "Customers and follow-ups",
        text: "Each customer with their booking history, and the pending dates that are not a booking, such as a call or a renewal.",
      },
      {
        title: "Reminders",
        text: "Email reminders of each booking and each follow-up, and an email when a booking is confirmed, canceled, or rescheduled.",
      },
      {
        title: "Team",
        text: "Invite your team with three fixed roles. Your team's accounts cost nothing.",
      },
    ],
  },
  chat: {
    eyebrow: "For your chat tool",
    title: "The conversation stays in your chat. The schedule, in Luzmai.",
    body: "Your chat tool receives the messages and carries the conversation. Luzmai gives it your services and your free times, and creates the booking in your schedule.",
    steps: [
      {
        title: "Create a token and copy the three addresses",
        text: "From Settings. On Luzmai's side, that is all.",
      },
      {
        title: "Connect your chat tool",
        text: "In ManyChat, n8n, or Make, build a flow that uses the three operations.",
      },
      {
        title: "Your tool checks and books",
        text: "Bookings arrive in the same schedule your team uses.",
      },
    ],
    flowLabel: "From your chat to your schedule",
    tool: "Your chat tool",
    operationsTitle: "Three operations",
    operations: ["List offerings", "Free times", "Create booking"],
    agenda: "Your schedule in Luzmai",
    booking: { service: "Haircut", when: "tomorrow 2:00 PM" },
    note: "A booking is the same whether your team creates it in the admin or your chat tool does.",
  },
  // The times as Intl writes them for en-US, the agenda example's English clock.
  conversation: {
    label: "Example conversation",
    initials: "SA",
    business: "Salón Aurora",
    role: "The business's bot",
    customer: "Customer",
    bot: "Bot",
    ask: "Hi, I'd like a booking for tomorrow.",
    serviceQuestion: "Hi! Happy to help. Which service would you like?",
    services: ["Haircut", "Manicure", "Hair color"],
    serviceChoice: "Haircut.",
    timesQuestion: "These are tomorrow's free times:",
    times: ["11:30 AM", "2:00 PM", "4:30 PM"],
    timeChoice: "2:00 PM, please.",
    confirmation:
      "Done. Your booking is confirmed: haircut, tomorrow at 2:00 PM.",
  },
  data: {
    eyebrow: "Your data",
    title: "What we do with your data, and what we don't.",
    facts: [
      {
        title: "Each business, separate",
        text: "Each business is kept separate from the others in the database.",
      },
      {
        title: "Daily backups",
        text: "The measures we apply, daily backups among them, are in the Data Processing Agreement.",
      },
      {
        title: "Where your data is",
        text: "Data is stored in Brazil. Email passes through a provider in the United States.",
      },
      {
        title: "No purposes of our own",
        text: "Luzmai does not sell your data, use it for its own purposes, or train artificial intelligence models with it.",
      },
      {
        title: "Costa Rican law",
        text: "Data Processing Agreement written under Costa Rica's Ley 8968.",
      },
      {
        // The percentage as Intl writes it for en-US ("99.5%").
        title: "Availability and support",
        text: "We aim for 99.5% availability. First reply within one business day.",
      },
    ],
  },
  closing: {
    title: "Try Luzmai Business for 14 days.",
    body: "No card needed. Nothing is charged automatically.",
    cta: "Try Luzmai",
  },
};

export default { es, en } satisfies Record<Lang, typeof es>;
