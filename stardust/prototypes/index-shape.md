<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-15T12:20:00Z
  page:             index
  pageUrl:          https://stardust.style/
  againstDirection: stardust/direction.md (Active 2026-12-15)
  consumedBy:       impeccable:craft
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/current/pages/index.html
    - stardust/current/_brand-extraction.json
    - stardust/reskin/pages/index-v3.html (the approved self-contained page the live site was converted from; render base)
    - design/
    - stardust/direction.md
    - stardust/direction.json
  capturedSourceLineage:
    - { section: header, origin: "site-wide system-component (_brand-extraction.json#systemComponents[site-header])" }
    - { section: hero, origin: "pages/index.json hero / `stage` block (nebula canvas, h1, lede, seed line, six-chapter demo)" }
    - { section: two-ways-in, origin: "pages/index.json #ways / `doors` block" }
    - { section: redesign-chapter, origin: "pages/index.json #redesign: `chapter-intro`, `quote`, `step` x3" }
    - { section: showcase, origin: "pages/index.json `showcase` block (Frescopa before/after)" }
    - { section: migrate-chapter, origin: "pages/index.json #migrate: `chapter-intro`, `quote`, `flow`, `step` x3" }
    - { section: install, origin: "pages/index.json #install / `install` block" }
    - { section: footer, origin: "site-wide system-component (_brand-extraction.json#systemComponents[site-footer])" }
  antiTemplatePass:
    - pattern: "hero composition (centred stack over an atmosphere, product demo below)"
      defaultReflex: "centered-stack hero; captured-shape mirror-translated into new tokens"
      alternatives:
        - "split hero: copy left, the release picture's star right"
        - "full-bleed photographic plate of the release picture behind the headline"
        - "keep the captured composition; move the change into the nebula itself (palette + dust made of page fragments)"
      picked: "keep the captured composition; change the nebula"
      rationale: "ia-fidelity verbatim pins the composition; the captured hero IS the signature (canvas + demo, _brand-extraction.json#voice.heroMedium). The picture cannot be a plate: it carries the release wordmark. The divergence goes into what the nebula is made of."
    - pattern: "the one change of ground (`doors` band)"
      defaultReflex: "light inversion band translated to a pale tint of the new palette"
      alternatives:
        - "pale starlight band (light inversion kept)"
        - "no band: the doors sit on void like every other section"
        - "warm umber dust-lane band (dark, from the picture's dust lanes)"
      picked: "warm umber dust-lane band"
      rationale: "The picture has no light surface; its second mass after black is dust brown (#58433e–#8c7a68). Keeps the captured page's one change of ground without leaving deep space."
    - pattern: "chapter bands (full-bleed gold strips with bracketed labels)"
      defaultReflex: "keep as is"
      alternatives: ["thin gold hairline with a label", "keep the full-bleed gold band, void ink"]
      picked: "keep the full-bleed gold band, void ink"
      rationale: "Captured signature motif; gold is the one light source, and the bands are where it is strongest."
  substrateTransitions:
    default: "void (#0b0a10)"
    exceptions:
      - { section: two-ways-in, substrate: "dust lane (#2b2221)", purpose: "the routing moment: the page's one change of ground, as captured" }
      - { section: "chapter-intro bands", substrate: "star gold (#f4cb6f)", purpose: "chapter markers, captured motif" }
  voiceClassification:
    - { section: header, classification: captured-verbatim }
    - { section: hero, classification: captured-verbatim }
    - { section: two-ways-in, classification: captured-verbatim }
    - { section: redesign-chapter, classification: captured-verbatim }
    - { section: showcase, classification: captured-verbatim }
    - { section: migrate-chapter, classification: captured-verbatim }
    - { section: install, classification: captured-verbatim, source: "live capture (the install session differs from index-v3.html; the live text wins)" }
    - { section: footer, classification: captured-verbatim }
  signatureElements:
    - { kind: "hero canvas (WebGL nebula)", capturedSource: "_brand-extraction.json#voice.heroMedium; blocks/stage/nebula.js", mechanism: "same shader and 2D fallback, palette from the tokens, dust drawn as squares and page fragments", fallback: "2D dust field under 760px or weak GPU; one still frame under prefers-reduced-motion; void scrim under the headline" }
    - { kind: "hero demo (six chapters, autoplay)", capturedSource: "_brand-extraction.json#voice.heroSecondaryMotion", mechanism: "unchanged", fallback: "static first chapter under reduced motion; the content is also on the page as text" }
    - { kind: "motifs", capturedSource: "_brand-extraction.json#motifs", mechanism: "gold chapter bands, handwritten notebook quotes, pixel-star mark, giant footer wordmark, daily seed line — all kept", fallback: "n/a" }
  stardustVersion:  0.55.0
