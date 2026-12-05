---
description: WCAG 2.2 AA for every page, reduced motion, 44 px targets on touch, keyboard and screen reader
alwaysApply: true
---

# Accessibility

Every page, in both languages, meets **WCAG 2.2 level AA**. It is a requirement, not a polish step. Read `accessibility` from the locked stack skills before building or changing a page or a component.

## Structure

- One `<h1>` per page, then headings in order with no skipped level. Landmarks: `header`, `nav`, `main`, `footer`.
- A skip link to `main` is the first focusable element.
- `<html lang>` matches the page. A phrase in the other language carries its own `lang`.
- Links say where they go; buttons say what they do. No "click here", no "más" alone. A link that opens a new tab says so.
- Every image has an `alt` that says what it shows, or `alt=""` when it is decoration. A video that carries meaning has that meaning in text nearby.

## Color and type

- Text contrast is at least 4.5:1, and 3:1 for large text (24 px, or 18.66 px bold). Controls, focus rings, and the icons that carry meaning are at least 3:1 against what is next to them.
- The palette's pairs are checked once in the tokens and reused. A new pair is checked before it ships.
- Text resizes to 200% and reflows at 320 CSS px wide with no horizontal scroll.

## Interaction

- **Targets are at least 44 by 44 CSS px on a touch screen** (`pointer: coarse`) for every link, button, and control, with spacing so two targets never overlap. WCAG 2.2 asks for 24; this site asks for 44 on touch.
- **With a mouse** (`pointer: fine`), a dense control may have a 24 px target, the WCAG 2.5.8 minimum: the footer's links and the carousel dots. Every other target stays 44. On touch the carousel dots are 44 px tall and as wide as their 24 px spacing, so the dots stay close together and the pill does not grow.
- Everything works with the keyboard alone, in a logical order, with no trap. The focus ring is always visible (`:focus-visible`) and never hidden by a sticky header (WCAG 2.4.11).
- A disclosure or menu is a `button` with `aria-expanded`. Escape closes it and focus returns to the button.
- A carousel has controls with names, a pause button, and does not move focus by itself.

## Motion

- Anything that moves, blinks, or autoplays for more than 5 seconds can be paused, stopped, or hidden (WCAG 2.2.2).
- `prefers-reduced-motion: reduce` turns motion off: no autoplay, no parallax, no entrance animation; the poster or the final state shows. A global guard in the base layout does this, and a component's own motion respects it too.
- Nothing flashes more than three times a second.

## Evidence

A pull request that adds or changes a page or a component shows a keyboard pass, the Lighthouse Accessibility score, and an automated axe check of the page (through the Playwright MCP or the test suite). A failure is fixed before review, not listed.
