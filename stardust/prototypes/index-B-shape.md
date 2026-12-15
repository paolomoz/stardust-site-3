<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape (variant B)
  writtenAt:        2026-12-15T14:10:00Z
  variant:          B
  page:             index
  pageUrl:          https://stardust.style/
  againstDirection: stardust/candidates/B/direction.json over stardust/direction.md (Active 2026-12-15)
  readArtifacts:
    - stardust/prototypes/index-proposed.html (variant A: copy, mocks, palette)
    - stardust/prototypes/index-shape.md
    - design/ and stardust/candidates/B/design/
    - stardust/current/assets/logo.svg
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png
-->

# index, variant B: the star

This variant amplifies the pixel-star mark (squares on a grid, four straight and four diagonal
rays) in service of "precise, calm, quietly confident": the mark becomes the page's architecture.

Scope: a first screen and a half (header, hero, two ways in, the Redesign chapter intro and its
Extract step, a minimal footer). Copy, palette and product mocks are variant A's, unchanged.

## The module

One square cell, 88px (`--module-size`). 13 columns from 1100px up (1144px wide, the star's axis
on column 7); 9 columns below (cell up to 72px, 36.4px at 360). Display type: Jost capitals,
weight 500, +0.02em. Radii 0, 2px on buttons.

## Sections in render order

1. **header** (`data-layout="full-bleed"`): as variant A, on the grid, square controls. Keeps
   "Install Stardust".
2. **hero** (`data-layout="mark-quadrants"`): the star, seven cells wide, flat gold squares in the
   mark's opacity steps, centred on column 7 / row 4. Its straight rays divide four quadrants:
   - top left: the h1, two lines, each exactly one module row, with a gold square full stop;
   - top right: the lede and today's seed, sitting on the horizontal ray;
   - bottom left: the command line and the six chapters (two groups) as a frameless list with
     square markers;
   - bottom right: the active chapter's mock, frameless.
   The rays continue to the grid edges as hairlines. Behind: a lattice of 2px dust squares on the
   cell corners and a few brighter squares (what is left of the nebula canvas), cleared under
   content. On load the star assembles from the core outward, once.
   Under 1100px: the star first (7 x 7 cells), then h1, lede, seed, the chapters as a horizontal
   strip, the mock.
3. **two-ways-in** (`data-layout="rows"`): the dust-lane band. Heading from column 1, lede from
   column 9. Each route is one whole-row link of cells: name + tagline + flow (with a ray of four
   or three squares, one per step); the A-to-B drawing; the shortcut and the way in. Stacks to
   single cells under 1100px.
4. **redesign-chapter** (`data-layout="cells"`): one module row of gold, full bleed, REDESIGN in
   capitals and a ray in void squares. Heading left, lede right. Then the Extract step as a
   bordered row of cells: a one-module header (name, command), the capture mock on umbra (5
   columns), tagline and body (5), the list as four one-module cells and the GitHub link in the
   fifth (3). Under 1100px: header, copy, mock, list.
5. **footer** (`data-layout="full-bleed"`): brand line, then STARDUST in capitals across the grid.

## Structural deltas versus variant A

- **Hero layout strategy**: centred stack over a nebula canvas with a browser window below
  becomes a four-quadrant composition divided by the star's rays; no canvas, no window frame;
  headline left-aligned in capitals.
- **Demo restaging**: sidebar-in-a-window becomes command + chapter list and mock on either side
  of the vertical ray. Same six chapters, same mocks, same script.
- **Two ways in**: two side-by-side cards become two full-width rows of cells; the action moves
  from the card foot to the row end; section head splits heading left / lede right.
- **Step**: copy left / mock right with the list under the copy becomes header row + mock, copy,
  list as three cells, mock leading.
- **Chapter band**: label strip becomes a one-module gold row with a ray.
- **Section order**: unchanged within scope. Out of scope and not drawn: the quote, Direct and
  Prototype steps, showcase, the Migrate chapter, install, the footer link columns.
- **Type and shape**: Jost capitals for display; radii 8/12/16/pill become 2/0/0/0; status dots,
  checks and block icons become squares.

## Open questions

1. Motion budget: the star assembling is the authored moment, and the six-chapter demo still
   autoplays (it is the product working). If "at most one" is meant strictly, the demo could wait
   for a click or lose its per-element staggers.
2. The gold mass: thirteen flat gold squares between the copy and the demo are deliberate, but
   the ray squares could drop from 72% to about 60% of a cell if the star competes with the mock.
3. 1100px to 1280px: the 13-column layout holds but the route command wraps
   (`/stardust:uplift <url>`); 900px to 1099px uses the stacked 9-column layout at a 648px column,
   which is narrow for a tablet in landscape. A 2-column tablet arrangement is not designed.
4. The footer wordmark is steel on void (1.57:1) as in variant A: decorative, labelled, not text
   to be read. Keep or lift?
5. The brand in the header stays "stardust" in Inter; setting it in the display capitals would
   match the release picture but changes the logo lockup.
6. Sections outside the scope (quote, showcase, flow, install) are not yet drawn on the module.
