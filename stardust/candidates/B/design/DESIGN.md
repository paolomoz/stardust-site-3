---
name: "stardust.style"
description: "Variant B (the star) of the deep-space system of stardust.style: the pixel-star mark as the page architecture, a square module, geometric display capitals, flat gold as the only light. Palette unchanged from the 2026-12-15 direction."
colors:
  void: "#0b0a10"
  starlight: "#f6eedc"
  gold: "#f4cb6f"
  ion: "#58a6b2"
  violet: "#9c86c8"
  halo: "#f8e3ae"
  ember: "#c98e5a"
  dust: "#b9ad9d"
  ash: "#91877a"
  pale: "#dfd6c4"
  umbra: "#14121a"
  penumbra: "#1f1c27"
  rule: "#2d2936"
  steel: "#36313f"
  steel-light: "#443e4f"
  starlight-bright: "#fffaf0"
  lane-dust: "#b3a293"
  lane-rule: "#4a3b3a"
  lane-deep: "#211a1a"
  lane: "#2b2221"
  primary: "#f4cb6f"
  secondary: "#58a6b2"
  bg: "#0b0a10"
  fg: "#f6eedc"
  accent: "#f4cb6f"
  muted: "#b9ad9d"
  dim: "#91877a"
  display-muted: "#dfd6c4"
  surface: "#14121a"
  surface-raised: "#1f1c27"
  border: "#2d2936"
  button-secondary: "#36313f"
  button-secondary-hover: "#443e4f"
  button-hover: "#fffaf0"
  band-ink: "#f6eedc"
  band-ink-muted: "#b3a293"
  band-line: "#4a3b3a"
  band-tint: "#211a1a"
  band-paper: "#2b2221"
typography:
  display:
    fontFamily: "Jost, \"Jost Fallback\", Futura, \"Century Gothic\", \"Avenir Next\", sans-serif"
    fontSize: "84px"
    fontWeight: 500
    lineHeight: "88px"
    letterSpacing: "1.68px"
  headline:
    fontFamily: "Jost, \"Jost Fallback\", Futura, \"Century Gothic\", \"Avenir Next\", sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: "48px"
    letterSpacing: "0.88px"
  title:
    fontFamily: "Jost, \"Jost Fallback\", Futura, \"Century Gothic\", \"Avenir Next\", sans-serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: "40px"
    letterSpacing: "0.72px"
  subtitle:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
    letterSpacing: "-0.3px"
  hero-lede:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: "30px"
    letterSpacing: "-0.2px"
  lede:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "-0.045px"
  body:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "14.52px"
    letterSpacing: "-0.15px"
  code:
    fontFamily: "ui-monospace, \"SF Mono\", SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  hand:
    fontFamily: "Caveat, caveat-fallback, \"Segoe Print\", \"Bradley Hand\", cursive"
    fontSize: "46px"
    fontWeight: 500
    lineHeight: "48px"
rounded:
  primary: "2px"
  panel: "0px"
  window: "0px"
  pill: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "96px"
  gutter: "16px"
components:
  button-primary:
    backgroundColor: "{colors.starlight}"
    textColor: "{colors.void}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
    height: "32px"
  button-secondary:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
    height: "32px"
---

<!-- stardust:provenance
  writtenBy: stardust:prototype (variant B design context)
  writtenAt: 2026-12-15T14:05:00Z
  variant: B
  readArtifacts:
    - design/ (variant A, the settled system this extends)
    - stardust/direction.md
    - stardust/candidates/B/direction.json
    - stardust/prototypes/index-B-proposed.html
    - stardust/current/assets/logo.svg
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png (user anchor image)
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Design System: stardust.style (variant B, the star)

## 1. Overview

**Creative north star: the mark is the architecture.** The pixel-star mark (one core square, four
straight rays of three squares, four diagonal squares) leaves the 18px logo and becomes the
structure of the page. One square cell, the module, is both the unit of the page grid and the
pitch of the star. In the hero the star is drawn seven cells wide and its straight rays are the
gutters of a two-by-two layout: headline, lede and seed, the run, what the run writes. Below the
hero the same module sizes every row and cell.

Key characteristics:
- A square module (`--module-size`, 88px): 13 columns from 1100px up, with the star's axis on
  column 7; 9 columns below that. Rows, bands, cells and the headline's line-height are whole
  modules.
