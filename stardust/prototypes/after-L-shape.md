# After the collapse, direction L: First light

Prototype: `stardust/prototypes/after-L-proposed.html` (static partial: header, finished hero,
"Two ways in.", the Redesign chapter up to the Extract step, minimal footer). Built from
`stardust/.work/after-L/` (`style.css` + `template.html` + `build.py`; the demo window, the Extract
mock and the seed/demo scripts are lifted unchanged from `index-C-proposed.html`).

## The idea

The star has ignited, so the page comes back lit: the ground nearest the star is the star's own pale
gold, the rest of the page is daylight, and the only dark things left are the product's instruments,
which came out of the night.

## Palette roles

All declared once in `:root`, named by role, each with a comment giving the palette colour it derives from.

| Role | Hex | From | Used for |
|---|---|---|---|
| `--light-near` | `#f8e3ae` | halo, unchanged | header bar, hero ground, footer ground |
| `--light-day` | `#fcf8ee` | starlight lifted toward white | the page ground after the hero |
| `--light-raised` | `#fffdf6` | starlight-bright lifted | the two route panels, the lit B page |
| `--light-shade` | `#f4edda` | starlight, a step down | inactive tile in the B drawing |
| `--light-source` | `#f4cb6f` | gold, unchanged | the chapter plate, square marks, accents inside instruments |
| `--ink` | `#0b0a10` | void, unchanged | text, 2px rules, primary buttons, the fork |
| `--ink-soft` | `#423d37` | void toward dust | ledes, secondary text |
| `--ink-quiet` | `#5e5546` | void toward ash | labels, the seed line |
| `--ink-rule` | void at 16% | void | hairlines on any light ground |
| `--amber` | `#7a5000` | gold deepened | gold at text size (only the wordmark letter hover today) |
| `--night*` | void, umbra, penumbra, rule, starlight, dust, ash | unchanged | product UI only (`.night` scope) |
| `--data-ion`, `--data-violet` | `#58a6b2`, `#9c86c8` | unchanged | diagrams only (violet is declared, not used in this partial) |

Contrast of each text pair (WCAG):

| Text | on day | on halo | on gold | on raised |
|---|---|---|---|---|
| ink | 18.59 | 15.58 | 12.79 | 19.37 |
| ink-soft | 10.13 | 8.49 | 6.97 | 10.56 |
| ink-quiet | 6.91 | 5.79 | 4.76 | 7.20 |
| amber | 6.66 | 5.58 | 4.58 | 6.94 |

Halo text on ink (buttons, the "Or all three." block): 15.58. Inside the instruments the pairs are
the dark page's own: starlight on void 17.07, dust on umbra 8.42, ash on umbra 5.26, ash on penumbra
4.75. Lowest pair used on the light page: ink-quiet on halo, 5.79 (the seed line). Lowest pair
anywhere: ash on penumbra, 4.75, inherited inside the mocks. Amber on gold (4.58) is available but
not used.

## Type, versus the dark page

Same family (interVariable), system mono for code. Caveat is not loaded: the quote is out of scope.

- Weight: display and headings go from 500 to 700/720; step subtitle 650; body stays 400.
- Scale: h1 72 to 96px (58 on mobile); section h2 48 to 60 (40); the chapter name 36 to 96 (60);
  step name 32 to 44; route name 20 to 36; body 16/24 to 17/26; lede 18/24 to 20/30; hero lede 22/30 to 26/34.
- Tracking: -0.038 to -0.04em on display sizes (the floor), leading 0.96 to 1.05, so the headings
  read as blocks of ink rather than light lines.
- Emphasis in the hero lede is ink, not gold: "redesigned, fixed, migrated" in ink at 650, "Or all
  three." as an ink block with halo text (gold cannot mark on a gold ground).
- Buttons 32 to 40px tall, 600 weight, ink fill or 1.5px ink outline.

## Layout, versus the dark page

- No dashed column guides and no full-bleed hairline at each section start. Sections are separated by
  flat planes of light: halo (hero), day, gold (chapter plate), day, halo (footer).
- Container 1088 to 1160px, gutter 16 to 32px, section padding 88 to 112px. Radius 8/12/16 to 4 (controls, panels) and 10 (windows).
- Header: a halo bar; the brand is the gold star in its own square of night (the favicon's shape).
- Hero: the headline alone on the first line at full size, the lede and seed line in a row under it,
  then the demo window, which stands half on the halo and half on the day ground.
- "Two ways in.": the fork is drawn top-down in 2px ink with square corners and square end nodes
  (it was two curved hairlines from the left). The old page A sits once at the top; the branches land
  on the B drawings of two side-by-side route panels (they were two stacked rows in one bordered box).
  Under 760px the panels stack and only the stem remains.
- A and B drawings: A is the page from the night (dark, dusty); the redesigned B is a lit page (raised
  light, gold title, one ion tile); the migrated B is the same dark page on a new base (ink line, gold square nodes).
- Chapter: a tall flat gold plate carries the chapter name at 96px with the A-to-B echo at its right
  (it was a thin band with a 36px label, and the echo on an umber tile beside the heading). Heading
  and lede follow on the day ground in two columns.
- Step: name and command sit on a 2px ink rule across the container; the instrument is on the left
  and the words on the right (mirrored from the dark page); the four facts run as a four-column strip
  under both, each opened by a gold square (they were a hairline list under the copy).
- Depth: hairlines plus two real shadows (offset and blur, tinted from the gold's shadow side): one
  for instruments, a lighter one for the route panels. No glows.
- Footer: halo ground, the wordmark set as one word in ink, fitted to the container width
  (it was dim letters spread across the row).
- Motion: the demo run is unchanged; the fork lines wipe down once on entry; nothing else moves.
  With reduced motion the demo does not autoplay and the lines are simply there.

## The mocks: dark

The demo window and the step mock stay dark, and so does every drawing of the old page. Reasons:
the demo is the object the collapse produces, so it should arrive unchanged from the story; a dark
instrument on the halo ground is the release picture turned inside out (night held inside light), which
makes the "lights came on" moment legible in one glance; the mock colours (captured brand swatches,
gold statuses, ion) were tuned on void and keep their contrast; and the page gets one consistent rule:
light is the page, night is the product. Carried through with a single `.night` scope that restores
the dark tokens, so no mock rule had to be recoloured.

## Open questions

- Is a full halo hero too much yellow next to the gold chapter plates once the page has two chapters,
  the showcase and install? If so, the hero could move to the day ground and keep halo for header and footer only.
- The daylight ground is pinned to the starlight family; an automated detector still classes it as a
  cream page. It could go one step paler, or cooler, if it reads as paper next to direction S.
- The ink wordmark is loud. A gold-on-halo wordmark is quieter but fails contrast as text; it would
  have to be treated as a decorative logotype.
- Out of scope and undesigned in light: the handwritten quote (ember ink needs a darker value on
  light), the showcase images, the Migrate chapter (does its plate repeat gold or take another plane?),
  install with the chat window, the full footer columns.
- The seam: how the pinned dark story hands over to the halo ground (a flat cut at landing, or the
  star's squares flooding the viewport) is not prototyped here.
- On mobile the second route panel has no line to it; the fork reads only as a stem.
