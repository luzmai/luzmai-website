> **This is a copy. Do not edit it by hand.**
> Source: `luzmai/luzmai-core`, `docs/design/claims-and-words.md`, read at commit `a001884ea1df75187ac2cd0019ca0074a31d6733` (the file last changed in `a001884ea1df75187ac2cd0019ca0074a31d6733`, 2026-12-07). Copied on 2026-12-07.
> On this site it wins over any page copy, the design canvas's included. When the source changes, copy it again, whole, with a new header, in its own pull request (`.rulesync/rules/claims.md`).
> Paths and links below are the source repository's.

# Claims and words

**Owner:** the Product Owner. **Read first** by whoever writes the public site, a sales text, a mail, or a message that describes Luzmai Business.

What Luzmai Business may say about itself, and what it may not, with the source of each rule. The words of the admin are in [`glossary.md`](glossary.md); this page is about claims.

This page is not legal advice. Every rule comes from the legal research and the published documents, which no lawyer reviewed:

| Short name | File |
| --- | --- |
| dictamen | `docs/research/legal/dictamen.md` (Q*n* is its question *n*; "contrast" is its last section) |
| niches | `docs/research/legal/niches.md` |
| market | `docs/research/legal/market-comparison.md` |
| second opinion | `docs/research/legal/second-opinion.md` |
| Terms, DPA | `src/server/legal/texts/terms/2.1.es.md` and `2.1.dpa.es.md` |
| protocols | `docs/operations/processor-protocols.md` |

**Confidence** is the research's own: *high* when an official text says it plainly, *medium* when a norm is in tension or no authority has ruled, *low* when it is a reading. *Fact* means the rule states what the product or the contract does today; it changes when they change.

A published legal text always wins over this page. When a new version is published, this page is updated in the same pull request.

## 1. The one description

> Luzmai Business es una agenda: una herramienta en línea de agenda y reserva de citas para negocios que atienden con cita.

That is the sentence of the Terms (§2). A public text may shorten it. It may not widen it.

## 2. The rules

