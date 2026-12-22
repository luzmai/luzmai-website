# about-page Specification

## Purpose

The about page tells the story of Luz María, the founder's grandmother who gives Luzmai its name, in Spanish at `/about` and in English at `/en/about`.

## Requirements

### Requirement: FR-1 The page exists in both languages

The site SHALL serve the about page at `/about` in Spanish and at `/en/about` in English, each with `<html lang>` of its language, reciprocal `hreflang` links, and a language switch to the other.

#### Scenario: AC-1 Both routes build

- **WHEN** the site is built
- **THEN** `dist/about.html` has `lang="es"` and `dist/en/about.html` has `lang="en"`
- **AND** `pnpm check:built` passes for both

#### Scenario: AC-2 The header marks the page

- **WHEN** a person opens `/about` or `/en/about`
- **THEN** the header's "Nosotros" / "About us" link carries `aria-current="page"`

### Requirement: FR-2 The sections follow the artboard

The page SHALL hold, in this order: the hero (label, one `h1`, lead) beside the photo of Luz María; the founder's statement, paragraph and signature; the band with the title "La historia de Luz María" and four chapters, each with its number, title and text; the navy quote with the three dots; and the closing with the video on one side and the heading, paragraph and button on the other.

#### Scenario: AC-3 Structure

- **WHEN** the built page is read as an accessibility tree, in either language
- **THEN** it has one `h1`, then `h2` for the story and the closing, and an `h3` for each of the four chapters, with no skipped level

#### Scenario: AC-4 Layout at a wide and a narrow width

- **WHEN** the page is shown at 1440 and at 390 CSS px
- **THEN** at 1440 the photo is beside the `h1` and the video beside the closing text, as in the artboard
- **AND** at 390 each pair stacks: the hero's text before its photo, the closing's video before its text
- **AND** at 320 nothing scrolls sideways

### Requirement: FR-3 The copy is the artboard's, in Spanish and English

Every string a person reads on the page SHALL come from the page's copy file, in Spanish (the artboard's words) and in English (its translation), with the same keys in both. Luz María SHALL be named by her first name only.

#### Scenario: AC-5 Same keys in both languages

- **WHEN** `pnpm test` runs
- **THEN** the dictionary test finds the about copy with the same keys, the same list lengths and no empty string in `es` and `en`

#### Scenario: AC-6 The button

- **WHEN** a person reads the closing
- **THEN** the button says "Probar Luzmai" in Spanish and "Try Luzmai" in English, and links to `https://app.luzmai.com/sign-up`

### Requirement: FR-4 Luz María's photo

The photo SHALL appear only on this page, with a descriptive `alt` in the page's language, served as AVIF and WebP at responsive widths, and fetched with high priority as the page's first large image.

#### Scenario: AC-7 The photo's alt in both languages

- **WHEN** the photo is read by a screen reader
- **THEN** it says "Luz María en la puerta de su casa, con delantal" in Spanish and its English translation in English

### Requirement: FR-5 The closing video can be paused and honors reduced motion

The closing video SHALL play muted while it is on screen, offer a 44 px pause control named in the page's language, and show only its poster when the person asks for reduced motion.

#### Scenario: AC-8 Pause

- **WHEN** a person activates "Pausar el video" / "Pause the video"
- **THEN** the video pauses and the control's name becomes "Reanudar el video" / "Resume the video"

#### Scenario: AC-9 Reduced motion

- **WHEN** the page is opened with `prefers-reduced-motion: reduce`
- **THEN** only the poster shows, no video source downloads, and the control is hidden

### Requirement: FR-6 Quality targets

The built page SHALL meet, in both languages: axe with no violations at 1440, 390 and 320; Lighthouse Performance 95 or more on mobile and Accessibility, Best Practices and SEO 100 on mobile and desktop; LCP under 2.5 s on the mobile profile; a clean console under the site's CSP.

#### Scenario: AC-10 Lighthouse and axe

- **WHEN** Lighthouse runs on the built page served by `wrangler dev`, mobile and desktop, and axe runs at the three widths
- **THEN** the scores and the axe result meet the targets above, or the pull request names the cause and the issue that owns it
