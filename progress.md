# Progress

## Where things are

Two jobs in this repo now:

- **The documentation website** — repo root: `index.html`, `style.css`, `script.js`, `assets/`.
  This is what GitHub Pages serves at `https://YOUR-USERNAME.github.io/Aterlier-1-Final-Documentation/`.
- **The p5 sketch** — moved to `sketch/index.html` + `sketch/sketch.js` (still the blank template).
  The live build is elsewhere: the "Explore the project" button (and the URL line under it)
  point at `https://sleepiitiffy.github.io/atelier-1-phase-2/` and open in a new tab. `sketch/`
  is now only a local copy of the host page, not the link target.

`plan.md` still describes a sketch that lived at the root, so its file references are now one
folder out of date. `AGENTS.md` still says "change only sketch.js" — that was true before this
task and no longer is.

## Built so far — pass 1, plus Sections 02 and 03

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
- Section 02 / Development: a three-stage vertical timeline at `#development`, oldest first —
  01 Phase 1 "First Version", 02 Phase 2 "Playtest 1", 03 Phase 2 "Playtest 2". An `<ol>` holds
  the stages; a 1px glowing spine runs through the numbered glass chips in a left rail and each
  stage's segment reaches down into the next chip (after 03 it fades out over 110 px). Every
  stage is a large image frame plus a frosted, colour-washed panel: phase label, title, short
  description, then "Testing observations" and either "Ideas moving forward" (stage 01) or
  "Changes after testing" (02, 03). Image and panel swap sides each stage (left / right / left).
  On wide screens the image window stretches to the panel's height so nothing hangs; below
  1041 px the two stack, image first, at 4:3. Stage text uses the shared `--copy-size` /
  1.62. All descriptions, observations, changes, the intro and the three captions are
  `[BRACKETED]` `class="ph"` placeholders (the stage copy itself is now written). The three
  images are in place — `assets/images/phase1.png` (432 × 841), `phase2.png` (806 × 1272),
  `phase3.png` (894 × 1350) — and each `.stage--N` sets its frame's `aspect-ratio` to that
  file's exact shape, so nothing is cropped. The photo column is `.72fr` against the panel's
  `1fr` (378 px image, 556 px panel at 1440) and the two are centred against each other.
  Below 1041 px they stack, both capped at 420 px and centred, image first.
- Section 03 / Technical: four pieces in the order asked — system diagram, "How it works",
  "Source code", optional "Tools & methods". The diagram (`assets/images/diagram.jpg`,
  1920 × 1080) is one big click target (`.tech__zoom` is an `<a>` to the file, so it still works
  with scripts off) inside a thin glass edge with rounded corners and an "Enlarge" tag that
  appears on hover (always visible on touch). It is full content width and keeps the file's
  shape — 1112 × 624 at 1440, 930 × 522 at 1041, 711 × 399 at 800, 335 × 187 at 390 — so nothing
  crops or stretches and a replacement file needs no CSS. Clicking opens the same file in a
  `<dialog>` lightbox: dark blurred backdrop, glass surround, ✕ button, closes on backdrop click
  or Escape, focus goes back to the diagram. On a desktop the enlarged diagram runs to 1312 px
  wide at 1440; on a phone it is rendered at 200% of the screen width inside a pannable 88vw
  window, so a wide, text-heavy diagram can actually be read. "How it works" is a small mono
  heading plus one paragraph at `--copy-size` (your text is already in; it is no longer a
  placeholder). "Source code" is a glass pill with a GitHub mark, the label "View source code",
  a moving arrow, and a placeholder URL (`https://github.com/YOUR-USERNAME/YOUR-REPOSITORY`)
  opening in a new tab. "Tools & methods" is a ruled-off optional block with a bracketed
  placeholder, and an HTML comment shows how to turn it into `.chip`s instead.
- Footer, skip link, focus rings, reduced-motion handling, no-JS fallback.

