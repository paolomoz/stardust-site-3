---
name: "stardust.style"
description: "The system of stardust.style: a light page (starlight ground, void ink, one star-gold accent, two route lines) that the hero story reveals from the dark opening of the previous design. Light design approved 2026-12-16; palette from the 1.0.0 nebula picture."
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
  starlight-bright: "#fffaf0"
  primary: "#f4cb6f"
  secondary: "#58a6b2"
  bg: "#f6eedc"
  band: "#dfd6c4"
  fg: "#0b0a10"
  accent: "#f4cb6f"
  on-dark: "#f6eedc"
  on-dark-muted: "#b9ad9d"
  dots: "rgba(11, 10, 16, 0.35)"
  window-bg: "#0b0a10"
  window-fg: "#f6eedc"
  window-muted: "#dfd6c4"
  window-dim: "#b9ad9d"
  window-surface: "#14121a"
  window-raised: "#1f1c27"
  window-border: "rgba(145, 135, 122, 0.5)"
  night-bg: "#0b0a10"
  night-fg: "#f6eedc"
  night-muted: "#b9ad9d"
  night-dim: "#91877a"
  night-surface: "#14121a"
  night-border: "#2d2936"
typography:
  display:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "140px"
    fontWeight: 600
    lineHeight: "140px"
    letterSpacing: "-5.6px"
  headline:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "41.89px"
    fontWeight: 600
    lineHeight: "50.27px"
    letterSpacing: "-0.84px"
  title:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.24px"
  lede:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "20.65px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "14px"
    fontWeight: 300
    lineHeight: "28px"
  label:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "18px"
  code:
    fontFamily: "ui-monospace, \"SF Mono\", SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  night-display:
    fontFamily: "interVariable, \"interVariable Display Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "72px"
    fontWeight: 500
    lineHeight: "76px"
    letterSpacing: "-2.4px"
  night-lede:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: "30px"
    letterSpacing: "-0.2px"
rounded:
  primary: "8px"
  sm: "4px"
  card: "14px"
  window: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  "2xl": "96px"
  gutter: "52px"
components:
  button-primary:
    backgroundColor: "{colors.void}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.primary}"
    padding: "0 20px"
    height: "42px"
  button-outline:
    backgroundColor: "{colors.starlight}"
    textColor: "{colors.void}"
    rounded: "{rounded.primary}"
    padding: "0 20px"
    height: "42px"
  button-on-dark:
    backgroundColor: "{colors.void}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.primary}"
    padding: "0 28.8px"
    height: "72px"
---

<!-- stardust:provenance
  writtenBy: stardust:deploy (port of the approved prototype, 2026-12-16)
  writtenAt: 2026-12-16T18:00:00Z
  readArtifacts:
    - stardust/prototypes/index-next-proposed.html, stardust/prototypes/index-next-shape.md
    - ../stardust-site-awwwards/x-structure-a/NOTES.md, ../stardust-site-awwwards/x-structure/NOTES.md
    - design/DESIGN.md (variant C, the system this file replaces)
    - styles/styles.css, blocks/ (the shipped code this file describes)
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Design System: stardust.style

## 1. Overview

**Creative north star: old site, stardust, new site.** The page opens as the previous site did
(dark header, headline, an old web page drawn as a mosaic of squares with the statement on it,
dust), the old page falls into the star, and the star lights the whole page. When the story lands
the visitor is at the top of a light design, and everything below is that design.

Key characteristics:
- The document is the light page. The dark opening is one fixed layer laid over the pinned hero
  and cut away cell by cell as the light spreads; where the story does not play there is no dark
  layer at all.
- Light page: starlight ground, a pale band for the header and the hero, void ink. Dark surfaces
  are objects on the page, not grounds: the route cards, the quotes, the install cards and the
  product windows.
- One light source (star gold): the highlight under the hero's close, success marks, the mark and
  the star. Ion teal and nebula violet are data colours in diagrams and the colours of the dust.
- The page has a spine. Two 1.5px ink lines run outside the container: the Redesign line on the
  left, the Migrate line on the right. "Two ways in." is where they fork; each chapter's steps
  hang on its line; a square marks every place content leaves a line (13px for a chapter start,
  the fork and an end; 9px for a step).
- One material: the square. The old page, the star, the light front, the window tiles of the
  story and the assembly of each step mock are all squares on a module.
- Product UI as illustration: each step sits beside its live mock, and the hero is the live demo.
  No stock art, no glass.
- Giant headings in sentence case ("Redesign the Web.", "Two ways in."), their lede offset to the
  right column.

