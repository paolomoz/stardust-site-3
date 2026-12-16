# After the collapse, direction R: lit, square, in colour

Prototype: `stardust/prototypes/after-R-proposed.html` (full page, static, as it stands after the
collapse: header, finished hero, "Two ways in.", Redesign chapter, Frescopa, Migrate chapter, install,
footer). Built by `stardust/.work/after-R/build.py` from `style.css` + `template.html` in the same
folder; the demo window, the six step mocks, md5 and the demo script are lifted from
`index-C-proposed.html`, with mock text brought in line with `content/index.html`.

## The idea

The star has lit the page: a daylight ground on a 24px square module, the star's gold wrapping the
headline and carrying the demo, and from the one old page two lines, teal for Redesign and violet for
Migrate, that run down the page margins and carry each route from the fork through its steps.

## The four axes, plus content form

| Axis | The awwwards build | This page |
|---|---|---|
| Shape | Rounded grey header bar, rounded cards and thumbnails, pill tags, a floating pill menu | Every radius is 0 (measured: no element on the page has a non-zero radius). One 24px square is the module: header 72, rails 8, nodes 24, plates padded 48, section gaps 72/120, the old page drawn as an 11 × 7 mosaic of 24px squares. Marks are squares: nav markers, list bullets, status marks, flow markers, rail nodes, caption marks, a pixel quote glyph, the pixel star |
| Colour | Monochrome page (pale band, starlight, void cards); colour only arrives inside thumbnails | Colour is structure, in four meanings (below). The reader sees a light page with a gold top, a teal track on the left and a violet track on the right; whatever sits on a route is on that route's colour |
| Type voice | 126px all-caps centred grotesk, small centred sublines, uppercase section titles | Sentence case throughout (no `text-transform` anywhere), left-aligned. Inter 700 for display, 650 for statements, 400 for body; system mono for commands, paths, the seed line and hashes; Caveat 600 for the three quotes |
| Signatures | Floating pill menu, dotted tables, score/meta row above the title, sticker accents, "view all" rows | stardust's own: the seed line with a hash chip (hero, footer), the fork (one old page, two lines out), ink hairlines that reach a rail and end in a square node, the A → B drawings, the pixel star |
| Content form | Six skills as a three-up grid of 990px white cards with cropped mock thumbnails | Six steps read in sequence down their route's rail. Each step: a ruled head with a node on the rail (name + command), then the copy (statement, paragraph, four facts, GitHub link) beside its working mock on a plate of the route colour. Redesign has copy left and mock right; Migrate is mirrored, so the copy always sits on the rail side |

Composition: nothing is centred. The spine is the pair of rails: the teal line leaves the old page's
left port, becomes the Redesign panel, the Redesign chapter opening and the three step nodes, and ends
on the Frescopa heading (where that route arrives). The violet line leaves the right port, crosses the
page, becomes the Migrate panel, passes the Redesign chapter and Frescopa in the right margin, becomes
the Migrate chapter opening and its three nodes, and ends on the install section's top rule.

## The colour rule

One colour, one meaning. Each is a flat field or an 8px line with hard edges. No gradients, glows,
glass or shadows anywhere on the page.

| Colour | Means | Where |
|---|---|---|
| Star gold `#f4cb6f` | the star's light: the product itself | the L-shaped hero field (right of the headline and under it, carrying the demo), the field behind the install terminal, footer line markers; gold marks inside the dark windows |
| Ion teal `#58a6b2` | the Redesign route | left rail, Redesign route panel, Redesign chapter opening, the plates under Extract / Direct / Prototype, the frame of the Frescopa "after" image, fact bullets and nodes in that chapter |
| Nebula violet `#9c86c8` | the Migrate route | right rail, Migrate route panel, Migrate chapter opening, the plates under Replica / Deploy / Rollout, fact bullets and nodes in that chapter |
| Ember `#c98e5a` | testimony | the three quote panels |
| Daylight `#fbf7ec` | the page | everything else: header, all copy, the showcase, the footer |
| Void `#0b0a10` | ink and the product's windows | text, rules, buttons, nodes; the demo, the six mocks, the terminal, the old page |

Teal and violet never colour text, links or buttons: all text on a field is ink, buttons are ink with
halo text. How much colour: of the 11,158px page at 1440, the full-bleed colour is the hero's gold
(about 1,100px, less the daylight notch that holds the headline) and half of install; teal and violet are two panels, two chapter openings, six plates
and the rails. The page reads light first.

### Grounds, inks, contrast (WCAG 2.1)