Not built yet: nothing. All three sections, the footer and the placeholders are in place.

## How it was checked

- No console errors on load.
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (after raising `--ink-dim` from
  .46 to .54 to pass contrast). Re-run after the hero change: still 100 / 100 / 100.
- Layout measured at 320, 390, 834, 1024 and 1440 px wide: no horizontal scrolling, no
  overlapping text, navigation pill fits at every width, scroll cue sits clear of the meta line.
- Hero morph measured at 861, 1038, 1280, 1440, 1920 and 2816 px wide. At the top the
  title's inked area lands exactly on the content edges (e.g. 157→1269 at 1440) and is
  centred vertically; at the end it is back on the left column with a 24–36 px gap to the
  frame. The frame starts before the text column ends on wide screens (under the title's
  right end from 1041 px, one column further from 1200 px; the title stays on top) and
  stops 67–339 px short of the right edge, so its right glass edge is always well clear of
  the screen; it stays clear of the bottom of the screen, and the page cannot be scrolled
  sideways (`scrollWidth` equals `clientWidth`). The lede's box keeps a 13–148 px gap to
  the frame and sits above it, so no text is ever hidden.
- The morph only runs at 861px and up with motion allowed. Under 861 the hero is the plain
  stacked layout and `script.js` writes no inline styles; with `prefers-reduced-motion: reduce`
  the tall stage collapses back to one screen and the morph is skipped.
- Video: the glass frame hosts a real film now. `demo.mp4` (3388 × 1272, 34 s, 49 MB) is
  behind `preload="none"`, so nothing downloads until the play button is pressed; the button
  then reveals it with the browser's own controls. The frame's `aspect-ratio` matches the film
  (3388 / 1272), so it plays uncropped on a phone and on a desktop. A filled `data-embed` still
  takes priority and swaps in a YouTube/Vimeo iframe; with scripts off the film is shown with
  controls and no poster.
- Key image: `assets/images/keyimage.jpg` loads (4000 × 1848, 332 KB), fades in via
  `is-loaded`, no layout shift, no console errors. The frame is landscape (3:2) at every
  width, and on a desktop it starts early enough to run back under the right end of the
  title: 361 × 248 at 861, 438 × 300 at 1040, 518 × 353 at 1041, 690 × 470 at 1200,
  800 × 544 at 1440, 1011 × 684 at 1920, 1250 × 844 at 2816 × 1250 (capped by
  `max-width: 100svh`). That shows 69.3% of the photo's width instead of the 37% the old
  portrait frame did, and the crop window runs from 15% to 85%, which keeps the bright
  mass. The frame sits at `z-index: 1`, so the title and lede stay above it, and a
  left-edge gradient on `.frame--hero .frame__media::after` fades the glass into the page
  so the words keep their contrast. Head and frame are both pinned to `grid-row: 1` on a
  desktop — without that the wider frame pushes the head into a second row, which drops the
  whole text block (and the meta line) below the image. `--hero-focus` still moves the crop
  window and `--hero-air` sets the gap to the right edge. Under 861 the frame is 3:2 at full
  content width (317 × 211 inside a 335 px phone, 693 × 462 at 800 px), caption underneath.
  That is the layout the review pane shows at 800 px — the big side-by-side hero only appears
  once the window is 861 px or wider.
- Body copy is one size everywhere: `--copy-size` in `:root` feeds the hero lede, the
  film note under "The project, moving", and all three About paragraphs. The old
  `.about__p:first-child` special case is gone, so p2/p3 now match p1 exactly. Line-height
  is 1.62 for all five. Measured equal at 390, 800, 861, 1000, 1200, 1440, 1536, 1920 and
  2816 px: 18.4 px under 1000, 20.4 px at 1200, 24 px at 1440 and up. The clamp also has
  a `3vh` cap so short wide windows (e.g. 1440 × 700 → 21 px) keep the title clear of
  the eyebrow; its top moved to `clamp(84px, 12vh, 148px)` for the same reason.
