<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-15T12:06:05Z
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/current/_brand-extraction.json
    - stardust/current/_crawl-log.json
  synthesizedInputs: []
  stardustVersion: 0.55.0
-->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred. Basis: the page names no audience; this is read from what it asks the
reader to do (type slash commands, install a plugin, read skills on GitHub) and from the
platforms it names (AEM Edge Delivery, Document Authoring)._

People who redesign or re-platform existing websites and who work with an AI coding agent:
developers, consultants and agency or brand teams. Many of them deliver onto AEM Edge Delivery
Services. They arrive with a live site and want it redesigned, moved, or both.

## Product Purpose

_provenance: inferred. Basis: the meta description, the hero copy and the order of the page._

The site is the one-page home of Stardust, "AI skills from Adobe. Open source, Apache 2.0."
Stardust "takes a website and brings it back redesigned, fixed, migrated, or all three." The page
explains the two routes in one scroll (Redesign: extract → direct → prototype → migrate; Migrate
as is: replica → deploy → rollout), shows what each skill reads and writes, and ends on the
install commands. Success for the page is a visitor who installs the plugin or opens the source
on GitHub.

## Positioning

_provenance: inferred. Basis: claims made in the captured copy; none was verified here._

It starts from the site you already have: "Stardust renders each page in a real browser and
writes down the palette, the type scale, the motifs, the voice and every block of copy" and "It
invents nothing at this stage." Redesigns are "brand-faithful by default, rebrand on request".
Migrations are proven, not asserted: replica "gates each one against the original at two
breakpoints", and "a page counts as deployed only when that check passes."

## Capabilities and Constraints

From the captured copy:

- Two routes. Redesign: extract, direct, prototype, then migrate. Migrate as is: replica, deploy,
  rollout. A master skill "picks the route" from one sentence.
- Shortcuts: `/stardust:uplift <url>` ("one URL, three pitch variants, one cinematic") and
  `/stardust:replica <url>`.
- Extract captures five pages by default, the whole site on request, and writes PRODUCT.md and
  DESIGN.md.
- Prototype runs impeccable's craft loop and checks six viewports. Impeccable is installed
  alongside (`/plugin install impeccable@impeccable`).
- Output is static HTML for any host; deploy and rollout target AEM Edge Delivery with authorable
  content in Document Authoring; qa reports on the live site and never edits.
- Install: `/plugin marketplace add adobe/skills`, then `/plugin install stardust@adobe-skills`.
- The site itself: one page, no forms, no sign-in, no pricing. Every outbound link goes to
  github.com/adobe/skills.

## Brand Commitments

- **Name:** Stardust, written lowercase ("stardust") in the wordmark. Attribution lines: "AI
  skills from Adobe", "Open Source · Apache 2.0".
- **Register:** `brand`. The page is a marketing landing page: hero, proof quotes, showcase,
  install call to action.
- **Assets:** the pixel-star mark (gold squares around a coral centre), the favicon built on the
  same mark, the hero nebula.
- **Voice (observed):** short declarative sentences, full stops on headings, commands shown
  verbatim, concrete counts, plain denials ("It never edits."). No exclamation marks, no
  superlatives in the site's own copy; the praise is left to three attributed quotes.
- **Personality (observed, inferred from copy and layout):** precise, calm, showing over
  claiming.
- **Anti-references (observed):** the live stylesheet's own cleanup notes list what was removed:
  glass on the header, glows and chromatic halos, pills around every label.

## Evidence on Hand

- Page record and settled DOM: `stardust/current/pages/index.json`, `stardust/current/pages/index.html`
- Full-page screenshot: `stardust/current/assets/screenshots/index.png`
- Brand surface and computed-style census: `stardust/current/_brand-extraction.json`,
  `stardust/current/_computed-styles.json`
- Logo mark, favicon, fonts: `stardust/current/assets/logo.svg`, `stardust/current/assets/favicon.svg`,
  `stardust/current/assets/fonts/` (Inter variable, Caveat 500 and 600)
- Three quotes on the page, attributed to "Thursday Frequency, aem-live" (one dated "aem-live live
  session, 18 June 2026"); no speaker is named.
- One showcase: Frescopa, a "white-label demo site", before and after. The two images were not
  downloaded; their URLs are in the page record.
- Not on the site, and not to be made up: customer names or logos, numbers, pricing, a named
  author of the quotes.

## Product Principles

_provenance: inferred. Basis: patterns that repeat across the captured copy._

- Start from evidence: read the real site before proposing anything.
- Keep the brand unless asked to change it.
- Each step writes files the next one reads, so the reasoning can be argued with.
- A step counts only when its check passes.
- Say it in plain words; the user states what they want in a sentence.

## Accessibility & Inclusion

_provenance: inferred. Basis: the rendered DOM and the live scripts; no stated standard was found
and no audit was run._

Observed on the page: the hero canvas and decorative graphics are `aria-hidden`; the demo is a
labelled region with pressed-state buttons, and its content is repeated as text further down;
both images carry descriptive alt text; the hero and demo scripts check
`prefers-reduced-motion`.
