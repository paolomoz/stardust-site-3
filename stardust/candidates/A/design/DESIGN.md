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
  writtenBy: stardust:direct
  writtenAt: 2026-12-15T12:40:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/design/
    - stardust/direction.md
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png (user anchor image)
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Design System: stardust.style

## 1. Overview

**Creative north star: a product run, shown, in deep space.** The page is one void-black surface
where every illustration is still product UI (a browser running stardust, a node graph, a sheet,
a terminal) drawn in hairlines on two raised steps. What changes is the light: the picture made
for the 1.0.0 release has one source, the newborn star in the shape of the mark, and everything
gold on the page is lit by it. Around it the nebula is made of what stardust works on: fragments
of old web pages, collapsing inward.

Key characteristics:
- Void by default, one change of ground: the "Two ways in" band sits on the warm umber of the
  picture's dust lanes instead of inverting to a light ground.
- One light source (star gold). Ion teal and nebula violet are data colours in diagrams and the
  colours of the hero atmosphere, never text decoration.
- The atmosphere is the site's own hero nebula canvas, kept and recoloured to the picture's
  gold, teal and violet, with its dust made literal: square pixels and hairline page fragments
  (nav bars, buttons, image placeholders) drifting in it. It lives behind the hero and nowhere
  else; the footer keeps its giant wordmark.
- Product UI as illustration; no stock art, no glass, no window chrome inside window chrome.
- Motion has one authored moment, the hero demo playing the six chapters over the drifting dust;
  elsewhere motion is quiet.

Voice: unchanged. Plain, confident, second person, short declaratives ("Read the site you already
have.", "Same site, new origin."). The site says what each skill does and what it writes, then stops.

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

Inherited unchanged.
- Container `--max-width` 1088px with a 16px gutter (`--spacing-gutter`); dashed guides at the
  column edges behind everything.
- Sections pad `--section-padding` (88px, 64px under 760px) and start with a full-bleed hairline.
- Grids are bordered cells (plans, media, stats, list rows) separated by 1px rules, never gaps
  with shadows.
- Breakpoints: 960px (demo and steps stack) and 760px (mobile).

## 5. Elevation & Depth

Flat. Depth comes from the two surface steps and hairlines, not shadows. The one shadow token,
`--shadow-window`, belongs to the product-window frame. The atmosphere sits behind content and
never on top of it; text over it gets a void scrim.

## 6. Shapes

Radius 8px (`--radius`) for buttons, nav items and controls; 12px (`--radius-panel`) for panels,
bubbles and composer; 16px (`--radius-window`) for windows; `--radius-pill` for chips and the
announcement. Status dots and quote marks are circles. Dust is square: the atmosphere uses
square pixels and sharp-cornered fragments, as the mark does.

## 7. Components

Page-level patterns (block contracts in `design/components/`):
- **header**: sticky bar with the brand mark, in-page links, GitHub, one primary install CTA.
- **stage**: centred hero over the nebula canvas, then the browser demo of the six chapters.
- **doors**: the dust-lane band, two whole-card links, one per route, each with an A-to-B drawing.
- **chapter-intro**: full-bleed gold band carrying the chapter label, then heading + lede.
- **step**: step name + command as the heading, tagline, body, product mock, plain list, GitHub link.
- **quote**: notebook page, handwritten ember ink on ruled lines.
- **showcase**, **flow**, **install**, **footer** (with the hover-lit wordmark).

Buttons: primary starlight on void, secondary steel; 32px tall, 14px/500, quiet. Exactly one
primary per region.

## 8. Do's and Don'ts

### Do:
- Change a value in `design/tokens/tokens.json`, then regenerate; never hand-edit
  `styles/tokens.css` or the front matter above.
- Use the role tokens in new CSS; add a token before adding a literal.
- Keep illustrations as product UI in hairlines on the surface steps.
- Colour the hero nebula from the palette (gold, teal, violet, ember) and draw its dust as squares and page fragments.
- Write sentence case, short declaratives, and say which files a step writes.

### Don't:
- Don't add glowing orbs, lens flares, glass or gradient blobs anywhere. The hero nebula canvas
  is the one atmospheric surface; the star is squares, the dust is fragments.
- Don't put the atmosphere behind body text, mocks or the chapters. Hero only.
- Don't let teal or violet read as a second accent: no teal links, buttons or headings.
- Don't use the release artwork's capitals, sparkle texture or diffraction spikes as UI.
- Don't use pills for statuses or tags: statuses are a dot and a word, tags are words.
