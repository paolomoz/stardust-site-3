---
id: stage
version: 0.1.0
lifecycle: interim
---

# Stage

## 1. Requirements

## 2. Rules and reasons

The hero (light design, 2026-12-16). The block renders the light hero from its three rows: the
seed line, the giant headline, the lede in the right column, and under them the live demo, a
browser window that plays the six chapter mocks as one stardust run (4.6 s a chapter, working
step buttons, paused off-screen, no autoplay with reduced motion). The pale band behind it is
full-bleed and reaches up under the header.

The dark opening. Where the story can play (motion allowed, at least 760px wide and 660px tall,
and a dark stage that fits), the block also appends to the body a fixed dark layer (`.night`:
the previous design's header, headline, statement and a canvas of dust with an old page drawn in
squares) and a canvas for the hand-over (`.story-fx`), and pins the hero in its section for
`--story-length` viewport heights (the section is `.story-track`, the block's wrapper
`.content-header` is the pinned element). Scroll scrubs the story (`blocks/stage/story.js`): the
statement fades, the old page collapses into the star, the dark headline grows into the light
headline's box, the star ignites, and light spreads in 28px cells, cutting the dark layer away
with `clip-path` so the real page shows in every lit cell; tiles build the demo window, the real
demo takes over at 85% and starts running at 89%. Scrubbing back reverses every beat. A jump of
more than a fifth of the travel in one frame is taken at once.
The dark layer is a visual twin: built from presentational clones (`aria-hidden`, links out of
the tab order). Focus goes to the real header (the ring is shown on the twin); focus entering the
demo before it has landed jumps to the end of the story.

First paint. `head.html` decides before first paint: `html.story-on` when the page has a stage
block and the story can play, plus `html.story-wait` when the page will not open at the top (a
hash, or a reload further down than half the travel). With `story-on` the page is dark from the
first frame (a curtain on the root until the dark layer is up, `html.story-live`); with
`story-wait` the dark layer stays hidden until the page has loaded and the story has read the
scroll position; without `story-on` nothing dark is ever displayed. The travel is reserved in CSS
(`.story-track::after`), so nothing below the hero moves when the story module arrives.
The light headline is the LCP element; it waits for neither the fonts, the demo's lock nor the
story module, which is imported on demand (never on phones).
PSI hardening kept: every mock stays mounted until the brand font has loaded, then the demo's
stage area is locked and only the playing mock stays mounted; the story unlocks it while it
measures (`hooks.open()` / `hooks.close()`).
Fallbacks (the light page, static): under 760px wide, under 660px tall, a dark stage that cannot
fit, reduced motion, no JavaScript, an error in the block or in the story.
Decode tier: template-slotted: authored elements are MOVED into the hero; the demo and the dark
opening are presentational.

Authoring rows:
  1. <h1> the page headline
  2. <p> lede: line 1, <br>, <strong>bold verbs</strong>, <em>the close</em>
  3. <p><strong>seed</strong> tail text</p>

Generated text (runtime values, allowlisted): in the dark opening, the seed hash
`md5("brand" · <today>) → <hash> ·`; the Direct mock's date. The demo's step names, taglines,
commands and mock lines are presentational clones of the step blocks' authored text (EW4:
instrumentation stripped).
@ew-exempt <p> demo clones — presentational copies of the step blocks' authored lines
