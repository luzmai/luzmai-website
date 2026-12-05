---
description: What a page of the site may claim about Luzmai, from docs/claims-and-words.md
alwaysApply: true
---

# Claims

**Canonical:** `docs/claims-and-words.md`, this repository's copy of `luzmai-core`'s `docs/design/claims-and-words.md`. Its header names the source commit and the date it was copied.

- **It wins over any page copy,** the design canvas's included. A sentence that breaks one of its rules is not published, whoever wrote it. Flag it, quote the rule, and ask.
- Read it before writing or changing any sentence that describes Luzmai, a plan, a price, the trial, security, data, availability, or support.
- The **one description** (§1) may be shortened on a page. It is never widened.
- Use the **Say** column's wording where a rule gives one. Never write a **Never say** phrase, in either language. The English page carries the same claim, not a stronger one.
- **Prices** show the total with IVA beside the price before IVA, in US dollars, by the month (rule 5). No "desde", no yearly price.
- **Security, availability, and results** are stated as measures and targets, never as outcomes or guarantees (rules 2, 3, 4, 17).
- **No refund rule** appears on the site, for or against (rule 7). A refund question links to the Terms.
- **Where the research is silent** (§4: testimonials, customer logos, user counts, cookies and analytics, a "soon" item), the text asks the Product Owner first. Analytics is Cloudflare Web Analytics, cookieless, and nothing else (LUZWEB-14).
- **Luzmai Assistant** is a separate product, coming soon. Rule 16 ("Luzmai is not the chat, the assistant, or the cashier"; never "asistente con inteligencia artificial") is about Luzmai Business only. The Assistant page's own copy was approved by the Product Owner in the design canvas on 2026-12-05 (`design/canvas/Assistant.dc.html`: "Un asistente con inteligencia artificial que conoce su negocio."), and that page follows it. Nothing on the site attributes the assistant's abilities to Luzmai Business.

## Keeping the copy current

The copy changes only when its source changes. When `luzmai-core` changes `docs/design/claims-and-words.md` or publishes a new legal version, this file is copied again, whole, with a new header (source commit and date), in its own pull request, and every page is re-read against it. The copy is never edited by hand.
