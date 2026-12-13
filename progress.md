# Progress

## Where things are

Two jobs in this repo now:

- **The documentation website** — repo root: `index.html`, `style.css`, `script.js`, `assets/`.
  This is what GitHub Pages serves at `https://YOUR-USERNAME.github.io/Aterlier-1-Final-Documentation/`.
- **The p5 sketch** — moved to `sketch/index.html` + `sketch/sketch.js` (still the blank template).
  It is now at `/sketch/`, and the "Explore the project" button points there by default.

`plan.md` still describes a sketch that lived at the root, so its file references are now one
folder out of date. `AGENTS.md` still says "change only sketch.js" — that was true before this
task and no longer is.

## Built so far — pass 1 of 2

Done:

- Atmosphere: four drifting colour veils, eight bokeh orbs with pointer parallax and slow
  wander, SVG-turbulence grain, vignette. One rAF loop, paused when the tab is hidden.
- Cursor light that follows the pointer and swells over links, buttons and image frames
  (desktop only).
- Floating glass navigation: blur, gradient edge, sliding glow under the active link,
  IntersectionObserver active state, compact on mobile.
- Section 01 / Overview: asymmetric hero (title low left, egg-shaped key-image frame upper
  right), scrolling cue, film frame with a play button that swaps in a YouTube/Vimeo iframe,
  description block, "Try the project" glass portal with a magnetic button, four-image
  staggered gallery with hover zoom, glow, moving sheen and caption reveal.
- Placeholder system: every editable string is `[IN BRACKETS]` with a dashed underline
  (`class="ph"`); every empty image frame prints the filename it wants.
- Footer, skip link, focus rings, reduced-motion handling, no-JS fallback.

Not built yet (pass 2): Section 02 / Development and Section 03 / Technical. Both are stubs at
the bottom of `index.html` with a dashed "built in pass 2" note.

## How it was checked

- No console errors on load.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (after raising `--ink-dim` from
  .46 to .54 to pass contrast).
- Layout measured at 320, 390, 834, 1024 and 1440 px wide: no horizontal scrolling, no
  overlapping text, navigation pill fits at every width, hero is exactly one screen tall on
  desktop, scroll cue sits clear of the meta line.
- Video placeholder: empty `data-embed` shows the "add your URL" notice; a filled one creates
  the iframe with autoplay, fullscreen and title.
- Not checked by eye: no screenshots were possible in this session. The colours, the egg
  frame, and the density of the grain are unverified visually.

## What is next

1. Look at it on a laptop, then on a phone (`npm run phone`, or GitHub Pages after a push).
   Adjust: grain opacity, veil brightness, hero title size, egg shape.
2. Pass 2: the Development timeline (three stages, scroll-filling spine) and the Technical
   section (click-to-enlarge diagram in a `<dialog>` lightbox, code button, tools chips).
3. Fill in placeholders. Start with `assets/images/` — see the README in that folder.

## Replace-your-content checklist

| What | Where |
|---|---|
| Title, meta description | top of `index.html` |
| Key image | `assets/images/hero.jpg`, hero `<figure>` |
| Film | `data-embed` on `.video` in `index.html` |
| Three description paragraphs | `#about` |
| Live project URL | `href` on `.cta__btn` |
| Device chips, instructions | `.cta__requires` |
| Four stills | `assets/images/still-0N.jpg`, `.gallery` |
| Course, year, credits | footer |