-->
---
slug: index
url: https://stardust.style/
register: brand
surprise: low
dominantDimension: palette/anchor-image
---

# Page shape: index

Same page, new light. Section order, copy, mocks and interactions are the live page's; the
render base is the approved self-contained page (`stardust/reskin/pages/index-v3.html`), brought
to the live text where the two differ (the install session).

## Sections (in render order)

1. **header** (system-component role: `header`) — sticky bar on void; mark in star gold with ember
   outer rays; links in dust; one starlight primary button.
2. **hero** (`stage`) — unchanged composition: nebula canvas, lede with the gold highlight, seed
   line, h1, demo window. The canvas takes the picture's hues (gold core light, teal and violet
   clouds, ember dust) and its particles become squares and small hairline page fragments. A void
   scrim keeps the headline at full contrast. The demo's accent washes move from blue to ion teal.
3. **two-ways-in** (`doors`) — the dust-lane band: umber ground, starlight ink, the two route
   cards on the deeper lane tone, hairlines in lane rule. The A→B drawings: old page in dust
   greys, new page in void with a gold and a teal block.
4. **redesign-chapter** — gold chapter band `[Redesign]` with void ink; heading and lede on void;
   notebook quote in ember ink on umbra; three steps with their mocks on umbra/penumbra. Swatches
   inside mocks that show *example customer brands* keep their own colours (they are product
   output, not site palette).
5. **showcase** — Frescopa before/after, images untouched.
6. **migrate-chapter** — as the redesign chapter; the soft navy wash behind it becomes umbra.
   Running statuses in ion teal, success in gold.
7. **install** — heading, two buttons, compact quote, chat window; text from the live capture.
8. **footer** (system-component role: `footer`) — gold lines, link columns, seed line, giant
   wordmark whose letters light on hover in gold, ember, starlight and halo.

## Layout strategy

Inherited: 1088px column, 16px gutter, 88px section padding (64px under 760px), breakpoints 960
and 760. No container change.

## Interaction model

Unchanged: in-page anchors, copy-install button, demo chapter buttons and autoplay, footer
wordmark hover, pointer parallax on the nebula.

## Data attributes

- `header[data-section="header"][data-intent="navigate and install"][data-layout="full-bleed"]`
- `section[data-section="hero"][data-intent="show the product working"][data-layout="stack"][data-media="animation"][data-interactive="tabs"]`
- `section[data-section="two-ways-in"][data-intent="route the visitor"][data-layout="grid"][data-items="2"]`
- `section[data-section="redesign-chapter"][data-intent="explain mechanic"][data-layout="stack"][data-items="3"]`
- `section[data-section="showcase"][data-intent="build trust"][data-layout="split-media"][data-items="2"][data-media="image"]`
- `section[data-section="migrate-chapter"][data-intent="explain mechanic"][data-layout="stack"][data-items="3"]`
- `section[data-section="install"][data-intent="drive action"][data-layout="split-media"]`
- `footer[data-section="footer"][data-intent="navigate"][data-layout="full-bleed"]`

## Unsourced content (placeholder list)

(none)

## Open questions for craft

- How many page fragments in the nebula before it reads as clutter instead of dust?
- Do the handwritten quotes read better in ember or in halo on umbra?