- One light source, and it is flat: gold squares in the mark's opacity steps (0.5, 0.72, 1 along
  a ray, 0.6 on the diagonals, halo for the core). No glow, no gradient, no canvas.
- What is left of the nebula is a field: a lattice of 2px dust squares on the module's corners
  and a few brighter squares, in the hero only, cleared under content.
- Geometric capitals (Jost) for the display voice only; Inter for body and UI; system mono for code.
- Cells and hairlines instead of windows: nothing is rounded, nothing floats.
- Void by default, one change of ground: the "Two ways in" band on the dust-lane umber, as in
  variant A.
- One authored moment: the star assembles from its core outward once on load. The demo then plays
  the six chapters as product playback.

Voice: unchanged from variant A. Plain, confident, second person, short declaratives. The copy is
sentence case in the source; capitals on display headings are typographic (CSS), never rewritten.

## 2. Colors

All values come from the picture (`4-nebula.png`): its darkest third averages `#141317`, its
highlights `#f8f0db`, its vivid hues are gold `#f4cb6f`, teal `#58a6b2`, violet `#6e578a` and
copper `#8c5c48`. Text-on-ground pairs are checked for WCAG AA (lowest pair 4.75:1).

### Primary
- **Star gold** (`gold`, `#f4cb6f`, alias `accent`/`primary`): the one light source. Chapter bands,
  hero accent verbs and highlight, success statuses, the star, the headline's full stop, the ray squares.

### Secondary
- **Ion teal** (`ion`, `#58a6b2`, alias `secondary`): the second lane in diagrams, the "after" page
  in drawings, running statuses.
- **Nebula violet** (`violet`), **ember** (`ember`) and **halo** (`halo`): decorative only. Violet
  is the third data lane; ember lights alternate letters of the footer wordmark on hover; halo is
  the core square of the star.

### Neutral
- Ground: **void** (`void`, alias `bg`), a violet-leaning near-black, never `#000`. Text:
  **starlight** (`starlight`, alias `fg`), **dust** (`muted`), **ash** (`dim`), **pale**
  (`display-muted`, step subtitles). The neutrals are warm: they are the picture's dust, not grey.
- Surfaces: **umbra** (`surface`) for windows, the quote paper and hover grounds; **penumbra**
  (`surface-raised`) for chips, nodes, inputs. Hairlines: **rule** (`border`).
- Buttons: starlight primary (`button-hover` = `starlight-bright`), **steel** secondary
  (`button-secondary`, hover `steel-light`).
- Dust-lane band: `band-paper` (`lane`), `band-tint` (`lane-deep`), `band-line` (`lane-rule`),
  `band-ink` (starlight), `band-ink-muted` (`lane-dust`).

### Named Rules
- **One light source.** Gold is the only colour that reads as light. Teal and violet never tint
  text, borders of controls, or buttons.
- **Warm neutrals on a cool void.** Text and secondary text lean warm, the ground leans violet;
  never neutral grey, never pure black or white.
- **Roles, not values.** CSS uses the role names (`--color-fg`, `--color-surface`, ...); the
  brand-native names appear only in drawings and the atmosphere.
- **Translucency is derived.** Washes are fixed alphas of palette colours, not new colours.

## 3. Typography

Two families and the system mono.
- **Jost** (self-hosted variable, `--font-jost`, `--heading-font-family`), weight 500, uppercase,
  tracked +0.02em. Display roles only: the hero headline, section headings, route and step names,
  the chapter band, the footer wordmark. Chosen because the release picture's wordmark is
  Futura-lineage geometric capitals (circular O/D/U, pointed W, classical narrow E/S) and Jost is
  the open-source face in that lineage with real proportions rather than uniform widths.
- **Inter** (self-hosted `interVariable`), 400/500/600, `cv11` + `ss01`: every body, lede, label
  and control. Sentence case.
- System mono for genuine code: commands, hashes, URLs, paths.

### Hierarchy
- **display** 84/88, 500, +0.02em, uppercase: the hero h1. One module row per line
  (`font-size: 0.955 x module`, `line-height: 1 module`), so it scales with the grid; 1.12 x module
  on the 9-column grid.
