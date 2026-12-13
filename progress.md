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
  Big and soft on purpose: each veil is now 48–96vmax with a gradient that fades out over 84%
  of its radius, and the orbs carry a real `blur(18px)`, so nothing has a visible edge.
- Cursor light that follows the pointer and swells over links, buttons and image frames
  (desktop only).
- Floating glass navigation: blur, gradient edge, sliding glow under the active link,
  IntersectionObserver active state, compact on mobile.
- Section 01 / Overview: the hero is a scroll-driven stage on desktop. At the top the title
  is stretched edge to edge across the content column and centred in the screen, the key image
  sits behind it small, dim and out of focus. Over the next ~72% of a screen of scrolling the
  inner block stays pinned: the title shrinks and settles low left, the image comes forward,
  sharpens and takes the right column, then the lede and meta fade in and the page carries on
  normally. Under it: scrolling cue, film frame with a play button that swaps in a
  YouTube/Vimeo iframe, description block, "Try the project" glass portal with a magnetic
  button, four-image staggered gallery with hover zoom, glow, moving sheen and caption reveal.
- Placeholder system: every editable string is `[IN BRACKETS]` with a dashed underline
  (`class="ph"`); every empty image frame prints the filename it wants.
- Footer, skip link, focus rings, reduced-motion handling, no-JS fallback.

Not built yet (pass 2): Section 02 / Development and Section 03 / Technical. Both are stubs at
the bottom of `index.html` with a dashed "built in pass 2" note.

## How it was checked

- No console errors on load.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (after raising `--ink-dim` from
  .46 to .54 to pass contrast). Re-run after the hero change: still 100 / 100 / 100.
- Layout measured at 320, 390, 834, 1024 and 1440 px wide: no horizontal scrolling, no
  overlapping text, navigation pill fits at every width, scroll cue sits clear of the meta line.
- Hero morph measured at 861, 1038, 1280 and 1920 px wide. At the top the title's inked area
  lands exactly on the content edges (e.g. 157→1269 at 1440) and is centred vertically; at the
  end it is back on the left column (157→~735) with the image at its old resting box. No
  horizontal scroll at any point in the transition, and scrolling back to the top restores the
  opening frame exactly.
- The morph only runs at 861px and up with motion allowed. Under 861 the hero is the plain
  stacked layout and `script.js` writes no inline styles; with `prefers-reduced-motion: reduce`
  the tall stage collapses back to one screen and the morph is skipped.
- Video placeholder: empty `data-embed` shows the "add your URL" notice; a filled one creates
  the iframe with autoplay, fullscreen and title.
- Not checked by eye: no screenshots were possible in this session. The colours, the egg
  frame, the density of the grain and the feel of the scroll morph are unverified visually.

## What is next

1. Look at it on a laptop, then on a phone (`npm run phone`, or GitHub Pages after a push).
   Things to judge: how far the background drifts, whether it is soft enough now, and whether
   the opening title is as wide as you want it (it stops at the text column, not the screen
   edge — say the word and it can bleed to the very edges). The hero morph is desktop-only;
   on a phone the page opens on the plain layout.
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
