# Keeping the canvas and the code in step

The canvas is the source of the design; `design/canvas/` is its snapshot in the repository; `src/styles/tokens.css` is Fundamentos in code. They change together, in one of two directions.

Only the orchestrator (the agent that runs the website issues, on behalf of the Product Owner) reads from and publishes to the canvas. A builder working on a page or a component never edits the canvas; it asks the orchestrator.

## 1. The design changes first

A change made in the canvas (a new section, new copy, a new color) reaches the code like this:

1. The orchestrator takes a new snapshot from the live canvas: every artboard and `canvas.json` into `design/canvas/`, unchanged, and the new canvas version, the date, and the SHA-256 of each file into `design/canvas/snapshot.json`.
2. A new or replaced image goes into `design/assets/` with its source and credit in `assets/README.md`, and its id into `design/_blob/`.
3. If Fundamentos changed, `src/styles/tokens.css` changes in the same pull request. `pnpm test` fails until the colors agree.
4. The snapshot lands in **its own pull request**, before any page work that depends on it. The diff of the artboards is the review of the design change.
5. Page and component changes that follow the new design come after, in their own issues, built against the merged snapshot.

## 2. A token changes in code first

When a pull request changes a value in `src/styles/tokens.css` (a color, a size, a radius, the shadow, a space):

1. The same pull request asks the orchestrator to update Fundamentos in the canvas to the new value.
2. The orchestrator publishes the change to the canvas, then takes a new snapshot of `Foundations.dc.html` (and `snapshot.json`) into the **same pull request**.
3. The pull request merges only when the tokens and `design/canvas/Foundations.dc.html` agree. For colors, `pnpm test` checks it; for the other values, the review does.

A token is never added in code alone. Fundamentos says it: a new color, size, or shadow is added there first.

## What is not synced

- Copy in the artboards is Spanish. The English pages (`/en/`) translate it; the canvas has no English artboards.
- Videos are not in the canvas snapshot. The artboards show their posters; the web-ready videos and their credits are produced from the masters outside the repository.
