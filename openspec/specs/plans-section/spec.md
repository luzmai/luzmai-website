# plans-section Specification

## Purpose

The plans band of luzmai.com: the three plans (Basic, Plus, Premium), their prices with IVA, the conditions that hold for every plan, and the call to try Luzmai. One section, shown on the home page and later on the Business page.

## Requirements

### Requirement: FR-1 Plans and prices

The section SHALL show Basic, Plus (mint border, "Para equipos" / "For teams"), and Premium (green, "Próximamente" / "Soon"), the later plan for an owner of several businesses. Under the cards a strip SHALL name Luzmai Assistant as added to any plan, with no price. Premium has no list until it is known what it adds. Each price SHALL show the price before IVA, in US dollars, by the month, and beside it the total with IVA (`docs/claims-and-words.md` rule 5), written for the page's language: "US$32,77" in Spanish, "US$32.77" in English.

#### Scenario: AC-1 Prices in Spanish

- **WHEN** the section renders in Spanish
- **THEN** Basic shows "US$29", "+ IVA al mes", "US$32,77 con IVA"; Plus shows "US$49", "+ IVA al mes", "US$55,37 con IVA" and "Cada persona más: US$5 + IVA al mes (US$5,65 con IVA)"; Premium shows "Pronto" and "Precio por anunciar"

#### Scenario: AC-2 Prices in English

- **WHEN** the section renders in English
- **THEN** the same prices read "US$29", "+ IVA a month", "US$32.77 with IVA", "US$49", "US$55.37 with IVA", "Each additional person: US$5 + IVA a month (US$5.65 with IVA)", and Premium "Coming soon", "Price to be announced"

### Requirement: FR-2 Links and anchor

The section's id SHALL be the plans anchor of the page's language (`planes` / `plans`), so the header's "Precios" / "Pricing" link lands on it. The Basic and Plus buttons ("Probar Luzmai" / "Try Luzmai") SHALL link to `https://app.luzmai.com/sign-up`. Premium has no button while nobody can take it. The strip's button SHALL link to the Assistant page in the page's language.

#### Scenario: AC-3 Anchor

- **WHEN** a person follows "Precios" in the header of `/`
- **THEN** the page scrolls to the section with id `planes` (`plans` on `/en`)

#### Scenario: AC-4 Sign-up

- **WHEN** a person activates "Probar Luzmai" on Basic or Plus
- **THEN** the browser opens `https://app.luzmai.com/sign-up`

### Requirement: FR-3 Conditions

Under the cards the section SHALL list, as "Condiciones" / "Conditions", the three conditions: the 14-day trial with no card, nothing charged by itself, and cancel any time. It SHALL state no refund rule (rule 7).

#### Scenario: AC-5 Conditions

- **WHEN** the section renders
- **THEN** a list named "Condiciones" holds "Prueba de 14 días, sin tarjeta.", "Luzmai no le cobra automáticamente.", "Cancele cuando quiera." (English: "14-day trial, no card needed.", "Nothing is charged automatically.", "Cancel any time.")

### Requirement: FR-4 Both languages

The section's copy SHALL live in one dictionary with `es` and `en`, checked for the same keys by the dictionary test.

#### Scenario: AC-6 Parity

- **WHEN** `pnpm test` runs
- **THEN** the plans dictionary has the same keys and list lengths in both languages and no empty string