| # | Rule | Say | Never say | Source | Confidence |
| --- | --- | --- | --- | --- | --- |
| 1 | **Luzmai is an agenda, and nothing a norm asks a business to keep.** It is not a clinical record, not certified medical software, and not the guest register of a lodging. | "agenda", "reserva de citas", "sus citas", "historial de citas" | "expediente", "historia clínica", "historial" alone beside a patient, "ficha del paciente", "software médico", "registro de huéspedes", "check-in" | Terms §2; dictamen Q8 ("describir con precisión lo que el servicio hace y no hace") and contrast, point 6; niches §1.1, §2.2; market §1.2, point 8; second opinion, "Decisiones para el lanzamiento" | High |
| 2 | **No certification, and no claim of compliance.** Luzmai has no third-party security certification, is not registered with the PRODHAB (no one has to be), and no lawyer reviewed its documents. | "Las medidas que aplicamos están en el Contrato de Encargo." | "certificado", "auditado", "cumple con la Ley 8968", "compliant", "HIPAA", "avalado por", "registrado ante la PRODHAB", "revisado por abogados" | Terms §2 (last sentence) and its opening note; dictamen Q5; market §2 (Setmore and Reservo say the same of themselves) | Fact. The research names no advertising norm: see §4 |
| 3 | **Security is a list of measures, never an outcome.** Name a measure of the DPA's Annex 2, in its words. Encryption is HTTPS in transit and Google Cloud's default at rest. | "Cada negocio está separado de los demás en la base de datos." "Copias de seguridad diarias." | "seguro", "100 % seguro", "seguridad bancaria", "cifrado de extremo a extremo", "a prueba de" | DPA Annex 2; Terms §2, §15; protocols §3 | Fact |
| 4 | **Availability is a target.** 99,5 % of each calendar month, with no service credit. Support answers on business days. | "Procuramos una disponibilidad del 99,5 %." "Primera respuesta en un día hábil." | "garantizado", "SLA", "sin caídas", "siempre disponible", "soporte 24/7" | Terms §12, §15; dictamen Q8 ("un objetivo de disponibilidad, no una garantía") | High |
| 5 | **A price shows its total.** In US dollars, the price before IVA and, beside it, the total with IVA, which is what the business pays. A payment in colones uses the Banco Central's sell rate. Plans are paid by the month; there is no price for another period. | "US$29 + IVA (US$32,77 con IVA) al mes" | A price with no total; "desde US$29"; a yearly price | Decreto 37899-MEIC art. 36 (dictamen, contrast, "Precio final con IVA"); Ley 6826 art. 10 (dictamen Q9); Terms §7, §10 | High |
| 6 | **The trial and the charge, as they are.** 14 days, no card. Nothing is charged by itself: each period starts with a payment the business makes. | "Prueba de 14 días, sin tarjeta." "No se cobra nada por sí solo." | "gratis" for anything past the trial; "renovación automática" | Terms §9, §10 | Fact |
| 7 | **Product copy states no refund rule.** The rule is in the Terms only (§11), as four cases. (1) Cancelling gives no refund and no proration: the business keeps the service to the end of the paid month. (2) The first payment comes back only when consumer protection law gives the right of withdrawal: asked for within 8 business days of paying, returned within 8 calendar days. (3) A payment made in error or twice is returned, and that is not a refund. (4) What the law gives after a breach by Luzmai stays. The one proration: the unused part of a period, when a law or a provider forces a change inside a paid period. No screen, mail, or sales text offers a refund, and none says there is no refund. | "Cancele cuando quiera. Conserva el servicio hasta el final del mes pagado." To a question about refunds: the link to the Terms, §11 | "sin reembolsos", "no reembolsable", "reembolso garantizado", "le devolvemos su dinero", "reembolso del primer pago", and any other refund promise or refusal | Terms §11, §2, §19 (Product Owner decision of 2026-12-04, LUZ-339); Ley 7472 arts. 40 and 42(e), Decreto 37899-MEIC arts. 72, 73, 75 (dictamen summary point 2, Q7, Q15); second opinion §3, "Retracto", "Reembolso ordinario" ("Evitar «sin reembolsos bajo ninguna circunstancia»"), and "Cambios y suspensión" | Fact. Whether a small business is a consumer, and so has the withdrawal: medium (dictamen Q7) |
| 8 | **Data is not deleted for a missed payment, and that is not "never".** A business 12 months in a row in read-only may be closed and deleted, after two notices, 60 and 15 days before. | "No borramos sus datos por falta de pago." | "nunca se borra", "para siempre", "sus datos están a salvo pase lo que pase" | Terms §9, "Negocios sin actividad"; dictamen Q11, Q12 | Medium: the principle is the law's; 12 months is the contract's number |
| 9 | **What is unlimited, exactly.** A plan limits only its count of people. Accounts to enter the admin are free and unlimited. Bookings, customers, API calls, and mail have no quantity limit, within the limits against abuse. | "Las cuentas de su equipo no tienen costo." "Sin límite mensual de citas." | "todo ilimitado", "correos ilimitados" with no mention of the limits against abuse | Terms §5, §7 | Fact |
| 10 | **A booking mail carries no promotion.** One promotional line turns it into commercial mail, which needs prior consent and a free way out. The foot names Luzmai as a plain statement, with no slogan and no link that sells. | "{businessName} envía este correo con Luzmai." | A slogan, an offer, "Cree su agenda en Luzmai", a banner | Ley 8642 art. 44; Decreto 35205 arts. 5 c), 31, 32; Decreto 37899-MEIC art. 200 (niches §2.6); Terms §5 | High for mail. Low for a WhatsApp message (dictamen Q17) |
| 11 | **Notes are administrative.** They are for the team, and not for diagnoses, treatments, results, health conditions, or the confidential content of a case. | "Notas para su equipo." | "notas clínicas", "historial del paciente", "ficha", "guarde todo sobre su paciente" | Terms §5; niches §1.2; Ley 8968 arts. 9 and 31 a); Código de Ética Médica art. 62 | High |
| 12 | **No claim about health data, and no example that names a condition.** A booking with a generic service is not sensitive data; one whose service names a condition or a procedure can be. | Example services: "Consulta", "Medicina General", "Corte de cabello" | "apto para datos de salud", "para historias clínicas"; an example such as "Control de VIH" | dictamen Q3 and its "Precisión posterior"; PRODHAB Resolución 337-2022 (niches §1.1) | Medium |
| 13 | **The roles have their legal names.** The business is the *responsable* of its customers' data. Luzmai is its *encargado*. Google Cloud and Resend are *subencargados*. | "encargado", "responsable", "subencargados" | "intermediario tecnológico" for Luzmai; "Luzmai es dueño de los datos" | dictamen Q2; DPA | High |
| 14 | **The countries are named.** Data is stored in Brazil and mail passes through a provider in the United States. | "Los datos se guardan en Brasil." | "en Costa Rica", "sus datos no salen del país"; "no es una transferencia internacional" as an argument | Terms §6; dictamen Q4; second opinion, "Producto y alcance" (a location is verified before it is promised) | Medium: Reglamento art. 40 against Ley 8968 art. 31 f) |
| 15 | **What Luzmai does not do with the data.** It does not sell it, use it for its own ends, or train artificial intelligence models with it. | The same sentence | Anything wider, such as "nadie más ve sus datos" | Terms §6; protocols §1, §2 | Fact |
| 16 | **Luzmai is not the chat, the assistant, or the cashier.** It does not receive WhatsApp, Instagram, or Facebook messages, is not a chat tool, and collects no payment for the business. The chat tool is the business's own provider. Luzmai Assistant, a separate product not yet released, may be named on the public site as an AI assistant that is coming soon, and only with "muy pronto" beside it; the phrase never describes Luzmai Business. | "Conecte su herramienta de chat." "Su asistente con inteligencia artificial, muy pronto." (Luzmai Assistant only) | "chatbot", "responde por WhatsApp", "asistente con inteligencia artificial", "cobre sus citas" | Terms §2, §4; dictamen Q17; Product Owner decision of 2026-12-05 for Luzmai Assistant (LUZWEB-21) | Fact |
| 17 | **No promised result.** Luzmai does not guarantee that customers attend, or a commercial result. | "Recordatorios por correo antes de cada cita." | "elimine las inasistencias", "llene su agenda", "garantizado" | Terms §15 | Fact |
| 18 | **A contract written on Costa Rican law is a fair argument.** A public data processing agreement on Ley 8968, accepted with the Terms. No superlative: the comparison read twenty companies, not the market. | "Contrato de Encargo escrito sobre la Ley 8968 de Costa Rica." | "el único", "el primero", "ningún otro" | dictamen, Part 2, "Cómo vende un SaaS extranjero"; market §1.2, point 1 | Medium |
| 19 | **"Works with" names only what is verified.** A tool is named, or its logo shown, only after a working recipe against the production API (list services, free times, create booking). The row names the business's chat or automation tool, never the network behind it: no WhatsApp, Instagram, Messenger, or Meta name or logo. A logo is the company's own file, used as its brand rules allow, with no link. | "Funciona con ManyChat, n8n y Make" (each verified before launch) | "Funciona con cualquier chat", "integración con WhatsApp", a WhatsApp or Instagram logo, "integración oficial", "partner" | Business View §1.5 and §1.6 (ManyChat is the first consumer; n8n and Make call the same contract); rule 16; Product Owner decision of 2026-12-07 (LUZWEB-22) | Fact |