**Motion.** Register: `collapse`, then a hand-over. One authored moment: the hero pins for
`--story-length` viewport heights and scroll progress scrubs the story in both directions.
Beats: rest (the dark first screen); the statement fades; the veil lifts; the whole old page holds;
squares come loose from the edges; they collapse inward on a spiral, turning `--story-swirl`
radians and warming from grey to gold; the star forms; the dark headline grows into the exact box
of the light headline; the star ignites; a page-shaped front of light runs out from it in 28px
cells (a gold square grows in each dark cell, the cell turns flat halo, flat bright, then it is
the light page), taking the dark header last; small squares leave the star and land as tiles on
the demo window while the star shrinks into the address bar's mark; the real demo takes over and
starts running; rest. Scroll is the only clock (one rAF loop, two 2D canvases, one `clip-path` on
the dark layer); the scroll is never slowed, snapped or taken over, and a jump (anchor, End, a
dragged scrollbar, a reload further down) is taken at once. After the story the page has one
quiet entrance, repeated: each step mock assembles once from squares streaming in from its route
line. Fallbacks are the light page, static: under 760px wide, under 660px tall or a dark stage
that does not fit, reduced motion, no JavaScript, a script error.

Voice: unchanged. Plain, confident, second person, short declaratives ("Read the site you already
have.", "Same site, new origin."). The old page of squares has no words of its own.

## 2. Colors

All values come from the 1.0.0 release picture. The palette did not change with the light design;
the roles did. Text pairs are checked for WCAG AA: void on starlight 17.1:1, void on pale 13.7:1,
starlight on the void cards 17.1:1, dust on them 8.9:1; inside product windows every readable text
is at 8.4:1 or more (x-structure-a/NOTES.md).

### Primary
- **Star gold** (`gold`, alias `accent`/`primary`): the one light source. On the light page it is
  the highlight under the hero's close and the mark on its void chip; in the windows it is success
  and the active tab; in the story it is the star and the front of the light.

### Secondary
- **Ion teal** (`ion`, alias `secondary`): the "after" page in drawings, running statuses, dust.
- **Nebula violet**, **ember** and **halo**: decorative. Violet and ember are dust; halo is the
  mark's core and the first flat step of a cell the light reaches.

### Neutral
- Light page: **starlight** (`bg`) ground, **pale** (`band`) for the header bar and hero band,
  **void** (`fg`) for text, route lines, squares and the dark cards. Dotted rules are void at 35%
  (`dots`). On the dark cards text is starlight (`on-dark`) and dust (`on-dark-muted`).
- Product windows (`window-*`): ground **umbra**, raised **penumbra**, deepest **void**; text
  starlight, pale (secondary), dust (tertiary); hairlines, skeleton bars and rings are ash at 50%
  (`window-border`).
- The dark opening (`night-*`): the previous design's roles, kept for that layer only: void ground,
  starlight text, dust and ash for secondary and tertiary text, umbra hover, rule hairlines.
- **Rule**, **steel**, **starlight-bright**: tints of the square assemblies and the story.

### Named Rules
- **One light source.** Gold is the only colour that reads as light. Teal and violet never tint
  text, borders of controls, or buttons.
- **Dark is an object.** On the light page a dark surface is a card or a window with its own
  edge; no section changes the ground to dark. The only dark ground is the opening.
- **Roles, not values.** CSS uses the role names (`--color-fg`, `--color-window-muted`,
  `--color-night-border`, ...); the palette names appear only where a canvas draws.
- **Translucency is derived.** Dotted rules and window hairlines are fixed alphas of palette
  colours, not new colours.

## 3. Typography

One family, Inter (self-hosted `interVariable`, weights 300 to 600), for everything on the page.
The system mono stack sets genuine code inside the product windows (commands, URLs, hashes).
There is no handwritten face any more: Caveat left with the notebook quote.

The fallback shown until Inter arrives is Arial, metric-matched from the rendered width of the
page's own text: 106% for weights up to 500, Arial Bold at 95.5% from 600; the dark opening's 72px
headline keeps its own display fallback (90.06%).

### Hierarchy
- **display**: `--heading-xxl`, clamp(44px, 10.2vw, 140px), 600, line-height 1, -0.04em. The hero
  h1 and "Two ways in.". Sentence case.
- **headline**: `--heading-xl`, clamp(26px, 20.1px + 1.513vw, 41.89px), 600, 1.2, -0.02em. Chapter,
  showcase and install headings; route names and quotes on the dark cards (line-height 1.1).
- **title**: `--heading-lg` 24/28, 600, -0.01em. Step titles.
- **lede**: `--body-lg`, clamp(17px, 15.64px + 0.348vw, 20.65px) over 28px, 400. The line under a
  giant heading; showcase captions at 600.
- **body**: 14/28, 300 (`--body`). Chapter ledes are 16/28.
- **label**: 15/18. Step name (600) and command (300), fact rows (300).
- **code**: mono 13/18, no ligatures, in windows only.
- **night-display** 72/76, 500, -2.4px and **night-lede** 22/30: the dark opening.

## 4. Layout

- Container `--max-width` 1180px, centred; the page margin is `--spacing-gutter` (52px, 16px under
  768px). The pale hero band is full-bleed; the demo overhangs the container by 42px a side.
- The route lines run at `--rail`, half the gutter, outside the container (26px; 8px on phones).
- A step is two adjacent columns: copy `--col-copy` 500px, a 60px gutter, mock `--col-mock`
  620px. The Migrate chapter is mirrored (mock left, copy by its line on the right). The lede
  under a giant heading and the chapter lede start at the mock column.
- "Two ways in.": one column per route (a dark card, then a dotted row with shortcut and action);
  they stack under 1000px.
- Showcase: "before" 5/12, "after" 7/12, bottom-aligned; caption and link under "after".
- Sections end with `--section-gap` (200px, 78px under 768px). The header is a sticky bar in the
  container (`--nav-height` 54px, `--nav-gap` 8px above it); the hero band reaches up under it
  (`--nav-underlap`); anchor sections clear it by `--anchor-offset`.
- Breakpoints: 1100px (headings lose the right-column offset), 1000px (routes stack), 960px
  (steps and the demo stack: copy, mock, facts), 768px (mobile: menu button, 16px gutter). The
  story plays from 760px wide and 660px tall.

## 5. Elevation & Depth

Flat. No drop shadows. A product window has a 1px ring (`--shadow-window`); depth inside it comes
from the two surface steps. In the story, depth is order: the dark layer lies over the page, the
canvas of the light front over both, and the light removes the dark layer instead of fading it.

## 6. Shapes

Radius 8px (`--radius`) for buttons, the header bar and the route cards; 14px (`--radius-card`)
for screenshots and install cards; 16px (`--radius-window`) for product windows; 4px
(`--radius-sm`) for the seed tag and the mark's chip. Marks on the route lines, status marks and
every particle are squares, as the mark is.

## 7. Components

Page-level patterns (block contracts in `design/components/`):
- **header**: sticky pale bar with the mark on a void chip, in-page links, GitHub and one install
  button; under 768px a menu button and a full-screen panel with the same four links.
- **stage**: the hero. Seed tag, giant headline, lede in the right column, the live demo of the
  six chapters. Where the story plays, the dark opening lies over it.
- **doors**: "Two ways in." and the fork of the two route lines; a dark card and a dotted row per
  route.
- **chapter-intro**: label, heading on its route line, lede beside it; lays out its chapter.
- **step**: name and command, title, body, beside the live mock; facts and a GitHub link under
  the copy; the mock assembles from squares on entry.
- **quote**: a pull quote on a dark card that closes a chapter.
- **showcase**: two screenshots joined by the end of the Redesign line.
- **flow**: three platform rows on the Migrate line, which ends at the last one.
- **install**: two dark cards (copy-install action, terminal session) and a quote.
- **footer**: mark, two link columns, a dotted rule, the closing lines.

Buttons: `button-primary` void on the light page (42px, the header's install link);
`button-outline` a void hairline (the route actions); `button-on-dark` a starlight hairline, 72px
(copy install). Exactly one filled button per screen.

## 8. Do's and Don'ts

### Do:
- Change a value in `design/tokens/tokens.json`, then `npm run tokens`; never hand-edit
  `styles/tokens.css` or the generated keys of the front matter above.
- Use the role tokens in new CSS; add a token before adding a colour literal.
- Hang new content on a route line: a rule from the line across the copy column and a square
  where it leaves.
- Keep a step as copy beside its live mock, in sequence; mirror it in the Migrate chapter.
- Set giant headings in sentence case, as written, and let the lede start at the mock column.
- Keep dark surfaces as cards and windows with their own edge.
- Tie the story to scroll position, both directions, and end it on the working demo; take jumps
  at once.
- Keep the light page as the default state; the story is an enhancement switched on by script.
- Build every particle and transition from squares on a module.
- Write statuses as a square and a word.

### Don't:
- Don't change the ground of a section to dark, and don't add a second accent colour.
- Don't add glows, glass, gradients or drop shadows, on the page or in the story.
- Don't fade the dark opening out: the light cuts it away in cells.
- Don't show the dark layer where the story does not play, and don't flash it on a page that opens
  further down.
- Don't make a mock sticky or floating; it sits in the flow beside its copy.
- Don't add entrances beyond the step assembly: no parallax, count-ups or marquees.
- Don't set headings in capitals, and don't use a handwritten or serif face.
- Don't draw the old page as a real brand or a screenshot, or give it words of its own.
- Don't use round dots or pills for marks: squares.
