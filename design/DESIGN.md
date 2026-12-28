---
name: "stardust.style"
description: "The system of stardust.style: night and day. Navy where Stardust Live works, white where the page explains, one gold light, one shader of splitting tiles. Approved 2026-12-28."
colors:
  navy: "#121b2e"
  gold: "#e7a52d"
  electric: "#1e489d"
  electric-hi: "#2a57b3"
  morning: "#5a729a"
  white: "#f5f5f5"
  quiet: "#9cabbd"
  beige: "#dbd5cc"
  sage: "#7d9a7c"
  sage-ink: "#4c6a4b"
  brick: "#d07168"
  box: "#222e46"
  area: "#1d2a43"
  board: "#e8ebf1"
  dots: "#c3ccda"
  slate: "#4a5a75"
  line: "#dde2eb"
  tint: "#edf1f9"
typography:
  display:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "90px"
    fontWeight: 250
    lineHeight: "97px"
    letterSpacing: "-1.8px"
  chapter:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "132px"
    fontWeight: 250
    lineHeight: "129px"
    letterSpacing: "-4.62px"
  statement:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "88px"
    fontWeight: 300
    lineHeight: "95px"
    letterSpacing: "-1.94px"
  headline:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 300
    lineHeight: "38.8px"
    letterSpacing: "-0.37px"
  title:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "27px"
    fontWeight: 300
    lineHeight: "30.8px"
    letterSpacing: "-0.27px"
  lede:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: "31px"
  body:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  label:
    fontFamily: "\"Stardust Sans\", \"Stardust Sans Fallback\", system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
    lineHeight: "23px"
  code:
    fontFamily: "\"Stardust Mono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: "21.6px"
rounded:
  primary: "6px"
  card: "7px"
  panel: "14px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
  "2xl": "112px"
  gutter: "16px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.electric}"
    textColor: "{colors.white}"
    rounded: "{rounded.primary}"
    padding: "0 20px"
    height: "46px"
  button-hero:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.primary}"
    padding: "0 20px"
    height: "46px"
  panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
---

<!-- stardust:provenance
  writtenBy: stardust:deploy (port of the approved prototype, 2026-12-28)
  writtenAt: 2026-12-28T20:00:00Z
  readArtifacts:
    - the approved prototype ("The mix"), kept outside the repository
    - styles/, blocks/, scripts/ (the shipped code this file describes)
  synthesizedInputs: []
-->

# Design System: stardust.style

## 1. Overview

**Creative north star: Stardust works on this page while you read it.** The page opens at night. Its headline is
selected, as a designer would select it, and it can be changed. Then the night turns into a white day for the chapters,
and goes back into the night for the install.

Key characteristics:
- **Night and day.** Navy is where the tool works: the hero, the routes, the install, every panel of the Live interface.
  White is where the page explains. The change between them is drawn, twice, by the signature.
- **One signature.** A shader of square tiles that split into smaller ones where the light is (`scripts/signature.js`).
  It draws the hero, the dawn, the dusk and, much quieter, the ground of the cards. There is no second effect.
- **The product is the illustration.** Mocks are the real interface acting on a demo shop; they do what they show.
- **Two voices.** A heading says what it is in ink and what it means in slate, in one sentence.
- **Three named chapters**, Live, Redesign and Migrate, each opened by its name set very large.
- **Honest demos.** What is written beforehand, sampled or made as a picture is said on the spot.

**Motion.** Things move because someone acts or because the feature itself moves. The signature drifts slowly and answers
the pointer. Cards act out their feature while they are on screen. A card opens into its dialog from where it stands. A
wave of weight leaves the full stop of the statement every seven seconds. No entrances on scroll, no parallax, no
counters. Everything stops under `prefers-reduced-motion`.

