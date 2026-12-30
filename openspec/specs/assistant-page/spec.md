# assistant-page Specification

## Purpose

The page of Luzmai Assistant, in Spanish at `/assistant` and in English at `/en/assistant`: what the assistant does for a business's customers, what comes later, and that it is added to any plan of Luzmai Business.

## Requirements

### Requirement: FR-1 The page exists in both languages

The site SHALL serve the assistant page at `/assistant` in Spanish and at `/en/assistant` in English, each with `<html lang>` of its language, reciprocal `hreflang` links, and a language switch to the other.

#### Scenario: AC-1 Both routes build

- **WHEN** the site is built
- **THEN** `dist/assistant.html` has `lang="es"` and `dist/en/assistant.html` has `lang="en"`
- **AND** `pnpm check:built` passes for both

#### Scenario: AC-2 The header marks the page

- **WHEN** a person opens `/assistant` or `/en/assistant`
- **THEN** the header's Productos → "Luzmai Assistant" link carries `aria-current="page"`

### Requirement: FR-2 The sections follow the artboard

The page SHALL hold, in this order: the hero (label, one `h1`, lead, "Probar Luzmai Business" with its note, the example conversation); "Tres formas de ayudar" (three cards with the 1-of-3 dot marker and three checked lines each; the second and the third, which come later, with the "Próximamente" / "Soon" pill); "Una sola agenda" on navy with "Cómo se comporta"; "Lo que viene después" (two items); the closing (rose box with typing dots, heading, paragraph, "Probar Luzmai"); and the note.

#### Scenario: AC-3 Structure

- **WHEN** the built page is read as an accessibility tree, in either language
- **THEN** it has one `h1`, then `h2` for each of the four following sections, and `h3` for the three cards and the two later items, with no skipped level

#### Scenario: AC-4 Layout at a wide and a narrow width

- **WHEN** the page is shown at 1440 and at 390 CSS px
- **THEN** at 1440 the conversation is beside the hero's text, the three cards are in one row, the navy box is beside the navy text, and the rose box is beside the closing text, as in the artboard
- **AND** at 390 each pair stacks in the artboard's order
- **AND** at 320 nothing scrolls sideways

### Requirement: FR-3 The example conversation is one image with a name

The conversation SHALL be markup (not a picture file) with `role="img"` and an accessible name in the page's language, so a screen reader announces one described image and not its bubbles one by one.

#### Scenario: AC-5 The conversation's name

- **WHEN** a screen reader reaches the conversation
- **THEN** it announces an image named "Ejemplo de una conversación: un cliente pide una cita y el asistente le ofrece los horarios libres" in Spanish, and its English translation in English

### Requirement: FR-4 The typing dots move only when motion is welcome

The typing dots in the conversation and in the closing box SHALL animate with CSS keyframes from a stylesheet (no inline style, no script), for less than 5 seconds (WCAG 2.2.2), and SHALL not move when the person asks for reduced motion.

#### Scenario: AC-6 Motion

- **WHEN** the page is opened with no motion preference
- **THEN** each set of dots bounces in turn and comes to rest within 5 seconds

#### Scenario: AC-7 Reduced motion

- **WHEN** the page is opened with `prefers-reduced-motion: reduce`
- **THEN** the dots show still, at full opacity

### Requirement: FR-5 The copy says what exists today and marks what comes later

Every string a person reads on the page SHALL come from the page's copy file (or the header's `soon` key), in Spanish and in English, with the same keys in both. What Luzmai Assistant does today SHALL be in the present tense; what comes later SHALL be in the future and carry the pill or be under "Después" / "Later". The page SHALL show no price and no date, and SHALL end with the note.

#### Scenario: AC-12 The note

- **WHEN** a person reads the end of the page
- **THEN** it says "Luzmai Assistant es un servicio aparte de Luzmai Business. Meta le cobra directamente a su negocio los mensajes de WhatsApp que tengan costo." in Spanish and "Luzmai Assistant is a separate service from Luzmai Business. Meta charges your business directly for the WhatsApp messages that have a cost." in English

#### Scenario: AC-8 Same keys in both languages

- **WHEN** `pnpm test` runs
- **THEN** the dictionary test finds the assistant copy with the same keys, the same list lengths and no empty string in `es` and `en`

#### Scenario: AC-9 The buttons

- **WHEN** a person reads the hero and the closing
- **THEN** the buttons say "Probar Luzmai Business" and "Probar Luzmai" in Spanish, "Try Luzmai Business" and "Try Luzmai" in English, and both link to `https://app.luzmai.com/sign-up`

### Requirement: FR-6 The eyebrow reads on a dark surface

The shared `Eyebrow` SHALL accept `surface: "dark"`, which sets its label in mint; without the prop the label SHALL be slate. On both surfaces the label SHALL have no dots before it.

#### Scenario: AC-10 Eyebrow on navy

- **WHEN** "Una sola agenda" is shown on the navy band
- **THEN** its label is mint and passes 4.5:1 against navy, and `/styleguide` shows the dark variant

### Requirement: FR-7 Quality targets

The built page SHALL meet, in both languages: axe with no violations at 1440, 390 and 320; Lighthouse Performance 95 or more on mobile, Accessibility 100 and Best Practices 100 on mobile and desktop; LCP under 2.5 s on the mobile profile; a clean console under the site's CSP.

#### Scenario: AC-11 Lighthouse and axe

- **WHEN** Lighthouse runs on the built page served by `wrangler dev`, mobile and desktop, and axe runs at the three widths
- **THEN** the scores and the axe result meet the targets above; SEO, held below 100 by the missing meta description, names LUZWEB-12
