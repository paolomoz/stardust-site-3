<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-15T14:25:00Z
  page:             index
  variant:          C (collapse)
  againstDirection: stardust/candidates/C/direction.json
  consumedBy:       stardust/prototypes/index-C-proposed.html
  readArtifacts:
    - stardust/prototypes/index-proposed.html (variant A)
    - stardust/prototypes/index-shape.md
    - stardust/candidates/C/design/
    - stardust/direction.md
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png
-->

# index — variant C, "collapse" (full page)

**This variant amplifies the hero's promise and its moving parts ("Takes a website & brings it
back": the dust and the old-page to new-page drawings) in service of the product principle
"show the run".** What if the page performed what the product does?

Pinned: palette (variant A's tokens, values untouched), type (interVariable, system mono, Caveat),
copy (verbatim from variant A; the drawn old page has no words), the product (the hero ends on the
six-chapter demo; "Install Stardust" stays in the sticky header).

## The story, beat by beat

Revised 2026-12-15 after the owner picked option 2 (Squares) of the old-page options and asked to
"move [the lede + seed block] to overlay the old website wireframe, on scroll it fades out before the
squares start shuffling". `index-C-proposed.html` is now this version; `index-C-wireframes.html`
is frozen as the record of the three options.

One pinned stage (the hero), `--story-length` = 3 viewport heights of travel (unchanged). Progress
`p` is the fraction of that travel; pixel values are for a 1440 x 900 viewport (2700px of travel).

| Beat | p | scrollY at 1440x900 | What happens |
|---|---|---|---|
| 0 Rest | 0 to 0.02 | 0 to 54 | The headline alone in its row, left, on the mosaic's left edge. Below it the old page made of squares (75 x 37 cells on a 14px module, one dust grey at a few opacity steps) under a flat void veil: every square at 34% of its strength. The lede and seed line sit ON it, large, as the statement of the first screen. |
| 1 Statement fades | 0.02 to 0.072 | 54 to 195 | The lede and seed line fade (opacity, 8px of upward travel). Nothing else moves. |
| 2 Veil lifts | 0.05 to 0.1 | 135 to 270 | Every square comes up to full strength, in place. |
| 3 Whole | 0.1 to 0.108 | 270 to 292 | The complete old page, statement gone, no square has moved. |
| 4 Come loose | 0.108 to 0.223 | 292 to 600 | Squares leave the module, edges first, by a few pixels. Dust starts to show through. |
| 5 Collapse | 0.15 to 0.54 | 405 to 1458 | Squares stream inward on the spiral, outer ones first, shrinking and warming from grey to gold. |
| 6 Star | 0.34 to 0.57 | 918 to 1540 | The mark builds from flat gold squares as they arrive; complete at 0.555, alone to 0.57. |
| 7 Reassemble | 0.585 to 0.912 | 1580 to 2462 | Each square goes back out to its own cell, now carrying the demo window drawn in the same module (edge, bar, step list, swatches in their real colours, type sample, text rows). The star shrinks into the address bar's mark (0.64 to 0.87). |
| 8 Land | 0.875 to 0.95 | 2362 to 2565 | The real demo takes over from the mosaic and starts running at 0.9. The lede and seed line fade back in beside the headline (0.885 to 0.95). |
| 9 Rest | 0.95 to 1 | 2565 to 2700 | The finished hero: headline left, lede and seed right, the demo working. The stage unpins. |

Scrubbing back reverses every beat exactly: under 0.86 the demo is handed back to the mosaic, and
at the top the statement and the veil are restored.

**The overlay.** The lede and seed line are one element (`.story-say`), never duplicated, so there
is one copy in the accessibility tree and the seed script paints one line. It has two places: on
the mosaic (class `is-over`, placed by script) for the first half of the story, beside the headline
for the second half and in every fallback. It changes place at p 0.5, while its opacity is 0.
At rest the whole old page (all 75 x 37 cells, edge to edge) lies under a flat void veil of alpha
0.66, implemented as the squares' own opacity (each drawn at 34% of its strength; no element, blur,
glow or gradient), so the page made of squares is still read behind the statement. The lede is set
at 3.6 modules (50px at 1440 and 1920; seed line 13px), left-aligned, two cells in from the left
edge of the old page's hero image block and centred in that block vertically; lines break as
authored. Worst case, against the brightest veiled square (the old page's headline bars, rgb
65,61,60): lede in dust 4.87:1, gold words 6.96:1; the seed line's ash tail would be 3.04:1, so the
whole seed line is set in dust (4.87:1) while it is on the veil. Where the text actually sits (the
hero image block, rgb 32,30,33 at most) dust is 7.5:1 and gold 10.7:1. The gold chip is unchanged
(void on gold).

