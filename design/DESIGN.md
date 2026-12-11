---
name: "stardust.style"
description: "Night-navy, single-accent product-UI system of stardust.style (Profound reskin v3), adopted as design tokens 2026-12-11."
colors:
  navy: "#081e3d"
  cream: "#f4f2ec"
  gold: "#f7ca6e"
  blue: "#4b8df8"
  coral: "#ed6f4c"
  gold-tint: "#fbe7be"
  mist: "#a9bbd6"
  slate: "#8a9ebe"
  haze: "#d6deec"
  deep: "#112644"
  harbor: "#1d314d"
  rule: "#243752"
  steel: "#32445d"
  steel-light: "#3e5068"
  cream-light: "#fffdf8"
  ink-muted: "#4f5e72"
  fog: "#d3d4d4"
  linen: "#e8e6de"
  paper: "#faf9f5"
  primary: "#f7ca6e"
  secondary: "#4b8df8"
  bg: "#081e3d"
  fg: "#f4f2ec"
  accent: "#f7ca6e"
  muted: "#a9bbd6"
  dim: "#8a9ebe"
  display-muted: "#d6deec"
  surface: "#112644"
  surface-raised: "#1d314d"
  border: "#243752"
  button-secondary: "#32445d"
  button-secondary-hover: "#3e5068"
  button-hover: "#fffdf8"
  band-ink: "#081e3d"
  band-ink-muted: "#4f5e72"
  band-line: "#d3d4d4"
  band-tint: "#e8e6de"
  band-paper: "#faf9f5"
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
    backgroundColor: "{colors.cream}"
    textColor: "{colors.navy}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
    height: "32px"
  button-secondary:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.cream}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
    height: "32px"
---

