<!-- stardust:provenance
  writtenBy: stardust:direct
  writtenAt: 2026-12-15T12:10:46Z
  readArtifacts:
    - stardust/state.json
    - stardust/current/_brand-extraction.json
    - stardust/current/design/PRODUCT.md
    - /Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->
---
title: "find new design directions: three variants, palette fixed"
resolvedAt: 2026-12-15T12:41:54Z
toolkitVersion: "v1.0 (stardust v2)"
schemaVersion: 1
---

# MODE SWITCH (2026-12-15T12:10:46Z)

`flow` changed from `reskin` to `redesign` (source: the owner's phrase, "design a new look"). The
reskin flow (2026-10) produced `stardust/reskin/` (donor tokens, mapping, `pages/index-v3.html`,
renderers), `stardust/canon-source/`, and the deployed EDS site in this repository (`blocks/`,
`styles/`, `content/`). Nothing is deleted. No page was in `prototyped` or `migrated` state in
`state.json`, so nothing is flagged stale.

# Active direction (2026-12-15T12:41:54Z)

## Phrase

> the ne palette is fine, but I also want to find new design directions, how can we explore them?
> follow your 1 2 3 steps with A B C directions

## Restatement

The palette from the 1.0.0 picture is settled. What is open is everything else: structure, hero,
type, shape, motion. Three role-differentiated variants explore that space with the palette and
the copy pinned. Each is rendered as a first screen and a half (header, hero, "Two ways in", the
Redesign chapter intro and its first step) and shown side by side; the chosen one gets the full page.

## Movements

- **register** — `brand` (unchanged)
- **palette** — pinned to the 2026-12-15 nebula palette (owner: "the new palette is fine")
- **expressive axis** — `committed`; varies per variant
- **distinctiveness** — `distinctive` → explored toward `singular` in B and C
- **type** — free in B (display role only); pinned in A and C
- **density** — unchanged
- **ia-fidelity** — `reimagined` (re-pinned from `verbatim` by the owner's request for new directions)
- **constraints** — copy verbatim; no glows, orbs, glass, gradient blobs; teal and violet never tint text or buttons

## Gaps and questions

1. **Q:** Should type and layout be free to change in the variants, and which set of directions (B, C, D)?
   **A:** "follow your 1 2 3 steps with A B C directions" — A, B and C; the steps as proposed (structure reimagined, palette and copy pinned).

## Variants

- **A — quiet product run (faithful).** The existing prototype: live structure, Inter, the recoloured hero nebula. `stardust/candidates/A/`, `stardust/prototypes/index-proposed.html` (full page).
- **B — the star.** Amplifies the pixel-star mark (squares on a grid, eight rays) in service of "precise, calm, quietly confident": the mark becomes the page's architecture, a square module, geometric display capitals, square corners. `stardust/candidates/B/`, `stardust/prototypes/index-B-proposed.html` (partial).
- **C — collapse.** Amplifies the hero's promise and its moving parts ("takes a website & brings it back") in service of "show the run": a scroll-driven opening where an old page breaks into fragments, falls through the star and reassembles as the product demo. Cinematic. `stardust/candidates/C/`, `stardust/prototypes/index-C-proposed.html` (partial).

Differentiation: B and C each differ from A in hero layout strategy and in at least one more major
section's layout; B differs from C in hero strategy (static mark architecture vs scroll story) and type.

## Anchor references

- `/Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png` (owner's artwork).

## Anti-references

- Unchanged: generic AI landing pages (gradient blobs, glowing orbs, glass), the dark-mode-one-neon-accent SaaS silhouette, space stock.

## Divergence inputs

- **seed** — implied by the anchor, as before; per-variant decisions in `stardust/candidates/<id>/direction.json`
- **font deck** — A, C: `brand-inherited`; B: a self-hosted geometric display face for the display role (recorded in B's direction file)
- **palette** — the nebula palette, identical in all three

## Command sequence (proposed)

1. `$stardust direct` (this step — three candidates)
2. `$stardust prototype index` per variant, B and C as partial pages, through impeccable
3. Side-by-side gallery `stardust/prototypes/variants.html`; the owner picks, mixes or drops
4. Full page for the chosen variant, then the quality gates

## User confirmation

> "follow your 1 2 3 steps with A B C directions"

## Pages in scope

- `index`

---

# History

## Prior direction (2026-12-15T12:10:46Z) — superseded


## Phrase

> I generated this picture to celebrate the reselase of Stardust 1.0.0 and I like the new color palette from this image and I want to design a new look for stardust.style - use stardust to redesign it starting from this picture as a direction

## Restatement

Keep what stardust.style says and how it is built: one page, the same sections in the same order,
the same copy, Inter, the product mocks and the hero demo. Replace how it looks with the look of
the release picture: deep-space black instead of night navy, one star-gold light source, teal and
violet from the nebula as data colours, warm dust-coloured neutrals. The hero's nebula canvas, which
the site already has, becomes the picture's nebula. More atmosphere than today, in one place only.

## Movements

- **register** — `brand` (inherited from `current/design/PRODUCT.md`)
- **palette** — moved: re-derived from the anchor picture (owner's request)
- **expressive axis** — `restrained` → `committed` (implied by the picture)
- **tone** — unchanged (precise, calm)
- **density** — unchanged (inherited: 88px section padding, 1088px column)
- **distinctiveness** — `distinctive` → `distinctive`, sharper (the dust made of page fragments)
- **type** — unchanged (Inter variable, system mono, Caveat)
- **audience** — unchanged
- **ia-fidelity** — `verbatim` (inferred: the phrase asks for "a new look", not new content or structure; not asked as a question)
- **constraints** — the site's own anti-references stay in force: no gradient blobs, glowing orbs, glass

## Gaps and questions

None asked. Assumptions that defaulted in:

1. "New look" means surface only; content and section order are pinned.
2. Type is not part of the request; the picture's geometric capitals stay in the artwork.
3. The picture carries the release wordmark, so it is the palette and atmosphere source, not a page asset.
4. The light cream band becomes a dark warm band; an all-dark page is truer to the picture than one light inversion.

## Anchor references

- `/Users/paolo/stardust/source/151226-v1-announce/out/4-nebula.png` (owner's own artwork, user-provided).

## Anti-references

- Generic AI landing pages: gradient blobs, glowing orbs, glassmorphism, window chrome inside window chrome (carried from the captured PRODUCT.md).
- The "dark mode with one neon accent" SaaS silhouette.
- Space-themed stock: planets, astronauts, lens flares, diffraction spikes as UI.

## Divergence inputs

- **seed** — `stardust.style|2026-12-15`; every dimension implied by the anchor: `2025-now × astrophotography × product run × ink-dark`
- **picked_by** — `anchor-reference: 4-nebula.png`
- **font deck** — `brand-inherited` (Inter variable)
- **palette** — sampled from the anchor, ramped by role, WCAG AA checked (lowest pair 4.75:1):
  void `#0b0a10`, starlight `#f6eedc`, star gold `#f4cb6f`, ion teal `#58a6b2`, nebula violet `#9c86c8`,
  ember `#c98e5a`, halo `#f8e3ae`, dust `#b9ad9d`, ash `#91877a`, umbra `#14121a`, penumbra `#1f1c27`, dust lane `#2b2221`
- **anti-toolbox audit** — 2 hits, both justified in `stardust/direction.json`: the dark editorial palette family (inherited ground, owner's picture) and the hero nebula (captured signature medium, bounded to the hero)
- **off-toolbox moves** — dust made literal (square pixels and page fragments); the dust-lane band
- **brand-faithful inversions** — hex token format retained

## Not addressed (captured tensions left alone)

- T-scale: the type scale is ad-hoc (72 → 48 → 32 → 20).
- T-radius-vocab: four radii in use (8, 6, 12, 2px).
- Three labels for one install action ("Install Stardust", "Install", "Copy install").

## Command sequence (proposed)

1. `$stardust direct` (this step — design context + direction)
2. `$stardust prototype index` — shape brief, then `$impeccable craft` on the approved self-contained page (`stardust/reskin/pages/index-v3.html`) under the new `design/`
3. `$impeccable colorize` — only if the first render leaves old-palette values behind
4. `$impeccable critique`, `$impeccable audit`, `$impeccable adapt` — the prototype quality gates
5. `$impeccable polish` — final pass

## User confirmation

> Not given as "go". The request named the picture as the direction and auto mode was active, so the
> plan was shown in the conversation and execution continued up to the prototype, which waits for review.

## Pages in scope

- `index` (the only page of the site)