| Ground | Ink | Ratio | Secondary ink | Ratio |
|---|---|---|---|---|
| Daylight `#fbf7ec` | ink `#0b0a10` | 18.42 | ink-soft `#423d37` (body) | 10.04 |
| Daylight | | | ink-quiet `#5e5546` (footer seed line) | 6.85 |
| Shade `#ece4d0` (nav hover) | ink | 15.56 | | |
| Raised `#fffdf7` (B drawing) | ink | 19.38 | | |
| Gold `#f4cb6f` | ink | 12.79 | `#2e271e` (lede, seed line) | 9.56 |
| Teal `#58a6b2` | ink | 7.05 | `#172128` (lede, flow, note) | 5.85 |
| Violet `#9c86c8` | ink | 6.25 | `#211d2c` | 5.21 |
| Ember `#c98e5a` | ink | 7.04 | `#281e1b` (attribution) | 5.81 |
| Ink `#0b0a10` (buttons, "Or all three.") | halo `#f8e3ae` | 15.58 | on hover ground `#1f1c27` | 13.23 |
| Umbra `#14121a` (windows) | starlight `#f6eedc` | 16.07 | dust `#b9ad9d` 8.42, ash `#91877a` 5.26 | |
| Void (demo rail, bar) | starlight | 17.07 | dust 8.94, ash 5.59 | |
| Penumbra `#1f1c27` (hash cells, command bubbles) | starlight | 14.50 | dust 7.60 | |

Lowest text pair on the page: violet's secondary ink, 5.21. Non-text: the rails on daylight are 2.61
(teal) and 2.95 (violet); they carry no information that the text and the panel names do not also
carry. Focus is a 3px ring, 3px off the element: ink on every light or coloured ground, starlight
inside the dark windows.

## Type scale (1440 / 360)

| Role | Size | Weight | Tracking | Leading |
|---|---|---|---|---|
| Headline (h1) | 176 / 64 | 700 | -0.04em | 0.94 |
| Chapter name | 128 / 44 | 700 | -0.04em | 0.9 |
| Section heading (h2) | 80 / 38 | 700 | -0.04em | 0.96 |
| Step name (h3) | 64 / 40 | 700 | -0.04em | 1 |
| Route name (h3) | 52 / 36 | 700 | -0.035em | 1 |
| Chapter statement (h2) | 40 / 27 | 650 | -0.03em | 1.08 |
| Step statement (h4) | 28 / 23 | 650 | -0.025em | 1.16 |
| Hero lede | 23 / 19 | 400, 700 | -0.015em | 1.4 |
| Lede | 21 / 18 | 400 | -0.012em | 1.45 |
| Body | 17 / 16 | 400 | 0 | 28 / 26px |
| Facts, notes, labels | 16, 15, 14 | 400 to 650 | 0 | 24, 22, 20px |
| Commands, paths, hashes | 15, 14, 13 mono | 500 | 0 | 24, 22, 18px |
| Quote | 56 / 34 Caveat (38 / 30 compact) | 600 | 0 | 1.06 |
| Footer wordmark | fitted to the column (347 / 89) | 700 | -0.04em | 0.8 |

The headline is 176px because the brief asks for a very large headline; the craft floor's 6rem ceiling
is knowingly exceeded for that one line and the wordmark.

## The module

One square is 24px (`--m`). Column: 52 squares (1248px), gutters 4 squares at 1440. Splits are whole
squares: hero 34 | 18, routes 25 + 2 + 25, steps 20 + 2 + 30 (mirrored 30 + 2 + 20 in Migrate),
showcase 20 + 2 + 30, install 24 | 28. Verticals: header 3, step and section gaps 5, fork gaps 2 and 3,
plate padding 2. Rails are a third of a square (8px), nodes one square with a one-third centre. Under
760px the gutter is 20px, rails 4px and nodes 12px, and the rails live in the gutters.

## Kept from the awwwards exercise

- A very large headline directly over a large cover, with the cover being the working demo at full
  column width.
- A light ground with the product's dark windows as objects on it.
- Generous, confident scale steps between the display line and the copy.
- Nothing else: no layout, component or detail of that build is reused.

## Is it awwwards?

Put beside `stardust-site-awwwards/awwwards/build-1440.png` screen by screen: no screenful reads as
awwwards. Hero: left-aligned sentence case on a notched gold field versus centred capitals on grey.
Two ways in: a fork with coloured lines and two colour panels versus a centred title over two black
rounded cards and a dotted table. Steps: ruled, rail-hung rows with mocks on colour plates versus a
three-up white card grid. Quotes: ember panels in handwriting versus black cards. Footer: columns and a
fitted wordmark versus a link grid with a dotted rule.

## Open questions

- The hand-over from the story: the collapse ends on a gold star on void; this page starts on
  daylight with a gold field. The gold field could grow out of the star's squares. Not prototyped.
- The violet rail runs about 4,100px past the Redesign chapter and Frescopa before its own chapter
  starts. It keeps the second route present, but it is a long bare line; it could start again at the
  Migrate chapter instead.
- Curly quote marks are kept in the markup but visually hidden; the drawn mark is a pixel glyph, and
  there is no closing mark. If the curly marks must be visible, the glyph should go.
- The hero star (ink, 96px, top right of the gold field) repeats the header mark; it is there so the
  star is on the page after the collapse. It could go if the story's last frame makes the point.
- Header on phones shows brand, GitHub and Install; Redesign and Migrate are reachable from the route
  panels and the footer, not the header.
- Daylight is pinned to the starlight family, so an automated detector classes it as a cream page;
  it could go one step whiter if it reads as paper next to the gold.
- The demo's captured-brand swatches (blue, pink, purple, red) sit near the page's own fields; they
  are example data and unchanged.
- "Copy install" keeps its `#install` href and `role="button"`; the click copies and does not scroll.