- Scroll cue vs hero meta: 46–123 px of clear space at 861–2816 px wide and 600–1250 px
  tall, at the top of the hero and at the end of the morph; the meta is deliberately
  hidden under 400 px. (Before the grid-row fix the head fell into a second row and the
  meta line ended up down among the scroll cue.)
- Stills: `still1.png`–`still4.png` (451 × 812, 1590 × 1229, 1276 × 1123, 461 × 527) fill the
  four `.g--N` frames now. The key-image stand-in in slot 01 and the three empty panels are
  gone. Each frame's `aspect-ratio` is the file's own pixel shape, so `object-fit: cover`
  never crops: 320 × 576 / 705 × 545 / 609 × 536 / 416 × 476 at 1440, and 321 × 578 /
  321 × 248 / 321 × 283 / 321 × 367 at 390, all four matching their `naturalWidth /
  naturalHeight`. The old ≤860 rule that forced 4:5 on 01–03 was removed, so phones see the
  real shapes too. Alt text is still the `[DESCRIBE THIS IMAGE]` placeholder four times.
  No horizontal overflow from 390 to 2816 px.
- The gallery spans are 4 / 8 / 7 / 5 columns on purpose: the tall phone still (4) faces
  the wide one (8), the near-square (7) faces the portrait (5), so each pair comes out the
  same height and the row bottoms line up within 0–34 px. With the first set of spans
  (6 / 5 / 4 / 7) the tall image alone set the height of row one and left a ~600 px hole
  under still 02 before still 04 could start; now the still 02 → still 04 air is 64–86 px
  at 861–2816 px. The small `margin-top` offsets (clamp 18–50 px on 02, 14–40 px on 04)
  keep the top edges staggered instead of a plain grid. Phones stay a single column with
  the 78% / 86% sideways offsets.
- Development timeline with the real screenshots measured at 390, 620, 800, 861, 1040, 1041,
  1200, 1440, 1920 px. The three images load (`is-loaded`), report their true sizes
  (432 × 841 / 806 × 1272 / 894 × 1350) and keep their shape: 378 × 737 / 597 / 571 at 1440,
  374 × 728 / 590 / 565 at 1200, 324 × 630 / 511 / 489 at 1041, so `object-fit` crops nothing.
  Panels are 556 px wide at 1440 and 476 at 1041, and the pair is centred: frame and panel share
  a centre line at every size. Stage 1 nearly matches (789 vs 726 px tall); stages 2 and 3 have
  a taller panel (804 and 960 px at 1440), so their images sit centred with 77 / 168 px above
  and below — deliberate air, not a hole, and no text is cut. Below 1041 px both the image and
  the panel cap at 420 px and centre: 420 × 834 over 420 × 576 at 800, 285 × 572 over 285 × 678
  at 390. No horizontal overflow at any of the nine widths. Section height: 3413 px at 1440,
  2980 at 1200, 4948 at 800, 4905 at 390.
- The reveal adds `is-in` to both the frame and the panel as each stage comes into view; the
  image zoom is applied to the picture inside `.frame__media` (not to the media itself), so it
  stays clipped by the rounded window and never reaches the caption underneath.
- Technical section measured at 390, 620, 800, 861, 1041, 1200, 1440, 1920 px. The four blocks
  are always in order (diagram → how it works → source code → tools), the diagram is the full
  content width and reports its true 1920 × 1080 size, rendering at the file's own 1.778 ratio
  (1112 × 624 at 1440, 930 × 522 at 1041, 711 × 399 at 800, 335 × 187 at 390) with no crop, the
  button stays 255 × 58 inside the shell, there is no horizontal overflow and no console error
  at any width. Air between blocks: 78 / 92 px at 1440, 56 / 66 at 1041, 43 / 50 at 800,
  38 / 46 at 390. The image fades in through the same `is-loaded` hook as the other frames.