- **headline** 44/48, 500, +0.02em, uppercase: section headings (30/34 on the 9-column grid).
- **title** 36/40, 500, +0.02em, uppercase: step names and the chapter band; route names 28/32.
- **subtitle** 20/28, 500, Inter, sentence case: step taglines.
- **hero-lede** 22/30 and **lede** 18/24 in `muted`; **body** 16/24; **body-sm** 14/20.
- **label** 12/14.52; **code** mono 13/18, no ligatures.

Caveat (the handwritten quote) is inherited in the tokens but not used in this variant's scope.

## 4. Layout

- The grid is `--cols` columns of `--u` (`--u = min(--module-size, (100vw - 48px) / 13)`),
  centred; `--max-width` is 13 modules (1144px). No dashed frame guides.
- Hero: four module rows, then the run. Rows 2 and 3 carry the headline (left) and the lede and
  seed (right); row 4 is the horizontal ray; the vertical ray is column 7. Content sits in columns
  1 to 5 and 9 to 13, the star in between. The rays continue to the grid edges as hairlines.
- Sections pad one module top and bottom and start with a full-bleed hairline. Section heads are
  split on the same columns as the hero: heading from column 1, lede from column 9.
- Routes are rows of cells (4 + 4 + 5 modules), steps a 5 + 5 + 3 row of cells, five modules tall.
- Breakpoint 1100px: below it the grid is 9 columns (`--u` up to 72px), the star leads the hero
  at 7 x 7 cells and everything stacks in reading order.

## 5. Elevation & Depth

Flat. No shadows: `--shadow-window` is a hairline only. Depth is the two surface steps and 1px
rules. The field sits behind content and is cleared under it.

## 6. Shapes

Squares. Radius 2px (`--radius`) for buttons and nav items; 0 for everything else
(`--radius-panel`, `--radius-window`, `--radius-pill`). Status marks, checks, swatches, block
icons, the caret, list markers and the headline's full stop are squares. A "ray" is a short row
of squares stepping up in opacity; it marks a sequence (a route's steps, the chapter band).

## 7. Components

Page-level patterns in this variant's scope (block contracts in `components/`, inherited):
- **header**: sticky bar on the grid; brand mark, in-page links, GitHub, one primary install CTA.
- **stage**: the star as a four-quadrant hero. Top left the headline, top right the lede and
  seed, bottom left the command line and the six chapters as a frameless list with square
  markers, bottom right the chapter's mock, frameless. No browser window, no nebula canvas.
- **doors**: the dust-lane band; each route is one whole-row link of cells: name, tagline and
  flow with its ray; the A-to-B drawing; the shortcut and the way in.
- **chapter-intro**: one module row of gold, full bleed, the chapter name in capitals and a ray
  in void squares; then heading left, lede right.
- **step**: a bordered row of cells. A one-module header (name left, command right), then the
  mock on the umbra ground, the tagline and body, and the list as four one-module cells with the
  GitHub link in the fifth.
- **footer**: the brand line, then STARDUST in display capitals across the full grid, each
  letter lighting on hover.
- **quote**, **showcase**, **flow**, **install**: outside this variant's prototype; inherited
  from variant A until they are drawn on the module.

Buttons: primary starlight on void, secondary steel; 32px tall (40px for a route's way in),
14px/500, 2px radius. Exactly one primary per region.

## 8. Do's and Don'ts

### Do:
- Change a value in `tokens/tokens.json`, then regenerate; never hand-edit the front matter above.
- Size things in modules: rows, bands, cells, the star, the headline.
- Use the role tokens in new CSS; add a token before adding a literal.
- Keep gold flat. Vary it by the mark's opacity steps only.
- Keep illustrations as product UI in hairlines on the surface steps, with square marks.
- Write sentence case in the content; set capitals in CSS on display headings only.

### Don't:
- Don't add glows, orbs, lens flares, glass, gradient blobs or gradient text. There is no
  atmospheric canvas in this variant.
- Don't round anything beyond 2px, and don't use circles for dots, checks or marks.
- Don't set body, labels, controls or code in the display face, and don't set it in lower case.
- Don't let teal or violet read as a second accent: no teal links, buttons or headings.
- Don't put the field under text or mocks, and don't use it outside the hero.
- Don't draw a second star. The hero's is the only one at scale; elsewhere the mark appears as
  the logo or as a ray.
- Don't use pills for statuses or tags: statuses are a square and a word, tags are words.
