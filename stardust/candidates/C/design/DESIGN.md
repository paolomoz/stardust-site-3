---
name: "stardust.style"
description: "Deep-space system of stardust.style: void ground, one star-gold light source, ion teal and nebula violet as data colours. Direction set 2026-12-15 from the 1.0.0 nebula picture."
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
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "72px"
    fontWeight: 500
    lineHeight: "76px"
    letterSpacing: "-2.4px"
  headline:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: "56px"
    letterSpacing: "-1.08px"
  title:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "40px"
    letterSpacing: "-0.72px"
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
  primary: "8px"
  panel: "12px"
  window: "16px"
  pill: "9999px"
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
  writtenBy: stardust:prototype (variant C candidate, "collapse")
  writtenAt: 2026-12-15T14:20:00Z
  readArtifacts:
    - design/DESIGN.md (variant A, the settled system this file extends)
    - stardust/prototypes/index-C-proposed.html
    - stardust/candidates/C/direction.json
    - stardust/current/_brand-extraction.json
    - stardust/current/design/
    - stardust/direction.md
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png (user anchor image)
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Design System: stardust.style

## 1. Overview

**Creative north star: the page performs the run.** Variant C ("collapse") keeps the settled
system (void ground, one star-gold light source, product UI in hairlines) and moves one thing:
the hero stops describing what stardust does and does it. An old web page, built from the same
square as the mark, comes loose, streams inward on a spiral into the star in the shape of the mark,
and comes back out as the product's own demo window. It is the picture made for the 1.0.0 release,
played by the reader's scroll.

Key characteristics:
- Void by default, one change of ground: the "Two ways in" band sits on the warm umber of the
  picture's dust lanes.
- One light source (star gold). Ion teal and nebula violet are data colours in diagrams and the
  colours of the dust, never text, buttons or headings.
- One material: the square. The old page is a mosaic of squares on a fixed module (one dust grey
  at a few opacity steps); the star is flat gold squares on the mark's grid; the demo window is
  first drawn in the same module; status marks, platform nodes and quote marks are squares too.
  There is no WebGL nebula and no colour wash: the hero ground is flat void with a field of small
  squares and hairline page fragments around the story.
- Before and after are one object: the old page occupies the exact rectangle the demo window lands
  in, and every square returns to its own cell.
- At rest the old page lies under a flat void veil (the squares at a fraction of their strength)
  and carries the page's statement, the lede and the seed line, set large on it.
- Product UI as illustration; no stock art, no glass, no window chrome inside window chrome.
- The hero is a headline row over the stage; "Two ways in" is a fork: one old page, two routes
  out; each chapter opens with the way taken, echoed from the fork.

**Motion.** Register: `collapse` (bespoke; nearest catalogue register is arrival). One authored
moment: the hero stage pins for `--story-length` viewport heights and scroll progress scrubs the
story in both directions. Beats, in order: rest (headline, the veiled old page with the statement
on it); the statement fades; the veil lifts and the squares come up to full strength; the whole
page holds for a moment, unmoved; squares come loose from the edges inward; they collapse inward
on the spiral, turning `--story-swirl` radians and warming from grey to gold; the star forms from
them and holds; the squares go back out, each to its own cell, as the demo window, while the star
shrinks into the address bar's mark; the real demo takes over and starts running, and the lede and
seed line return beside the headline; rest. The statement is always gone before the first square
moves. Scroll is the only clock (one rAF loop, a 2D canvas, a light easing toward the scroll
position); the scroll itself is never slowed, snapped or taken over. After the story the page is
quiet: the two fork lines of "Two ways in" wipe in once (`--enter-duration`, `--ease-expo`),
nothing else enters. Fallbacks are designed states: the pinned stage compresses to stay fully
visible down to a 660px-tall viewport; below that, with reduced motion, without JavaScript or under
760px wide there is no pin and no travel, and the hero is the finished one (headline, lede, seed
line, demo) over one still frame of dust.

