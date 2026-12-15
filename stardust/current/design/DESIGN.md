---
name: "stardust.style"
colors:
  background: "#081e3d"
  surface: "#112644"
  text-primary: "#f4f2ec"
  text-secondary: "#a9bbd6"
  border: "#243752"
  secondary: "#32445d"
  text-tertiary: "#d6deec"
  accent: "#f7ca6e"
typography:
  h1:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "72px"
    fontWeight: 500
    lineHeight: "76px"
    letterSpacing: "-2.4px"
  h2:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: "56px"
    letterSpacing: "-1.08px"
  h3:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "40px"
    letterSpacing: "-0.72px"
  h4:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
    letterSpacing: "-0.3px"
  body:
    fontFamily: "interVariable, \"interVariable Fallback\", \"SF Pro Display\", -apple-system, \"system-ui\", \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  primary: "8px"
  secondary: "6px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "48": "48px"
  "88": "88px"
  section: "88px"
  gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.primary}"
    padding: "6px 12px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "16px"
---

<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-15T12:05:37Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/index.json
    - stardust/current/pages/index.html
    - stardust/current/assets/screenshots/index.png
    - https://stardust.style/styles/styles.css
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# stardust.style

Current state of https://stardust.style as captured on 2026-12-15 (one page, 1440 px). This file
describes the live site. It sets no direction.

## Overview

