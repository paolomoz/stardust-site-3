<!-- stardust:provenance
  writtenBy: stardust:direct
  writtenAt: 2026-12-15T12:40:00Z
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/current/_brand-extraction.json
    - stardust/current/design/PRODUCT.md
    - stardust/direction.md
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Designers first: people who redesign websites and want to work on the real page instead of a drawing of it. With them,
the developers, solution consultants and agency teams who re-platform sites onto AEM Edge Delivery Services and run AI
coding agents.

## Product Purpose

Explain Stardust (open source, from Adobe, Apache 2.0) in one scroll, and let the visitor try the idea on the page itself.
Three ways to use it: Live, on the part in front of you; Redesign, for a new design on the site you have; Migrate, for the
same design on a new platform. Then get the visitor to install it.

## Positioning

Design tools draw pictures of websites. Stardust works on the website. The vision: the tool designers choose.

## Capabilities and Constraints

- One page, authored in DA and served by Edge Delivery. Page copy is content; the interface texts inside the demos are
  code.
- No model is connected. The prompts on the page answer from written changes and a reader of plain requests
  (`scripts/ask.js`), and say so when a request needs a model.
- Claims about Live come from the documents in `adobe/stardust`, claims about the skills from `adobe/skills`.

## Brand Commitments

- **Personality:** precise, calm, quietly confident. Shows the product working instead of claiming.
- **Anti-references:** generic AI landing pages (gradient blobs, glass, glowing orbs), space-themed stock.

## Evidence on Hand

- Pictures made for the page (posters, cards, seeds, demo shop) are generated images, not Stardust output. The three
  Frescopa pages are real pages, in `frescopa/`.
- Absent, never to be fabricated: pricing, customer logos, measured results. The usage panel in the demo shows samples
  and says so.

## Product Principles

- The page is the demo.
- One light: gold marks what matters now.
- Evidence over adjectives: name the files, commands and gates.
- Say what is not done: not saved, not published, needs a model.
- Authorable: page copy is content in DA, editable in place.

## Accessibility & Inclusion

Text passes WCAG AA on its ground; visible focus rings; everything that can be dragged or pointed at also works with keys
(tabs, arrows, range inputs, dialogs with Escape); motion respects `prefers-reduced-motion`; canvases are `aria-hidden`.