Voice: plain, short, second person. Say what happens, name the file, say what is not done ("Nothing is saved until you
say so.").

## 2. Colors

### Primary
- **Navy** (`navy`): the night, and the ink of the day. `area` and `box` are its raised steps, `morning` its hairline.
- **Gold** (`gold`): the light. It marks one thing at a time: the selected part, the tab that is on, the full stop, the
  cut between before and after, the button to press at night.
- **Electric** (`electric`, `electric-hi` under the pointer): what can be pressed by day, links, focus, the "said" bubble.

### Neutral
- By day: white ground, `line` hairlines, `tint` quiet fills, `slate` for the second voice, `board` and `dots` for the
  board and the seeds section.
- At night: `white` text, `quiet` for the second voice.

### Shader and mocks only
`beige`, `brick`, `sage` are the warm and cool ends of the light. `sage-ink` is a good result as text on white.

### Named Rules
- **One light at a time.** Two gold things in one view are the exception, and never both text.
- **AA everywhere.** slate on white 7.0:1, quiet on navy 7.3:1, navy on gold 8.0:1, white on electric 7.8:1.
- The demo shop has its own colours (`styles/shop.css`). They never leave it.

## 3. Typography

One family, **Stardust Sans**: Mona Sans (GitHub, SIL OFL 1.1), cut to this site's characters and renamed as its licence
asks. **Stardust Mono** (Mona Sans Mono) sets commands, file names and terminals. Weights do the work: the larger the
type, the lighter it is. The fallback is Arial, sized per weight from this page's own text.

- **display** (hero): 250, clamp(42px, 6.6vw, 90px), 1.08, -0.02em.
- **chapter** (Live, Redesign, Migrate): 250, clamp(60px, 9.4vw, 132px), 0.98, -0.035em.
- **statement**: 300, clamp(34px, 6vw, 88px), 1.08, -0.022em.
- **headline**: 300, clamp(25px, 2.5vw, 34px), 1.14, -0.011em, at most 24em wide, in two voices.
- **title** (cards): 300, clamp(22px, 2vw, 27px). **lede**: 400, clamp(18px, 1.6vw, 22px).
- **body** 400 16/24, **label** 500 15.5, **code** mono 13.5.
- The alternate g and l (`ss05`) are on in text and off in headings.

## 4. Layout

- Container `--max-width` 1264px with 16px gutters. Sections have `--spacing-section` above and below: 112px, 72px on
  phones.
- Section styles, set in the section's metadata: `night` (navy ground), `dawn` (night turns to day, then a chapter head),
  `chapter` (a chapter head), `split` (chapter head and quote left, steps right), `tinted` (the board), `dusk` (day turns
  to night). A chapter head is an h2 with one word and a paragraph in two voices.
- Bento: three columns; the first card takes two, the last the row. Two columns up to 1100px, one on phones.
- Breakpoints: 640px, 860px (menu, stacked heads), 1100px (two-column cards, `split` stacks).

## 5. Elevation & Depth

The page is flat: hairlines and grounds. Only the Live interface floats, with one shadow (`--shadow-panel`), because it
lies over somebody's page. A dialog dims the page behind it.

## 6. Shapes

6px on controls (`--radius`), 7 to 8px on cards and pictures, 14px on Live panels. The selection frame has one square
corner, where its name tag sits. Tiles are always square.

## 7. Components

Block contracts are in `design/components/`. Shared pieces: `.button` (primary, secondary), `.seg` (a row of choices),
`.square` (an icon button) in `styles/styles.css`; the Live interface in `styles/live.css`; the dialog in
`styles/dialog.css`; the demo shop in `styles/shop.css`. The last three load only where they are used.

A paragraph with only a link in `<strong>` is a primary button, in `<em>` a secondary one. Primary is electric by day and
in the header, gold at night.

## 8. Do's and Don'ts

### Do:
- Change a value in `design/tokens/tokens.json`, then `npm run tokens`.
- Let a mock do what it says, and say when an answer is written beforehand.
- Keep the field behind a card fainter than its content.
- Make a dialog fit one screen.
- Reserve the space of whatever arrives late.

### Don't:
- Don't add a second background effect, or a gradient on type.
- Don't let content float or drift inside a card.
- Don't put a small label over a heading, or number the sections.
- Don't show numbers that nobody measured. Samples say that they are samples.
- Don't use the demo shop's serif anywhere else.
- Don't follow the visitor with a bar.