**Creative North Star: "brief + seed = star"** (the site's own footer line, not a coined one).

A single long page on a deep navy night ground, with cream text and one gold accent. The hero
sets a 72px headline over a quiet WebGL star nebula and puts a working demo directly below it: a
browser-window panel that plays a Stardust run step by step. From there the page reads like a
manual. Two chapters (Redesign, Migrate as is) each open with a full-bleed gold band carrying a
bracketed label, then walk through three skills, one per row, each with its slash command in
mono, a short paragraph, a window mock of what the skill produces and a four-line list.

The page shows the product working and keeps claims short. Every illustration is a small piece
of product interface: a brand-surface capture, a seed table, a pixel-diff gate, a rollout ledger,
a terminal chat. The only photography is a before and after pair of a demo site. Three quotes are
set as handwritten notebook lines, the one place the page leaves its sans-serif. Density is
moderate: 88px between sections, a 1088px column, hairline borders instead of filled cards.

The live stylesheet records what the site removed in an earlier cleanup: glass on the header,
glows and chromatic halos, and pills around every label (statuses are now a word, code is plain
mono). Those removals are the only confirmed visual rejections.

Voice, as captured: short declarative sentences that end on a full stop, headings included
("Take a live site. Bring it back redesigned.", "Install it. Docs included."). Commands are shown
verbatim. Counts are concrete ("Five pages by default", "six viewports"). The copy denies before
it promises ("It invents nothing at this stage.", "It never edits.").

**Key Characteristics:**
- Navy ground, cream text, gold as the single accent
- One sans family at weight 500 for every heading; system mono for commands
- WebGL nebula behind the hero headline; an autoplaying step demo under it
- Window-mock panels as the recurring illustration
- Full-bleed gold chapter bands with bracketed labels
- Handwritten quotes on a notebook panel
- A pixel-star mark and a giant cropped wordmark in the footer

## Colors

A two-tone night palette: four close navy steps for ground, panel, line and button, three cream
to blue-grey steps for text, and one gold.

### Primary
- **Star Gold** (`accent`): the highlight behind "Or all three." in the hero, the two full-bleed
  chapter bands, the two footer lines, the logo mark. The captured site has no token named
  primary; gold is its one saturated colour and it is never used as a button fill.

### Neutral
- **Night Navy** (`background`): the page ground and the solid sticky header. Also the text
  colour on the one light section and on the cream button.
- **Panel Navy** (`surface`): the fill of every window panel and of the quote figures, one step
  lighter than the ground.
- **Line Navy** (`border`): every hairline border and ring, and the letters of the footer
  wordmark.
- **Button Navy** (`secondary`): the fill of the secondary buttons ("Read extract on GitHub"),
  with a ring of the same colour; it lightens to rgb(62, 80, 104) on hover.
- **Cream** (`text-primary`): headings and primary text on navy; the ground of the one light
  section ("Two ways in."); the fill of the primary button.
- **Mist Blue** (`text-secondary`): ledes, navigation links, list text, captions.
- **Pale Blue** (`text-tertiary`): the h4 title line under each skill name.

Captured below the eight-colour cap and not tokenised: a signal blue (#4b8df8) in the demo
swatches and wireframes, the quote ink (#fbe7be), a coral centre square in the logo (#ed6f4c),
and the greys of the light section (#4f5e72 text, #d3d4d4 lines, #e8e6de tint).

## Typography

**Display Font:** interVariable (Inter, self-hosted variable file; fallback "interVariable
Fallback", SF Pro Display, system sans)
**Body Font:** the same family
**Label/Mono Font:** ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace
**Accent Font:** Caveat (weight 500, self-hosted), quotes only

**Character:** One sans at one heading weight, tightened as it grows, with system mono wherever
the text is something you would type. The handwritten face appears three times and nowhere else.

### Hierarchy
- **Display** (h1: weight 500, 72px, line-height 76px, letter-spacing -2.4px): the hero headline,
  once.
- **Headline** (h2: 500, 48px, 56px, -1.08px): the five section headlines, each broken over two
  lines.
- **Title** (h3: 500, 32px, 40px, -0.72px): the six skill names. The two cards of "Two ways in."
  set their h3 at 20px/28px.
- **Subtitle** (h4: 500, 20px, 28px, -0.3px, Pale Blue): the one-line promise under each skill
  name.
- **Body** (400, 16px, 24px): paragraphs and lists. Ledes run larger: 22px/30px in the hero,
  18px/24px under section headlines.
- **Label** (500, 14px): buttons. Commands and hashes are mono at 13px to 14px, never uppercase.
- **Quote** (Caveat 500, 46px on 48px lines; 20px/28px in the compact quote).

The heading sizes do not form one modular scale: 72 to 48 to 32 are exact 1.5 steps, 32 to 20 is
1.6. No heading is uppercase.

## Layout

A single centred column (`--container` 1088px, 16px side padding) on a full-width ground.
Sections are stacked with 88px vertical padding at 1440 (64px from 960px down, per the
stylesheet). The hero is centred: headline, lede and seed line, then the demo window across the
full column. Below it the page alternates between a text column with a window mock beside it
(the six skill rows) and full-column blocks (the two-card chooser, the before and after pair,
the three-step flow, the install block with a quote beside a chat window). Paired items share
one border instead of sitting in separate cards with a gap; the one explicit grid gap captured
is 24px. Two full-bleed gold bands break the column at the chapter starts. The stylesheet has
two breakpoints, 960px and 760px; only 1440 was measured.

Spacing is on small even steps. Multiples of 4 are the majority (61% of declared values) and the
seeded scale lists them; 6px and 10px are also frequent.

## Elevation & Depth

Depth is tonal first: panels are one navy step lighter than the ground and outlined with a 1px
ring drawn as a box-shadow. Only the window panels lift off the page, with one large soft shadow.
The header is flat and solid.

### Shadow Vocabulary
- **Window** (`box-shadow: rgb(36, 55, 82) 0px 0px 0px 1px, rgba(3, 12, 26, 0.6) 0px 24px 80px 0px`):
  the hero demo, the six step mocks and the install chat window.
- **Button ring** (`box-shadow: rgb(50, 68, 93) 0px 0px 0px 1px`): secondary buttons.
- **Light outline** (`box-shadow: rgb(211, 212, 212) 0px 0px 0px 1px inset`): the diagram tiles
  on the light section.

## Shapes

Gently rounded rectangles, no pills. Small controls (navigation links, buttons, diagram tiles)
use 8px, the most frequent radius (28 elements). Window panels use 16px, the largest by area. In
between: 12px on the showcase images and inner panels, 6px on the quote figures and small marks,
10px on the demo's step buttons, 2px to 3px on wireframe bars. The stylesheet declares three
radius tokens (8px, 12px, 16px); 6px and 10px are measured but undeclared. Borders are 1px
hairlines in Line Navy. The logo is built from small squares, the one hard-cornered form.

## Components

### Buttons
- **Shape:** gently rounded (8px), compact (6px 12px padding), 14px weight 500 label.
- **Primary:** Cream fill with Night Navy text, no ring. Used twice: "Install Stardust" in the
  header and "Copy install" in the install block. No hover change was measured.
- **Secondary:** Button Navy fill with Cream text and a same-colour ring, often with a small
  GitHub icon before the label. Used eight times. Hover lightens the fill.
- **Pairing:** where two appear together (install block) the primary comes first.

### Cards / Containers
- **Window panel:** 16px corners, Panel Navy fill, the Window shadow, a thin top bar with a mono
  address or file name on the left and a short status on the right. It is the page's signature
  container and always shows product output, never copy.
- **Paired cards** (the two-way chooser, the before and after figures): two cells in one outlined
  box with a shared middle border; the chooser cells are whole links and tint on hover.
- **Quote figure:** 6px corners, Panel Navy fill, 1px ring, handwritten text with a thin
  underline per line, attribution below with a small round mark.

### Navigation
- **Site header:** sticky, 57px tall, solid Night Navy with a bottom hairline. Mark and wordmark
  on the left, two anchor links in Mist Blue (Redesign, Migrate), a GitHub link with icon, and
  the primary button on the right.
- **Site footer:** a brand column with two gold lines ("Open Source · Apache 2.0", "AI skills
  from Adobe"), two short link columns, the seed line in mono, then the wordmark "stardust" set
  across the full width in Line Navy and cropped by the page edge.

### Hero stage (signature)
A `<canvas>` fills the hero behind the text: a WebGL noise nebula with twinkling stars and slow
pointer parallax, drawn in the site's own navy, gold and cream, shown at 72% opacity and faded
out toward the bottom. It is decorative and hidden from assistive technology. Its script falls
back to a 2D dust field on small screens or weak GPUs and draws one still frame under reduced
motion. Under the headline sits the demo window: a list of the six skills on the left, and on
the right the mock for the active one; it advances every 4.6 seconds, types the command into the
address bar, and can be stepped by clicking a skill. The hero also prints a seed line with a
hash computed from the day's date.

### Chapter band
A full-bleed Star Gold strip with Night Navy text, the chapter name in square brackets at
36px/40px weight 500 ("[Redesign]", "[Migrate as is]").

## Do's and Don'ts

These restate what the captured site does. They are observations for `direct` to keep or change.

### Do:
- **Do** keep gold to highlights, bands and the mark; buttons are cream or navy.
- **Do** set anything the reader could type (commands, paths, hashes) in the mono stack, without
  a pill or background.
- **Do** illustrate with window panels that show product output.
- **Do** end headings with a full stop and break section headlines over two lines.
- **Do** keep the hero nebula behind text at reduced opacity, with its still-frame and 2D
  fallbacks.

### Don't:
- **Don't** put glass or blur on the header; it is solid (stylesheet cleanup note).
- **Don't** add glows or chromatic halos around text or panels (stylesheet cleanup note).
- **Don't** wrap statuses, tags and code in pills; they are plain words (stylesheet cleanup
  note).
- **Don't** set headings in uppercase; none of the 20 is.
