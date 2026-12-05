/*
 * The Business page's copy, in the shape of src/i18n/pages/home.ts: `es` is the source, `en` is
 * typed as `typeof es`, no `as const`.
 *
 * Spanish is the Business artboard's (design/canvas/Main.dc.html), word for word, lists included
 * (from its `text/x-dc` block). "Sus datos" is docs/claims-and-words.md's wording (rules 2, 3, 4,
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
      "Agenda en línea y reserva de citas para negocios que atienden con cita, conectada a la herramienta de chat que ya usa. Prueba de 14 días, sin tarjeta.",
  },
  hero: {
    title: "Su agenda, sus clientes y su equipo, en orden.",
    lead: "Agenda en línea y reserva de citas para negocios que atienden con cita. Sus servicios, sus clientes y su equipo en un solo lugar, conectados a la herramienta de chat que ya usa.",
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
    eyebrow: "El problema",
    title: "Su negocio ya recibe mensajes. Lo difícil viene después.",
    body: "Sus clientes escriben por WhatsApp, Instagram o Facebook. Alguien tiene que responder qué ofrece y qué horarios hay libres, y después anotar la cita en otro lugar. Ese trabajo es manual, lento y fácil de equivocar.",
    items: [
      "Un horario ofrecido dos veces.",
      "Un precio recordado mal.",
      "Una cita que vive en un chat.",
    ],
  },
  features: {
    eyebrow: "Qué incluye",
    title: "Todo lo que una cita necesita, en un solo lugar.",
    items: [
      {
        title: "Catálogo",
        text: "Sus servicios y productos en un solo lugar, con duración y precio.",
      },
      {
        title: "Agenda",
        text: "El horario semanal de cada recurso, con sus franjas y días cerrados.",
      },
      {
        title: "Citas",
        text: "Cree, confirme y reprograme citas. Usted decide si se confirman solas.",
      },
      {
        title: "Clientes",
        text: "Cada cliente con su historial de citas.",
      },
      {
        title: "Recordatorios",
        text: "Recordatorios por correo antes de cada cita, y un correo cuando se confirma, se cancela o se reprograma.",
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
    body: "Luzmai no recibe los mensajes de sus clientes: eso lo hace la herramienta de chat que usted ya usa. Luzmai le da sus ofertas, sus horarios libres y la cita creada.",
    steps: [
      {
        title: "Cree un token y copie las tres direcciones",
        text: "Desde Configuración, sin armar nada.",
      },
      {
        title: "Conecte su herramienta de chat",
        text: "ManyChat hoy. n8n y Make llaman a las mismas operaciones.",
      },
      {
        title: "Su herramienta consulta y reserva",
        text: "Las citas llegan a la misma agenda que usa su equipo.",
      },
    ],
    operationsTitle: "Tres operaciones",
    operations: ["Listar ofertas", "Consultar horarios libres", "Crear cita"],
    note: "Una cita es la misma, la cree su equipo en el panel o su herramienta de chat.",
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
      "Online scheduling and booking for appointment-led businesses, connected to the chat tool you already use. 14-day trial, no card needed.",
  },
  hero: {
    title: "Your schedule, your customers, and your team, in order.",
    lead: "Online scheduling and booking for appointment-led businesses. Your services, your customers, and your team in one place, connected to the chat tool you already use.",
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
    eyebrow: "The problem",
    title: "Your business already gets messages. The hard part comes after.",
    body: "Your customers write on WhatsApp, Instagram, or Facebook. Someone has to answer what you offer and which times are free, and then write the booking down somewhere else. That work is manual, slow, and easy to get wrong.",
    items: [
      "A time offered twice.",
      "A price remembered wrong.",
      "A booking that lives in a chat.",
    ],
  },
  features: {
    eyebrow: "What's included",
    title: "Everything a booking needs, in one place.",
    items: [
      {
        title: "Catalog",
        text: "Your services and products in one place, with duration and price.",
      },
      {
        title: "Scheduling",
        text: "The weekly hours of each resource, with its ranges and closed dates.",
      },
      {
        title: "Bookings",
        text: "Create, confirm, and reschedule bookings. You decide whether they are confirmed automatically.",
      },
      {
        title: "Customers",
        text: "Each customer with their booking history.",
      },
      {
        title: "Reminders",
        text: "Email reminders before each booking, and an email when one is confirmed, canceled, or rescheduled.",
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
    body: "Luzmai does not receive your customers' messages: the chat tool you already use does that. Luzmai gives it your offerings, your free times, and the booking once it is created.",
    steps: [
      {
        title: "Create a token and copy the three addresses",
        text: "From Settings, with nothing to build.",
      },
      {
        title: "Connect your chat tool",
        text: "ManyChat today. n8n and Make call the same operations.",
      },
      {
        title: "Your tool checks and books",
        text: "Bookings arrive in the same schedule your team uses.",
      },
    ],
    operationsTitle: "Three operations",
    operations: ["List offerings", "Free times", "Create booking"],
    note: "A booking is the same whether your team creates it in the admin or your chat tool does.",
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