## 3. Words

**"Clínica" stays.** The research has no rule against the word, and it uses "clínicas" itself as the name of the niche. What it restricts is what Luzmai claims to be for a clinic (rules 1, 11, and 12), and its verdict for the niche is "hace falta un cambio de producto, no hay bloqueo" (niches §2.1). "Nicho" is the research's word for a market segment, not for a kind of business: "Tipo de negocio: Nicho" would name nothing. The preset and its words ("Clínica", "Paciente", "Pacientes") are ADR-0005's decision, and the research is silent on them. Two conditions travel with the word:

* a page that sells to clinics waits for the caption of the notes fields (LUZ-326), which the research marks `[blocking]` before selling to that niche (niches §2.1, §3);
* a beauty clinic with health professionals is a health service (niches §2.4), so rules 11 and 12 hold for it too.

**"Agenda" is the product's noun** in a sentence about what Luzmai is (rule 1). The menu word Scheduling and the business's own names follow the glossary and ADR-0005.

**"Prueba", "IVA", and the plan names** follow the glossary, "Subscription".

## 4. Where the research is silent

No rule was written for these. A text that needs one asks first.

* **Advertising law.** The research did not read the norms on misleading or comparative advertising (Ley 7472 and its regulation beyond the articles cited above). Rules 2, 3, and 17 rest on what the Terms state, not on an advertising norm.
* **Testimonials, logos of customers, and numbers of users.** The logos of the tools that call the API are rule 19.
* **Cookies and analytics on the public site** (dictamen, Part 6, point 11: not verified).
* **Luzmai's own mails to an owner** about the trial and the plan. Ley 8642 art. 44 was read for a business's mails to its customers, not for these.
* **A "soon" item in the menu**, such as Payments.
* **Renaming a word**, "clínica" or any other.

## 5. Audit of 2026-12-04

Checked against §2: both message files, the mail templates, the Plan page, the glossary, the brief, and the Business View's sales sentences.

| Finding | Rule | Outcome |
| --- | --- | --- |
| Customers' subtitle said "su historial", which reads as a patient's history under the Clinic preset | 1 | Changed to "sus {bookings}" in both languages |
| The Business View said data is "never deleted for non-payment", twice | 8 | Changed to the Terms' rule |
| The Business View's service commitment pointed to Terms 1.0 and gave the maintenance window an end | 4 | Changed to Terms 2.0 §12 |
| The notes fields do not say what they are not for, the customer's or the booking's | 11 | LUZ-326, which should name both fields |
| The reminder is the only booking mail with the service name in its subject, and the daily mail and the calendar entry carry it too | 12 | LUZ-331, which names three mails and should name these |
| The Plan page and the founding line show a yearly price | 5 | LUZ-323 |
| The Plan page says "sus primeros 12 meses pagados"; the Terms and the product count 12 calendar months | 5 | LUZ-316 decides the rule; the copy follows it |
| The Plan page does not say the first payment can be refunded | 7 | Withdrawn on the same day: rule 7 changed with Terms 2.1 (LUZ-339), no screen states a refund rule, and the proposed issue (LUZ-338) is canceled |
| "No se borra nada" on the read-only card and mail is true of the state and silent on the 12 months | 8 | Kept; the notices of LUZ-327 are where the 12 months are told |
| Booking mails, their foot, and the pages their links open carry no promotion | 10 | Kept as they are |
| Prices on the Plan page and in the owner's mails show the total with IVA | 5 | Kept as they are |
