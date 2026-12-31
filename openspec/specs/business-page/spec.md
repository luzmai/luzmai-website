# business-page Specification

## Purpose

The product page of Luzmai Business, at `/business` in Spanish and `/en/business` in English: what the product is, what it includes, how a chat tool connects, its plans, what is done with the data, and the call to try it.

## Requirements

### Requirement: FR-1 The page exists in both languages

The site SHALL serve the Business page at `/business` in Spanish and at `/en/business` in English, each with `<html lang>` of its language, reciprocal `hreflang` links, and a language switch to the other.

#### Scenario: AC-1 Both routes build

- **WHEN** the site is built
- **THEN** `dist/business.html` has `lang="es"` and `dist/en/business.html` has `lang="en"`
- **AND** `pnpm check:built` passes for both

#### Scenario: AC-2 The header marks the page

- **WHEN** a person opens `/business` or `/en/business`
- **THEN** the header's Productos → "Luzmai Business" link carries `aria-current="page"`, and no other header link does

### Requirement: FR-2 The sections follow the artboard

The page SHALL hold, in this order: the hero with the app's agenda over a photo of the owner; El problema; Qué incluye with six cards on the mist band; Para su herramienta de chat on navy, with three steps and the three operations; Planes; Sus datos with six facts; and the closing panel with one "Probar Luzmai" / "Try Luzmai" button.

#### Scenario: AC-3 Structure

- **WHEN** the built page is read as an accessibility tree, in either language
- **THEN** it has one `h1`, then one `h2` per section in the order above, an `h3` for each of the six features, for "Tres operaciones" / "Three operations", for each plan, and for each of the six facts, with no skipped level

#### Scenario: AC-4 Layout at a wide and a narrow width

- **WHEN** the page is shown at 1440 CSS px
- **THEN** the hero's text sits beside the picture, the problem's text beside its list, the features and the facts three to a row, and the steps beside the operations box, as in the artboard
- **AND** at 390 each pair stacks in reading order, and at 320 nothing scrolls sideways

### Requirement: FR-3 The copy is the artboard's, in Spanish and English

Every string a person reads on the page SHALL come from the page's copy file (or the shared plans and header dictionaries), in Spanish (the artboard's words) and English (its translation), with the same keys in both.

#### Scenario: AC-5 Same keys in both languages

- **WHEN** `pnpm test` runs
- **THEN** the dictionary test finds the business copy with the same keys, the same list lengths and no empty string in `es` and `en`

#### Scenario: AC-6 The buttons

- **WHEN** a person reads the hero and the closing
- **THEN** each has one button, "Probar Luzmai" in Spanish and "Try Luzmai" in English, linking to `https://app.luzmai.com/sign-up`

### Requirement: FR-4 Claims use the claims page's wording

The sentences of "Sus datos" and "Planes" SHALL be the wording of `docs/claims-and-words.md` (rules 2, 3, 4, 5, 6, 9, 14, 15, 18), and the English SHALL carry the same claim, not a stronger one.

#### Scenario: AC-7 Sus datos

- **WHEN** a person reads "Sus datos" in Spanish
- **THEN** it says "Cada negocio está separado de los demás en la base de datos.", "Los datos se guardan en Brasil.", "Contrato de Encargo escrito sobre la Ley 8968 de Costa Rica." and "Procuramos una disponibilidad del 99,5 %. Primera respuesta en un día hábil.", among its six facts
- **AND** no fact, in either language, says "seguro", "certificado", "garantizado", "secure", "certified", "guaranteed" or "24/7"

#### Scenario: AC-8 Planes

- **WHEN** a person reads "Planes"
- **THEN** it is the shared plans section, each price beside its total with IVA, as on the home page

### Requirement: FR-5 The agenda example is the app's own, with an invented business

The hero's picture SHALL show the app's own agenda, in the page's language and with an invented business, over a photo, exposed as one image with an accessible name in the page's language. Under 640 px it is the phone's list; from 640 px it is the calendar of the day.

#### Scenario: AC-9 Accessible name

- **WHEN** a screen reader reaches the example
- **THEN** it is one image named "Ejemplo de la agenda de un día" in Spanish and "Example of one day's schedule" in English

#### Scenario: AC-10 The page's language

- **WHEN** the example is shown on `/business` and on `/en/business`
- **THEN** its services and states read in Spanish on the first and in English on the second

### Requirement: FR-6 Quality targets

The built page SHALL meet, in both languages: axe with no violations at 1440, 390 and 320; Lighthouse Performance 95 or more on mobile, Accessibility and Best Practices 100 on mobile and desktop; LCP under 2.5 s on the mobile profile; a clean console under the site's CSP; no inline `style` attribute; values from the tokens only.

#### Scenario: AC-11 Automated checks

- **WHEN** the built page is served by `wrangler dev` and audited
- **THEN** axe reports 0 violations at 1440, 390 and 320, Lighthouse reports the scores above, and the console has no error or warning

#### Scenario: AC-12 Keyboard

- **WHEN** a person tabs through the page
- **THEN** the focus moves in reading order (skip link, header, hero button, the plan buttons, the closing button, footer), with a visible ring on every stop and no trap
