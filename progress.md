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
  normally. Under it: scrolling cue, film frame with a play button that plays
  `assets/videos/demo.mp4` (or a YouTube/Vimeo embed if one is given), description block,
  "Try the project" glass portal with a magnetic button, four-image staggered gallery with
  hover zoom, glow, moving sheen and caption reveal.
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
- Hero morph measured at 861, 1038, 1280, 1440, 1920 and 2816 px wide. At the top the
  title's inked area lands exactly on the content edges (e.g. 157→1269 at 1440) and is
  centred vertically; at the end it is back on the left column with a 20–36 px gap to the
  frame. The frame steps out of the text column and stops 36–118 px short of the right
  edge (`--hero-air`), so its right glass edge is always visible; it stays 228–507 px
  clear of the bottom of the screen, and the page cannot be scrolled sideways
  (`scrollWidth` equals `clientWidth`). No overlap with the title or the lede at any of
  those widths.
- The morph only runs at 861px and up with motion allowed. Under 861 the hero is the plain
  stacked layout and `script.js` writes no inline styles; with `prefers-reduced-motion: reduce`
  the tall stage collapses back to one screen and the morph is skipped.
- Video placeholder: empty `data-embed` shows the "add your URL" notice; a filled one creates
  the iframe with autoplay, fullscreen and title.
- Key image: `assets/images/keyimage.jpg` loads (4000 × 1848, 332 KB), fades in via
  `is-loaded`, no layout shift, no console errors. On desktop the frame is landscape (3:2)
  instead of portrait (4:5) and reaches past the text column, so it is wider than the
  column it sits in: 635 × 434 at 1440, 854 × 580 at 1920, 1264 × 853 at 2816 × 1250.
  That shows 69.3% of the photo's width instead of 37%, and the crop window runs from
  15% to 85%, which keeps the bright mass. `--hero-focus` on `.frame--hero` still moves
  the window, `--hero-air` sets the gap to the right edge (clamp(24px, 4.2vw, 120px)),
  and a `max-width: 112svh` guard stops the frame from outgrowing short windows (at
  1920 × 800 it stops at 896 px). Under 861 the frame is still 4:5 and full width.
- Images now also show with JavaScript off (added to the `<noscript>` block).
- The `index.html` hero block was found reverted to the placeholder version (image
  commented out, `.frame__empty` back) after an editor save; the `<img>` and the no-JS
  rule were restored. If the image ever disappears again, check that the `<img>` in
  `.frame--hero` is not commented out.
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
| Key image | `assets/images/keyimage.jpg` — in place; add `alt` text and check the crop |
| Film | `data-embed` on `.video` in `index.html` |
| Three description paragraphs | `#about` |
| Live project URL | `href` on `.cta__btn` |
| Device chips, instructions | `.cta__requires` |
| Four stills | `assets/images/still-0N.jpg`, `.gallery` |
| Course, year, credits | footer |
