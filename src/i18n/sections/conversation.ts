/*
 * Luzmai Assistant's example conversation, shared by Home's products scene and the Assistant
 * page's hero (src/components/ChatCard.astro). It is the short form the product has when the first
 * message brings the name and a contact.
 */
import type { Lang } from "../routing";

const es = {
  initials: "SA",
  business: "Salón Aurora",
  time: "Hoy, 9:04 PM",
  // As Luzmai Assistant writes, in the order it follows: the customer's messages are the odd ones.
  messages: [
    "Hola, quiero un corte mañana a las 10:30. Soy Mariana Solís, 8888\u00a01001.",
    "Hola, le escribe el asistente de inteligencia artificial de Salón Aurora. Corte de cabello, mañana a las 10:30\u00a0a.\u00a0m. ¿Me confirma si está correcto?",
    "Sí, gracias.",
    "Su cita quedó registrada, a nombre de Mariana Solís.",
  ],
};

const en: typeof es = {
  initials: "SA",
  business: "Salón Aurora",
  time: "Today, 9:04 PM",
  messages: [
    "Hi, I'd like a haircut tomorrow at 10:30. I'm Mariana Solís, 8888\u00a01001.",
    "Hello, you are chatting with the artificial intelligence assistant of Salón Aurora. Haircut, tomorrow at 10:30\u00a0a.\u00a0m. Do you confirm this booking?",
    "Yes, thank you.",
    "Your booking is made, under the name Mariana Solís.",
  ],
};

const conversation: Record<Lang, typeof es> = { es, en };

export default conversation;