- Lightbox exercised by script at 390, 800, 1041, 1440 and 1920 px with the real diagram: it
  copies `src`/`alt` from the frame and opens 1341 × 767 inside the 1440 × 900 window
  (1312 × 738 image), 971 × 556 at 1041, 1515 × 865 at 1920 — always fully inside the viewport.
  At 390 the image is 772 px wide in a 340 px scrollable window, so it can be panned. ✕,
  backdrop click and Escape all close it, clear `has-image`, reset the scroll position and
  return focus to the diagram. No page overflow while open.
- Reveal: the diagram's `.reveal` gets `is-in` as the section scrolls in, and the nav marks
  "Technical" as current. (Transitions cannot be watched in this session — see the caveat below.)
- Images now also show with JavaScript off (added to the `<noscript>` block).
- The `index.html` hero block was found reverted to the placeholder version (image
  commented out, `.frame__empty` back) after an editor save; the `<img>` and the no-JS
  rule were restored. If the image ever disappears again, check that the `<img>` in
  `.frame--hero` is not commented out.
- Not checked by eye: no screenshots were possible in this session. The colours, the egg
  frame, the density of the grain, the feel of the scroll morph and the new timeline's glow
  are unverified visually.

## What is next

1. Look at it on a laptop, then on a phone (`npm run phone`, or GitHub Pages after a push).
   Things to judge: whether the key image now sits far enough left on a desktop-sized window
   (`--hero-air` is the one number to change), whether the 3:2 frame on a phone keeps enough of
   the photo, and whether the opening title is as wide as you want it (it stops at the text
   column, not the screen edge — say the word and it can bleed to the very edges). The hero
   morph is desktop-only; on a phone the page opens on the plain layout.
2. Look at Section 02 / Development on a laptop and a phone: whether the spine and the three
   numbered chips read clearly, whether the alternating image/panel rhythm looks right, and
   whether the tall phone screenshots sit well beside the text. The images are in place and
   uncropped — add the `alt` text and the three captions when you get to them. On a phone the
   screenshots are capped at 420 px and centred above their panels.
3. Look at Section 03 / Technical on a laptop and a phone: the diagram is in place (1920 × 1080,
   uncropped) — judge its size on a phone, where it sits 335 px wide until you tap it, the
   "Enlarge" tag, and the lightbox (on a phone the diagram opens at 2× and pans). The page
   behind the lightbox is not scroll-locked on purpose, to avoid a 10 px jump when the
   scrollbar disappears — say if you would rather it were frozen. Still to fill: the diagram's
   `alt` text, the repository URL and the tools list.
4. Fill in placeholders. Start with `assets/images/` — see the README in that folder.

## Replace-your-content checklist

| What | Where |
|---|---|
| Title, meta description | top of `index.html` |
| Key image | `assets/images/keyimage.jpg` — in place; add `alt` text and check the crop |
| Film | `assets/videos/demo.mp4` — in place; 49 MB, worth a smaller web cut |
| Three description paragraphs | `#about` |
| Live project URL | `href` on `.cta__btn` — done, points at the phase-2 Pages build |
| Device chips, instructions | `.cta__requires` |
| Four stills | `assets/images/still1.png`–`still4.png`, `.gallery` — in place; add `alt` text |
| Three development images | `assets/images/phase1.png` … `phase3.png` — in place; add `alt` text |
| System diagram | `assets/images/diagram.jpg` — in place (1920 × 1080); add `alt` text |
| How it works | the paragraph under `.tech__how` — your text is in |
| Repository URL | `href` on `.tech__btn` — placeholder `YOUR-USERNAME/YOUR-REPOSITORY` |
| Tools and methods | the `.ph` under `.tech__tools` |
| Stage descriptions, observations, changes | `.stage__body` text in `#development` |
| Course, year, credits | footer |