Voice: unchanged. Plain, confident, second person, short declaratives ("Read the site you already
have.", "Same site, new origin."). The old page of squares has no words of its own; the only words
on it are the page's lede and seed line.

## 2. Colors

All values come from the picture (`4-nebula.png`): its darkest third averages `#141317`, its
highlights `#f8f0db`, its vivid hues are gold `#f4cb6f`, teal `#58a6b2`, violet `#6e578a` and
copper `#8c5c48`. Text-on-ground pairs are checked for WCAG AA (lowest pair 4.75:1).

### Primary
- **Star gold** (`gold`, `#f4cb6f`, alias `accent`/`primary`): the one light source. Chapter bands,
  hero accent verbs and highlight, success statuses, the demo's run pill, the mark.

### Secondary
- **Ion teal** (`ion`, `#58a6b2`, alias `secondary`): the second lane in diagrams, the "after" page
  in drawings, running statuses.
- **Nebula violet** (`violet`), **ember** (`ember`) and **halo** (`halo`): decorative only. Violet
  is the third data lane and the far dust; ember is the handwritten quote ink and the mark's outer
  rays; halo is the pale gold directly around the star.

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

Inherited unchanged. One family, Inter (self-hosted `interVariable`, metric-matched Arial
fallback), weights 400/500/600, `cv11` + `ss01` features. Two supporting faces: the system mono
stack for genuine code (commands, hashes, URLs) and Caveat for the handwritten quote.

### Hierarchy
- **display** 72/76, 500, -2.4px: the hero h1 (`--heading-xxl`; 44/48 under 760px).
- **headline** 48/56, 500, -1.08px: section headings (`--heading-xl`; 34/40 under 760px).
- **title** 32/40, 500, -0.72px: step names (`--heading-lg`).
- **subtitle** 20/28, 500, -0.3px: plan names, step taglines (`--heading-md`).
- **hero-lede** 22/30 and **lede** 18/24 in `muted`; **body** 16/24; **body-sm** 14/20.
- **label** 12/14.52, -0.15px; caps labels track +0.02em.
- **code** mono 13/18, no ligatures. **hand** Caveat 46/48 (34 compact and on mobile).

The picture's geometric capitals belong to the release artwork, not to the site: headings stay
sentence case in Inter.

## 4. Layout

Container, gutters and breakpoints inherited; two compositions move.
- Hero: a pinned stage as tall as the viewport under the header. Headline row on top (h1 left;
  the lede and seed line take the right half once the demo has landed, and sit on the old page
  before that), the old page / demo rectangle below at the container width, on the column guides.
- Chapters: heading and lede left, the fork echo (old page A, arrow, B) on a dust-lane tile right;
  steps follow directly; the chapter's quote closes it.
- "Two ways in": heading, then a fork. The old page (A) once on the left, two hairlines, two
  stacked whole-row links (B drawing, name, route, shortcut, action). Under 900px the rows stack
  under A and the lines go.
- Container `--max-width` 1088px with a 16px gutter (`--spacing-gutter`); dashed guides at the
  column edges behind everything.
- Sections pad `--section-padding` (88px, 64px under 760px) and start with a full-bleed hairline.
- Grids are bordered cells (plans, media, stats, list rows) separated by 1px rules, never gaps
  with shadows.
- Breakpoints: 960px (demo and steps stack) and 760px (mobile).

## 5. Elevation & Depth

Flat. Depth comes from the two surface steps and hairlines, not shadows. The one shadow token,
`--shadow-window`, belongs to the product-window frame. The atmosphere sits behind content and
never on top of it; text over it gets a void scrim: the canvas is erased behind the headline row
with a feathered edge, and the statement on the old page sits over a flat void veil whose alpha is
chosen so that dust-coloured text passes AA against the brightest veiled square.

## 6. Shapes

Radius 8px (`--radius`) for buttons, nav items and controls; 12px (`--radius-panel`) for panels,
bubbles and composer; 16px (`--radius-window`) for windows; `--radius-pill` for chips and the
announcement. Status marks, platform nodes and quote marks are squares, as the
mark is. Dust is square: small squares and sharp-cornered fragments.

## 7. Components

Page-level patterns (block contracts in `design/components/`):
- **header**: sticky bar with the brand mark, in-page links, GitHub, one primary install CTA.
- **stage**: the pinned hero story. Headline row, the story canvas (old page of squares, veil,
  star), the statement set on it, and the browser demo of the six chapters that the story lands on.
- **doors**: the dust-lane band as a fork: the old page (A) once, two lines, two whole-row links,
  each with its B drawing.
- **chapter-intro**: full-bleed gold band carrying the chapter label, then heading + lede.
- **step**: step name + command as the heading, tagline, body, product mock, plain list, GitHub link.
- **quote**: notebook page, handwritten ember ink on ruled lines.
- **chapter-intro**: also carries the fork echo beside the heading.
- **showcase**, **flow**, **install**, **footer** (with the hover-lit wordmark), as in variant A.

Buttons: primary starlight on void, secondary steel; 32px tall, 14px/500, quiet. Exactly one
primary per region.

## 8. Do's and Don'ts

### Do:
- Change a value in `design/tokens/tokens.json`, then regenerate; never hand-edit
  `styles/tokens.css` or the front matter above.
- Use the role tokens in new CSS; add a token before adding a literal.
- Keep illustrations as product UI in hairlines on the surface steps.
- Build the old page, the star and the first sight of the demo window from one square on one
  module; keep squares integer-aligned at rest.
- Draw the dust as squares and hairline page fragments in the palette (gold, teal, violet, ember,
  dust greys) on flat void.
- Tie the story to scroll position, both directions, and end it on the working demo.
- Send every square back to its own cell, carrying the measured demo window.
- Let the statement go before the first square moves; bring the lede and seed line back at landing.
- Write statuses as a square and a word: the word muted, the square carrying the state.
- Keep the finished hero as the default state; the story is an enhancement switched on by script.
- Write sentence case, short declaratives, and say which files a step writes.

### Don't:
- Don't add glowing orbs, lens flares, glass, gradient washes or gradient blobs anywhere,
  including behind the story. The star is squares, the dust is squares and fragments.
- Don't let anything move behind body text, mocks or the chapters. The story stays in the hero.
- Don't autoplay the story, slow the scroll, snap it or pin for longer than the story needs.
- Don't add a second authored moment: no per-section entrances, parallax, count-ups or marquees.
- Don't give the old page words of its own, outlines or crossed boxes, and don't draw it as a
  real brand or a screenshot.
- Don't use round dots or pills for marks: squares.
- Don't let teal or violet read as a second accent: no teal links, buttons or headings.
- Don't use the release artwork's capitals, sparkle texture or diffraction spikes as UI.
- Don't use pills for statuses or tags: statuses are a square and a word, tags are words.
