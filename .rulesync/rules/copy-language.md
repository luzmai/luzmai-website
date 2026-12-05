---
description: Spanish and English copy of the site, usted, verb + noun buttons, and the glossary words
alwaysApply: true
---

# Copy and language

**Canonical:** the glossary of `luzmai-core`, `docs/design/glossary.md` (read it with `gh api repos/luzmai/luzmai-core/contents/docs/design/glossary.md -H "Accept: application/vnd.github.raw"`, or from a local clone). For claims, `docs/claims-and-words.md` in this repository. If this file disagrees with them, they win.

## Languages

- Spanish is the default and the source, at the root. English is the translation, under `/en/`.
- A page, a section, or a string added in one language is added in the other in the same pull request. One language alone does not ship. For an indexable page this is enforced: `pnpm check:built` (CI, after the build) fails a page whose other language was not built, or whose `hreflang` links are not reciprocal. A page out of search (`noindex`, such as `/styleguide`) may stay Spanish only.
- Copy lives in dictionaries, never inline in a component. The header and the footer read `src/i18n/ui.ts`. A page's copy is one file, `src/i18n/pages/<page>.ts`, holding `es` and `en: typeof es` (no `as const` on `es`); `src/i18n/pages/home.ts` is the pattern.
- Dates, prices, and numbers use `Intl` with the page's locale.
- `<html lang>` is `es` on Spanish pages and `en` on English pages.

## Spanish

- The site addresses the reader as **usted**, never tú or vos ("¿Ya tiene cuenta?", not "¿Ya tienes cuenta?").
- Buttons and links that act are **verb + noun**, in the infinitive, with no article and no gendered adjective next to a domain noun. The glossary's example: "Crear cita", not "Nueva cita" and not "Cree una cita".
- A text link that leads somewhere to read, not a button, keeps its natural sentence: "Leer la historia de Luz María" is a link and needs no verb + noun cut.
- One word for one thing. A booking is "cita" on every page. No synonym swaps for variety.

## Words

The glossary's words, in both languages, with no synonyms. The ones a page of the site uses most:

| Thing                      | Español              | English              | Never                                            |
| -------------------------- | -------------------- | -------------------- | ------------------------------------------------ |
| The app                    | Luzmai Business      | Luzmai Business      | Luzmai Negocios, LB, translated or shortened     |
| The brand                  | Luzmai               | Luzmai               | an initialism                                    |
| A booking                  | cita / citas         | booking / bookings   | another word for the same thing on the same page |
| The plans                  | Basic, Plus, Premium | Basic, Plus, Premium | Básico, Más, Prémium, Starter, Team              |
| The offer on Basic or Plus | precio fundador      | founding price       | Founder, Fundadores                              |
| The trial                  | prueba               | trial                | período de prueba, demo, versión gratuita        |
| The tax                    | IVA                  | IVA                  | VAT, impuesto                                    |

Product and plan names are names: the same in Spanish and English, never translated. A word the glossary does not hold is asked for before it is written; it is not invented on a page.

## English

- English follows the Spanish meaning and the glossary's English column. Plain and direct. No hype ("you'll love", "seamless", "revolutionary").
- Routes, file names, code identifiers, and commit messages are English in every case.

## Not here

- The design's text is the reference for copy, but `docs/claims-and-words.md` wins over it. A sentence in an artboard that breaks a claim rule is not copied: it is flagged.
- Copy is not invented to fill a gap. A section with no approved text stops and asks.
