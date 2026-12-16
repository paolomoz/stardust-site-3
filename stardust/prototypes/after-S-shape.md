# After the collapse, direction S: full spectrum

Prototype: `stardust/prototypes/after-S-proposed.html` (static, partial page). Built by
`stardust/.work/after-S/build.py` from `index-C-proposed.html` (copy, mocks, demo script, tokens),
`s.css` and `body.html` in the same folder.

## The idea

The old site was grey dust on black; what comes out of the star is the same page built from flat,
hard-edged fields of the nebula's colours, with the product's own windows left dark, like
instruments laid on coloured card.

## The colour rule

One colour, one meaning, kept everywhere it appears (fields, the route blocks, the thumbnails):

| Colour | Means | Where |
|---|---|---|
| Star gold `#f4cb6f` | the product working, the star, primary emphasis | hero field, Install button, footer wordmark, platform nodes |
| Ion teal `#58a6b2` | the redesign route | Redesign block in "Two ways in.", the Redesign chapter |
| Nebula violet `#9c86c8` | the migrate route | Migrate block in "Two ways in.", the Migrate chapter |
| Ember `#c98e5a` | testimony (the quotes) | token defined, not shown: no quote is in this partial page |
| Starlight `#f6eedc` | light neutral: where nothing has been chosen yet | "Two ways in." ground; would also carry showcase and install |
| Void `#0b0a10` | dark neutral: the frame and every product surface | header, footer, demo window, mocks, thumbnails, all ink |

Sequence down the page: void header, gold hero, starlight (the fork) holding a teal and a violet
block side by side, teal chapter, violet chapter, void footer with the gold wordmark. In the full
page a starlight section (the Frescopa showcase) sits between the two chapters; here teal meets
violet directly.

Teal and violet are grounds only. They never colour text, links or buttons. All text on the fields
is void; buttons are void with starlight text; gold is the only colour used as an accent on void.

## Fields, inks, contrast (WCAG 2.1)

| Ground | Ink | Ratio | Secondary ink (void 85% into the field) | Ratio |
|---|---|---|---|---|
| Gold `#f4cb6f` | void `#0b0a10` | 12.79 | `#2e271e` | 9.56 |
| Teal `#58a6b2` | void | 7.05 | `#172128` | 5.85 |
| Violet `#9c86c8` | void | 6.25 | `#211d2c` | 5.21 |
| Ember `#c98e5a` | void | 7.04 | `#281e1b` | 5.81 |
| Starlight `#f6eedc` | void | 17.07 | `#2e2c2f` | 11.98 |
| Void `#0b0a10` | starlight `#f6eedc` | 17.07 | dust `#b9ad9d` | 8.94 |
| Void | gold `#f4cb6f` (footer lines, wordmark) | 12.79 | | |
| Gold button | void | 12.79 | | |
| Void button | starlight | 17.07 | | |

Inside the dark windows the existing pairs are unchanged (starlight and dust on umbra, 8.42 or
better). Focus is a 3px ring: void on every colour field, starlight on void surfaces.

## What changed against the dark page

- Grounds: every section is a full-bleed flat field; no hairline borders between sections, no
  dashed column guides, no lifted-navy surfaces. Edges between fields are the only dividers.
- The gold chapter band is gone. The field is the chapter; its name ("Redesign", "Migrate as is")
  is set at display size (up to 176px, bold) on the field, over a 2px void rule.
- The hero headline runs the full column width (135px bold at 1440, one line), lede and seed line
  under it, and the demo window hangs 96px over the hero's bottom edge into the next field.
- "Two ways in." is no longer a bordered table of two rows: one grey page (A) forks by a
  right-angled void line with square nodes into two colour blocks side by side, teal and violet.
  Each block is one link.
- Type: weights go from 500 to 650/700 for headings, sizes roughly double for the top level
  (hero 72 to 135, section heading 48 to 112, step name 32 to 64); body moves from muted dust to
  full void ink. Sentence case and the copy's line breaks are kept.
- Borders versus fills: rules are 2px or 1px void lines on colour; buttons are filled void
  rectangles (4px radius, 48px high) instead of small steel pills; windows lose their shadow and
  outline and sit flat on the colour.
- The A to B thumbnails become small void panels: A is the old page in greys (the one place the
  grey world survives), B for the redesign is a starlight page with gold, teal and violet blocks.
- The step puts the bullet list under the mock on the right, the GitHub button under the copy.
- Header: void bar, the Install button in gold. Footer: void, wordmark in solid gold.

## Open questions

- Ember is not seen in this slice. The quote (testimony) would be a full ember field between the
  last step and the next chapter; worth building before judging the whole sequence.
- Showcase and install are not built: assumed starlight (neutral) for the showcase and gold for
  install (the product again). Two gold fields on one page may be one too many.
- A long chapter (three steps) is a tall run of one mid-tone colour. It may need a lighter tint of
  the same hue for the second and third steps, or starlight breaks between steps.
- How the collapse hands over: the star is gold, so the hero field could grow from the star itself.
  Not prototyped here.
- The header stays void so the page keeps one constant frame from the grey opening; a gold header
  that merges with the hero is the bolder alternative.
- The demo's "brand surface" swatches (blue, pink, red) now sit near the page's own fields; they
  are example data and unchanged, but could be re-keyed if they read as part of the palette.
- The chapter name is a `p`, the statement under it the `h2`, as in the source. If the name should
  be the heading, the outline changes.
