# home-page Specification

## Purpose

The home page of luzmai.com, at `/` in Spanish and `/en` in English: the hero with its video carousel, the two products, the plans, and the story, as the Inicio artboard draws them.

## Requirements

### Requirement: FR-1 Page content and order

The home page SHALL show, in this order, the hero, the products, the plans, and the story, with the Inicio artboard's copy in Spanish and its translation in English. Every string comes from the page or section dictionaries; no string is written in a component.

#### Scenario: AC-1 Spanish home

- **WHEN** a person opens `/`
- **THEN** the page is `lang="es"`, its one `h1` is "Que su negocio le devuelva tiempo", and the sections follow in the order hero, products, plans, story

#### Scenario: AC-2 English home

- **WHEN** a person opens `/en`
- **THEN** the page is `lang="en"`, its one `h1` is "Let your business give you back your time", and it holds the same sections, links, and controls as `/`

### Requirement: FR-2 Hero layout

On a wide screen the hero's text SHALL sit beside the carousel, right-aligned and bottom-aligned with it. On a phone the text SHALL be left-aligned above the carousel.

#### Scenario: AC-3 Desktop alignment

- **WHEN** the page is 1440 px wide
- **THEN** the headline, the lead, the button, and the trial note are right-aligned, and the text's bottom edge lines up with the carousel's

#### Scenario: AC-4 Phone alignment

- **WHEN** the page is 390 px wide
- **THEN** the text is left-aligned above the carousel and nothing scrolls sideways, at 320 px too

### Requirement: FR-3 Hero carousel

The carousel SHALL show the three hero videos, one at a time, crossfading to the next every 6 s while motion is allowed and the person has not paused it. It SHALL have one named button per video, the current one marked `aria-current="true"`, and one pause button labelled "Pausar los videos" / "Pause the videos" while playing and "Reanudar los videos" / "Resume the videos" while paused, with no `aria-pressed`. When keyboard focus enters the carousel, the rotation SHALL stop and SHALL resume only when the person activates the pause button (the WAI-ARIA carousel pattern). It SHALL never move the focus.

#### Scenario: AC-5 Rotation

- **WHEN** the page is open with motion allowed and nobody touches the carousel
- **THEN** the current video changes every 6 s, from the first to the third and back to the first, with a fade

#### Scenario: AC-6 Pause (WCAG 2.2.2)

- **WHEN** the person activates the pause button
- **THEN** the video stops, the rotation stops, and the button's name becomes "Reanudar los videos"; activating it again resumes both

#### Scenario: AC-7 Keyboard focus and choosing a video

- **WHEN** keyboard focus enters the carousel, on a dot or on the pause button
- **THEN** the video and the rotation stop, the pause button's name becomes "Reanudar los videos", and nothing resumes by itself while the focus stays or leaves
- **AND WHEN** the person then activates "Ver video 2 de 3"
- **THEN** the second video shows, its button is `aria-current="true"`, the focus stays on that button, and the rotation stays stopped until the person activates "Reanudar los videos"
- **AND WHEN** the person clicks "Ver video 2 de 3" with a pointer while the carousel rotates
- **THEN** the second video shows, its button is `aria-current="true"`, and the 6 s count starts again

#### Scenario: AC-8 Reduced motion

- **WHEN** the person asks for reduced motion
- **THEN** the first video's poster shows, no video downloads or plays, nothing rotates, and the controls are hidden

#### Scenario: AC-9 Media loading

- **WHEN** the page loads
- **THEN** the first poster is fetched eagerly with high priority (AVIF, JPEG fallback), the first video preloads, the others are `preload="none"` and start buffering only after the carousel has been on screen and the video before them can play through, with one request per video and none aborted (opening `/#planes` downloads no other hero video), and every video is muted, `playsinline`, and has no audio track

### Requirement: FR-4 Products

The products section SHALL show one picture of the two products at work and, under it, one row for each. The picture is an evening photo, the example conversation of a customer who books at 9:04 PM, and the app's own agenda, in the page's language and with an invented business, where that booking is marked. It is one image with a name for assistive technology. The conversation SHALL follow the product: it says it is an artificial intelligence assistant, sums the booking up, and creates it only after a yes. Each row holds the product's name, one sentence, and "Conocer más" / "Learn more" with an arrow; the details are on the product's page. The Luzmai Assistant sentence SHALL say that it answers whom the business chooses, never everyone, while the service offers only a list.

#### Scenario: AC-10 Product links

- **WHEN** the person tabs through the products
- **THEN** each row is one focus stop and one target over the whole row, named "Conocer más sobre Luzmai Business" and "Conocer más sobre Luzmai Assistant" ("Learn more about …"), linking to `/business` and `/assistant` (or `/en/business`, `/en/assistant`)

#### Scenario: AC-13 The picture's name

- **WHEN** a screen reader reaches the picture
- **THEN** it announces one image, named as an example of a booking asked for at night that appears in the business's agenda, and none of its bubbles

### Requirement: FR-5 Story

The story section SHALL show the story block with the photo of hands kneading dough and a link "Leer la historia de Luz María" / "Read Luz María's story" to `/about` / `/en/about`.

#### Scenario: AC-11 Story link

- **WHEN** the person follows the story link
- **THEN** it leads to the About page in the page's language

### Requirement: FR-6 Quality

The built page SHALL score, in Lighthouse, Performance 95 or more on mobile, Accessibility and Best Practices 100, and SEO 100 apart from `meta-description`, which the SEO component of LUZWEB-12 owns, with LCP under 2.5 s on the mobile profile, in both languages. axe SHALL report no violation at 1440, 390, and 320, with the carousel playing and paused. The console SHALL be clean.

#### Scenario: AC-12 Lighthouse

- **WHEN** Lighthouse runs on the built page served by `wrangler dev`
- **THEN** the scores and LCP meet the targets above, mobile and desktop, `/` and `/en`; SEO reads 91 for the missing meta description alone