**Headline row.** With the lede gone at rest, the headline stays left, on the mosaic's left edge,
and the statement below is left-aligned on the same system (headline, then the statement on
the veiled old page, both from the left). It does not move during the story, so when the lede and seed line
return they take the right half of the row, as in the earlier finished state.

**Assumption (coordinator's decision, flagged to the owner).** The lede and seed line are page
content and must not disappear for good: they return in the finished hero when the demo lands. The
finished hero (end of story, reduced motion, no JavaScript, under 760px) therefore shows headline,
lede, seed line and demo, as before.

Motion register: `collapse` (bespoke, see direction.json). One authored moment. After it: the two
fork lines of "Two ways in." wipe in once; nothing else enters.

## Old-page options (index-C-wireframes.html)

The owner chose C but found the opening old-page wireframe sloppy. `index-C-wireframes.html` is
variant C with the old page of the story switchable between three treatments. It is frozen as the
record of that choice: the owner picked option 2, which `index-C-proposed.html` now carries on its
own (see the story above). `stardust/.work/variant-C/build.py` generates `index-C-proposed.html`
only; the script and parts that produced the wireframes file are kept under
`stardust/.work/variant-C/frozen-wireframes/`. The
switch is review chrome, not design: a fixed bottom-centre control ("Old page · 1 Survey · 2 Squares
· 3 Old stardust"), keys 1/2/3, `?wire=1|2|3` (default 2). It re-renders at the current scroll
position, is injected by script, and is hidden without JS, in print, under 760px and with reduced
motion (the story is off there and the finished hero shows, as before). Beats and scroll ranges in this
section are those of the first version of the story (break from 0.035, collapse 0.16 to 0.55), not
of the table above. Every option sits in the demo's rectangle.

1. **Survey: the page being read.** A specific tired website as a measured drawing in one hairline
   weight, inset in the rectangle with corner ticks and a dimension line: logo, search field, five
   nav links, a carousel with a blob for a hero image, arrows and four dots, a two-bar display
   headline, body lines, a sidebar with an ad box, a three-card row with rounded corners, a footer
   row and a cookie bar with two buttons. Six leader lines connect parts of it to the six tags of
   the Extract mock, read from the mock's own DOM ("serif display", "1.25 scale", "radius 12px",
   "voice: assured", "5 pages", "gradient blob hero"), set in the system mono at 11px in dust on
   void, in the margins of the rectangle, never near the copy row. Collapse: the leaders retract
   (0.04 to 0.16), the drawing falls in as before, the tags stay where they are through the star
   beat, then travel (0.62 to 0.86) to their places in the demo's Brand surface mock, condensing to
   the tag's own width, and hand over to the real tags at landing. Read first, taken apart second.
2. **Squares: the page made of squares.** No lines at all. The old page is a mosaic on a fixed
   square module (rectangle width / 76, 14px at 1440 and 1920, so 75 x 37 cells, 12px squares with
   a 2px gap, integer-aligned) in one dust grey at a few opacity steps: nav strip with logo, links
   and button, an image block with a lighter square in it, two headline bars, text rows, three
   cards. Collapse: squares come loose from the edges inward (0.035 to 0.19), stream in on the
   spiral (0.12 to 0.55) shrinking and warming from grey to gold, and feed the star. Reassembly
   (0.585 to 0.9): each square goes back out to its own cell, now carrying the demo window drawn in
   the same module (edge, bar, step list, the six swatches in their real colours, the type sample,
   text rows), before the real demo takes over. One material from first frame to last.
3. **Old stardust: the page is the old stardust.style.** A drawn, condensed miniature of the live
   site as captured today (vertical spacing compressed so header, hero, demo window, cream band
   and gold strip fit the rectangle; not a screenshot, no raster): night-navy ground, header with
   the mark, the page's own headline as real small text, lede bars with the gold highlight, the
   demo window with its step list and six swatches and "Aa", the cream "Two ways in" band with two
   cards, the gold chapter strip. Collapse: the navy ground drains (0.06 to 0.3), each fragment's
   old colour drains to its dust colour as it falls, and the old demo's parts are paired with the
   new demo's parts (bar to bar, address field to address field, swatch to swatch, row to row), so
   stardust takes itself apart and comes back as itself.
   **Palette exception:** the old-site colours (#081e3d, #112644, #1d314d, #243752, #32445d,
   #f4f2ec, #a9bbd6, #f7ca6e, #4b8df8 and the old demo's swatches) are allowed in option 3 as drawn
   content on the story canvas only. They are literals in the option-3 builder; no CSS rule, token,
   text or control uses them, and they are recorded in the file's provenance.

## Sections in render order

Full page since 2026-12-15; all copy, mocks, images and scripts verbatim from variant A.

1. **header** (`full-bleed`): as variant A; sticky, "Install Stardust" always reachable.
2. **hero** (`pinned-split`): the stage above.
3. **two-ways-in** (`fork`): dust-lane band. Heading and lede, then one old page (A, on its old
   base), two hairlines, two stacked whole-row links: Redesign (B = a new design) to `#redesign`,
   Migrate as is (B = the same design on the new base) to `#migrate`.
4. **redesign-chapter** (`stack`): gold band; heading and lede with, on the right, the way taken
   echoed from the fork on a dust-lane tile (old page A, arrow, the new design B); the Extract,
   Direct and Prototype steps in the same composition (name + command, tagline, body, plain list,
   GitHub link, mock on the right); then the handwritten quote, which in C closes the chapter and
   leads into the showcase (variant A has it under the chapter intro).
5. **showcase** (`split-media`): Frescopa before and after, as variant A.
6. **migrate-chapter** (`stack`): gold band; heading and lede with the fork echo (old page A,
   arrow, the same page on the new base); the flow row; Replica, Deploy, Rollout; the quote closes
   the chapter.
7. **install** (`split-media`): as variant A; the copy button works.
8. **footer** (`full-bleed`): brand lines, link columns, seed line, the giant wordmark with its hover.

Carried through from C's language: squares instead of dots (status marks, platform nodes in the
fork drawings, quote marks); statuses are a square and a word, the word in muted text and the
square carrying the state (gold delivered, teal deploying, dim pending). The dust stays in the hero.
No entrances after the fork lines of "Two ways in.".

Every in-page anchor lands 72px under the top (header 57px): header Redesign, Migrate, Install
Stardust; the two fork rows; the three footer links.

## Structural deltas versus variant A

- Hero layout strategy: centred stack over an atmosphere becomes a pinned stage with a split copy
  row (h1 left, lede and seed right) over a story canvas; the demo is container-width (1056px, on
  the column guides) instead of 1180px.
- Hero medium: the WebGL nebula with colour washes is replaced by a flat 2D canvas of squares; the
  old page made of squares, the star and the reassembly are new.
- Hero copy: at the start of the story the lede and seed line are set on the old page, not beside
  the headline; they return to the row at the end.
- "Two ways in." layout strategy: a two-card grid, each card with its own A to B pair, becomes a
  fork with A drawn once and the routes as stacked rows. The Migrate drawing changes accordingly
  (the old page itself on a new base, where variant A drew a neutral page).
- Section presence and order: the same sections as variant A; the two chapter quotes move from
  the chapter intro to the chapter's end, and each chapter head gains the fork echo.
- Demo behaviour: held on its first chapter until the story lands, then runs as in variant A.

## Fallbacks

- **Short viewports.** The whole pinned stage must be visible under the header. From 900px down the
  stage gives up room in a fixed order: top and bottom padding, the gap under the headline, the
  demo's minimum body height, then the density of the demo's step list. It fits down to a viewport
  660px tall. Under 660px, or whenever it still does not fit (for example a 900px-wide viewport,
  where the demo stacks and is taller), there is no story: the finished hero.
- `prefers-reduced-motion: reduce`: no pin, no travel, no drift. The finished hero over one still
  frame of dust; the demo does not autoplay (as variant A).
- No JavaScript: the finished hero, empty canvas (plain void), everything visible.
- Under 760px wide: the finished hero, copy stacked, the demo as in variant A's mobile layout.
- Keyboard: focus entering the demo before it has landed jumps the page to the end of the story.
- A script error in the story switches it off and leaves the finished hero.

## Open questions

- The first screen shows the old page, not the product, until the reader scrolls about three
  screens. Is that acceptable for the install conversion, or should the story be shorter (2
  viewport heights) or start part-way in?
- Nothing tells the reader to scroll (the copy is pinned verbatim, so no cue text was added).
- The dust is restrained (no washes). Is the hero too quiet at rest compared with variant A?
- The Migrate "B" drawing now shows the old design on the new base. It matches "Same design, new
  platform." but differs from variant A's neutral page: keep?
- The seed line fits its column at 1440 with about 8px to spare; a longer date format would wrap.