<!-- stardust:provenance writtenBy: stardust design-context adoption (code is the origin) · mode: bounded-single ·
     writtenAt: 2026-12-11 ·
     synthesizedFrom: styles/styles.css (the lifted v3 cascade, approved 2026-10-12), blocks/*/*.js,
     stardust/eds-conversion-log.md, stardust/reskin/donor-modules.md, stardust/reskin/mapping.md -->

# Design System: stardust.style

## 1. Overview

**Creative north star: a product run, shown, not described.** The page is a single night-navy
surface where every illustration is product UI (a browser running stardust, a node graph, a
sheet, a terminal) drawn in hairlines on two raised navy steps. One gold accent marks what
matters: the highlighted verbs in the hero, the chapter bands, the success states. The layout
borrows the quiet, ruled vocabulary of tryprofound.com (the reskin donor, M1–M22 in
`stardust/reskin/donor-modules.md`): a 1088px column framed by dashed guides, full-bleed
hairlines between sections, 32px buttons, sentence case.

Key characteristics:
- Dark by default, one inversion: the "Two ways in" band flips to cream ground and navy ink.
- One accent (gold), one secondary signal (blue), used as data colours, never as decoration.
- Product UI as illustration; no stock art, no glows, no glass, no window chrome (v2/v3 AI-tell passes).
- Motion has one authored moment: the hero demo plays the six chapters; elsewhere motion is quiet.

Voice: plain, confident, second person, short declaratives ("Read the site you already have.",
"Same site, new origin."). The site says what each skill does and what it writes, then stops.

## 2. Colors

### Primary
- **Stardust gold** (`gold`, `#f7ca6e`, alias `accent`/`primary`): the accent. Chapter bands, hero
  accent verbs and highlight, success statuses, the demo's run pill, the migrate drawing's new base.

### Secondary
- **Signal blue** (`blue`, `#4b8df8`): the second lane in diagrams, the "after" page in drawings,
  running statuses, the first hash in the Direct mock.
- **Ember coral** (`coral`) and **gold tint** (`gold-tint`): decorative only — the mark's core, a
  wordmark hover colour, the handwritten quote ink.

### Neutral
- Ground: **night navy** (`navy`, alias `bg`). Text: **paper cream** (`cream`, alias `fg`), **mist**
  (`muted`), **slate** (`dim`), **haze** (`display-muted`, step subtitles).
- Surfaces: **deep** (`surface`) for windows, the quote paper and hover grounds; **harbor**
  (`surface-raised`) for chips, nodes, inputs. Hairlines: **rule** (`border`).
- Buttons: cream primary (`button-hover` = `cream-light`), **steel** secondary (`button-secondary`,
  hover `steel-light`).
- Cream band: `band-ink` (navy), `band-ink-muted`, `band-line`, `band-tint`, `band-paper`.

### Named Rules
- **One accent.** Gold is the only warm colour on navy; never introduce a second accent hue.
- **Roles, not values.** CSS uses the role names (`--color-fg`, `--color-surface`, …); the
  brand-native names (`--color-navy`, `--color-cream`) appear only where the palette is inverted
  (primary buttons, the cream band, drawings).
- **Translucency is derived.** The remaining `rgba()` washes (12% gold run pill, 8% blue gradients,
  cream at 8–55% in drawings) are fixed alphas of palette colours, not new colours.

## 3. Typography

One family, Inter (self-hosted `interVariable`, metric-matched Arial fallback), weights 400/500/600,
`cv11` + `ss01` features. Two supporting faces: the system mono stack for genuine code (commands,
hashes, URLs) and Caveat for the handwritten quote.

### Hierarchy
- **display** 72/76, 500, −2.4px — the hero h1 (`--heading-xxl`; 44/48 under 760px).
- **headline** 48/56, 500, −1.08px — section headings `.h2` (`--heading-xl`; 34/40 under 760px).
- **title** 32/40, 500, −0.72px — step names (`--heading-lg`).
- **subtitle** 20/28, 500, −0.3px — plan names, step taglines (`--heading-md`).
- **hero-lede** 22/30 and **lede** 18/24 in `muted`; **body** 16/24; **body-sm** 14/20.
- **label** 12/14.52, −0.15px; caps labels track +0.02em.
- **code** mono 13/18, no ligatures. **hand** Caveat 46/48 (34 compact and on mobile).

Each role sets its own px line-height; `--line-height-heading`/`--line-height-body` exist for the
token contract and new work.

## 4. Layout

- Container `--max-width` 1088px with a 16px gutter (`--spacing-gutter`); `main::before` draws
  dashed guides at the column edges behind everything.
- Sections (`.sec`) pad `--section-padding` (88px, 64px under 760px) and start with a full-bleed
  hairline.
- Grids are bordered cells (plans, media, stats, list rows) separated by 1px rules, never gaps
  with shadows.
- Breakpoints: 960px (demo and steps stack) and 760px (mobile). The CSS is desktop-first, lifted
  from the prototype.

## 5. Elevation & Depth

Flat. Depth comes from the two surface steps and hairlines, not shadows. The one shadow token,
`--shadow-window`, belongs to the product-window frame; the v2 pass removed glows, glass and
window-in-window framing from the demo.

## 6. Shapes

Radius 8px (`--radius`) for buttons, nav items and controls; 12px (`--radius-panel`) for panels,
bubbles and composer; 16px (`--radius-window`) for windows; `--radius-pill` for chips and the
announcement. Status dots and quote marks are circles.

## 7. Components

Page-level patterns (block contracts in `design/components/`):
- **header** — sticky 56px bar: brand (colour mark), in-page links, GitHub, one primary install CTA.
- **stage** — centred hero over the star nebula, then the browser demo of the six chapters.
- **doors** — the cream band: two whole-card links, one per route, each with an A→B drawing.
- **chapter-intro** — full-bleed gold band carrying the chapter label, then heading + lede.
- **step** — step name + command as the heading, tagline, body, product mock, plain list, GitHub link.
- **quote** — notebook page: handwritten gold-tint ink on ruled lines.
- **showcase**, **flow**, **install**, **footer** (with the hover-lit wordmark).

Buttons: primary cream on navy, secondary steel; 32px tall, 14px/500, quiet. Exactly one primary
per region.

## 8. Do's and Don'ts

### Do:
- Change a value in `design/tokens/tokens.json`, then `npm run tokens`; never hand-edit
  `styles/tokens.css` or the front matter above.
- Use the role tokens in new CSS; add a token before adding a literal.
- Keep illustrations as product UI in hairlines on the surface steps.
- Write sentence case, short declaratives, and say which files a step writes.

### Don't:
- Don't add glows, glass, gradients behind text, or decorative brackets (removed in v2/v3).
- Don't add a second accent hue or tint text gold outside the accent roles.
- Don't declare a token's custom property in `styles/styles.css` (`npm run lint:tokens` fails).
- Don't use pills for statuses or tags: statuses are a dot and a word, tags are words.
