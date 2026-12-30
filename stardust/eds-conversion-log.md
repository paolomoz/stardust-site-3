# Night and day (December 2026)

**Branch:** `night-and-day` · **Preview:** https://night-and-day--stardust-site-3--paolomoz.aem.page/next/
**Documents:** `/next/index`, `/next/nav`, `/next/footer` in DA, copies in `content/next/`. `/`, `/nav` and `/footer` are untouched.
**Visual spec:** the approved prototype page "The mix", kept on Paolo's machine and not in this repository.

## Block inventory

| Block | What it is |
|---|---|
| `hero` | The title with the Live edit frame on it, a request field that edits the title, install and GitHub |
| `routes` | Three tabs: an interactive mock of the Live overlay, and the diagram for Redesign and for Migrate |
| `bento` | Six cards with a small Live scene each; a card opens as a dialog that fits one screen |
| `statement` | The two sentences: one drawn in outline, one live |
| `skills` | Expandable cards: a row under Redesign, full-height `steps` under Migrate |
| `seeds` | The squeeze carousel of seeds |
| `compare` | Frescopa before and after, three directions, with a slider |
| `quote`, `install`, `header`, `footer` | As named; `header` has a menu on phones |

Section heads are default content. The section styles are `night`, `dawn`, `chapter`, `tinted`, `split` and `dusk`; `scripts.js` paints the sky where night meets day.
`scripts/signature.js` is the shader, `live.js` the overlay, `shop.js` the demo shop, `dialog.js` the dialogs, `ask.js` the reader of requests.

## Decisions

1. **The request fields have no model behind them.** `ask.js` understands plain requests (size, weight, colour, spacing, alignment, words in quotes) and says so for the rest.
2. **The interface of the Live mocks is drawn by code, not authored.** It is an illustration. Titles, texts, pictures and commands are authored.
3. **Sections that only hold settings are hidden**, in the page, the header and the footer. Otherwise they leave an empty band.
4. **Style loaders share one promise.** `loadCSS` resolves at once when the link exists, even while it loads; without the promise, the overlay drew unstyled on slow lines (CLS 0.68, now 0.001).
5. **Fonts:** Stardust Sans and Stardust Mono, renamed subsets as the OFL asks (`fonts/LICENSES.txt`), with Arial fallbacks matched at four weights.
6. **The way in is the Chrome extension.** Its store page does not exist yet, so "Add to Chrome" is authored to `#soon` (hero and `install`): the button looks final and goes nowhere. Running your own server is a link to the README.
7. **`<picture>` has no box** (`display: contents`, `styles.css`). A block that clips, fades or places a `<picture>` gives it one first, as `compare` does; without it all four pictures showed and the last one won. `tools/act.py` compares what is on screen there.
8. **At load only the title and the lede can be changed; "Edit page" in the header opens the rest.** `page-parts.js` names each element (first matching rule wins), `ask-blocks.js` reads requests for cards, grids, sections and pictures, `handles.js` has the gutters, the column stepper and the card corners. While it is on, links, tabs and cards only select; a second click on a selected tab or arrow acts. Changes stay when it goes off, and a reload clears them. The header and the dialogs cannot be edited, and an interactive mock is one part.
9. **A grid takes only as many columns as its cards can be read at** (250px a card, 140px on phones and in the footer). A request for more says so.
10. **The canvas has no model either.** Each section, the footer and the whole page can be opened on a board (`canvas.js`), as copies of the page's own markup at its own width. A request there makes a variant. `looks.js` turns plain words into design decisions (ground, type, layout, columns, corners, air) and those into CSS, so requests add up and a variant can start from another one. The board is a plain scroll area (`overflow: auto`, frames in one row): the browser moves it, code only draws a change of zoom and the way in and out. It has seven whole directions. A word it does not know is left out, and it says so. "Use this" puts the look on the page as a change in the panel, with Compare and Undo.
11. **A look dresses the page, not the demos on it.** The overlay, the shop, the scenes in the bento and the terminal keep their own design. The header is not on the canvas. Variants last until the page is reloaded.
12. **A second version, simpler to scan, at `/next/simple`** (`Template: simple`). `/next/` is unchanged. Reference: stitch.google.com/loop. Every section opens the same way: a few words and one line, in the middle. One demo (`demo`) replaces the tabs of `routes`, whose stories the chapters tell anyway. The cards are `bento (simple)`. Kept: palette, signature, cards that open, elastic cards, carousel, pictures. Left out: the quote, the captions of the seeds and of the directions, the points on the open step card.
13. **The skills as a workflow** (`flow`), before the cards of Redesign and Migrate: four small pictures of what there is at each point, the names of the skills on the line between them. In Redesign the picture changes at the end, in Migrate it stays the same.
14. **The statement as a ransom note** (`statement (cuttings)`), picked from three options on 2026-12-29: the words of the first sentence are cut out of other pages and can be thrown around, the second sentence stays put.
15. **A waitlist** at `/next/waitlist` (block `waitlist`), from the hero and the install section of the simple page. Sign-in with Adobe on signin.stardust.style; the server is in a repository of its own. A page with `Nav: off` and `Footer: off` stands alone. Its look since 2026-12-30: the night of the hero, the light comes up with each answer, the last screen is the day; the answers are tiles.
16. **The name, big, in the hero** of the simple page: a second row in `hero`.

## Checks, on the preview

| Check | Result |
|---|---|
| Position and size of 42 parts vs the prototype, 1440 and 390 | Within 1px, except the install section, whose text changed after the prototype |
| Interactions (`tools/act.py`), 1440 and 390 | All pass |
| Console errors, overflow, blocks not loaded | None |
| CLS | 0.0009 at 1440, 0.0012 at 390 |
| Lint | 0 errors, 15 design-token warnings |
| Editable texts in Experience Workspace | 121 of 134; the other 13 are declared `@ew-exempt` |
| Content model lint | 1 red, 4 yellow, explained below |
| AI readability | **92 %, under the gate of 98** (`--exclude-blocks routes`), explained below |

**AI readability.** 159 of the 292 missing words are sample text inside the `bento` scenes, 107 the overlay in the excluded `routes`. 24 come from `statement`, where the animation splits the sentence into letters; the sentence itself is in the served HTML.
**Content model.** The red one is `<url>` inside a command, which is how the command is written. The yellow ones are the single-column `hero`, `statement` and `quote`, and the `ANTHROPIC_API_KEY` line.
**Not tested:** Safari, Firefox, real phones.

## Going live

Merging changes the code of the live home page, whose content still uses the old blocks. Merge and publish together:

0. Replace the two `#soon` links with the address in the Chrome Web Store.
1. Put the content of `content/next/` in `/index`, `/nav` and `/footer`. Remove `robots: noindex` and the `nav` and `footer` paths from the metadata; point the canonical at `/`.
2. Merge, then preview and publish the three documents right after.
3. Clear the cache in front of stardust.style; it keeps pages for 4 hours.

To go back: revert the merge and publish the previous version of the three documents.

## How to check again

`python3 tools/act.py <url> 1440 390`

---

# EDS conversion log — stardust.style × Profound reskin (v3)

**Source prototype:** `stardust/reskin/pages/index-v3.html` (approved 2026-10-12).
**Site:** github.com/paolomoz/stardust-site-3 · DA `paolomoz/stardust-site-3` ·
preview https://main--stardust-site-3--paolomoz.aem.page/ · live https://main--stardust-site-3--paolomoz.aem.live/
**Requirement:** pixel parity with the prototype, diff < 1 % at desktop and mobile.

## Result

| Gate | Result |
|---|---|
| Pixel diff vs prototype (full page, reduced motion, nebula canvas masked on both) | 1440: **0.002 %** · 768: **0.085 %** · 390: **0.078 %** — document heights identical (8818 / 10822 / 12844) — same on aem.page and aem.live |
| `.plain.html` | 1 `<h1>`, 0 `about:error`, 2/2 images + alt rehosted, metadata → title/description/og |
| Computed render | all 15 blocks `loaded`, 0 pageerrors, sections/anchors identical to the prototype |
| Experience Workspace (`ew-editability-probe`) | **154/154 authored texts editable**, 0 dead, 0 duplicated; edit-mode block Δh = 0 |
| AI readability (`ai-readability.mjs`) | **100 %** (served 1051 / rendered 1029; gate 98) |
| CLS (deployed, woff2 + chrome delayed 1.5 s) | 1440: 0.0013 · 390: 0.0059 |
| Interactions (deployed) | demo step buttons, autoplay/typing, Copy install → clipboard = the two `/plugin` lines, nav anchors land on unique section ids |
| Lint | eslint clean; stylelint clean (generated lift carries a scoped disable — see deviations) |
| davids-model-lint | 1 🔴 D15 justified false positive (below), 8 🟡 D1/D3 advisories justified (below) |

The residual pixel diff is (a) the Frescopa screenshots, served by EDS as the 750px JPEG rendition
on phones vs the prototype's hot-linked 2000px webp, and (b) at 768 a sub-pixel vertical offset of
the centred demo mock caused by the locked stage height.

## Block inventory (locked; single page, so names = section intent)

| Block | Prototype section | Tier | Notes |
|---|---|---|---|
| `stage` | `section.hero` | template-slotted | h1 / lede / seed; generates the seed hash (runtime), mounts the nebula (`blocks/stage/nebula.js`, verbatim port), builds the demo from presentational clones of the step blocks |
| `doors` | `section.sec.ways.band-light` | reconstructive (row per door) | head is default content reabsorbed (EW8); card-as-link with the inner anchor unwrapped (EW6); A→B drawings per use case |
| `chapter-intro` | intro label + head | template-slotted | variants `redesign` / `migrate band` set the section classes + anchor id |
| `quote` | `figure.quote` | template-slotted | Block Collection name and shape (quote, attribution) |
| `step` ×6 | `article.step.step-v2` | template-slotted | mock lines authored as `<p>`s, moved into the mock template keyed by step name (`scripts/stardust.js` MOCKS) |
| `flow` | `ol.flow` | reconstructive (row per stop) | |
| `showcase` | `section.sec.showcase` | template-slotted | figure rows: caption \| picture |
| `install` | `section.sec.final#install` | template-slotted | head + CTAs, compact quote, chat terminal; Copy install copies the authored `/plugin` commands |
| `header` / `footer` | chrome | template-slotted | from the authored `/nav` and `/footer` documents |

Shared runtime: `scripts/stardust.js` (icons, brand mark, seed md5 ported from stardust.style
`seed.js`, the six mock templates). Content is generated, never retyped:
`stardust/deploy/build-content.mjs` (from the v3 content model); styles by
`stardust/deploy/build-styles.py` (from the v3 prototype's resolved CSS).

## Decisions and deviations (with reasons)

1. **One stylesheet, not per-block CSS.** The prototype's CSS is a single cascade with v1→v2→v3
   override layers; splitting it per block would reorder the cascade and break parity. It is lifted
   verbatim into `styles/styles.css` (in order), followed by a hand-maintained EDS adaptation layer.
   Block CSS files are stubs that point here. Regenerate with `python3 stardust/deploy/build-styles.py`.
2. **Block-name collisions.** EDS puts the block name on the block's own div; prototype classes that
   share a block name (`.quote`, `.step`, `.flow`) are pinned as `.quote:where(figure)` etc. — same
   specificity as the prototype, so the cascade order is preserved.
3. **Authored paragraphs in inline slots use `display: contents`.** Template slots that were `span`/
   `b` in the prototype receive the authored `<p>` (moved, EW1); `display: contents` makes its text
   join the slot so layout is byte-identical. The EW probe reports these as "height 0 → N" in edit
   mode — a measurement artifact; block heights do not change (Δh = 0).
4. **Cross-wrapper sibling rule.** The prototype's `.chapters .quote + .step-v2` is re-expressed as
   `.quote-wrapper + .step-wrapper .step-v2` (EDS wrappers are the siblings).
5. **Hero demo is presentational and lazily mounted.** It clones the step blocks' authored lines
   (instrumentation stripped, EW4). Only the playing stage keeps its mock mounted; the stage area's
   height is locked to the tallest mock so layout is unchanged. This took AI readability 96 → 100 %.
6. **Generated runtime text (allowlisted by rule, not by file — values change daily):** the seed
   hash line (stage), the Direct mock's date (step), the footer's md5 line, "Copied" (install).
7. **Anchor ids.** The pipeline auto-ids headings from text (`<h3>Redesign</h3>` → `#redesign`),
   colliding with the chapter anchor; `chapter-intro` clears other holders of its id.
8. **Chrome anchors carry classes** (`brand`, `nav-gh`, `nav-btn`) to reuse the prototype CSS; the
   link labels stay editable (declared `@ew-exempt` on the wrappers in header.js / footer.js).
9. **D15 🔴 justified false positive:** `<code>/stardust:extract &lt;url&gt;</code>` — `<url>` is
   the CLI placeholder authored exactly this way on stardust.style, not leaked markup. Not
   re-encoded to dodge the regex.
10. **D1/D3 🟡 justified:** stage, doors, chapter-intro, quote, flow are bespoke compositions
    (template-slotted) — prose-only rows are by design; showcase rows differ (head rows 1 cell, figure
    rows 2 cells: caption | picture).
11. **Fonts:** Inter (rsms) + Caveat (Google) self-hosted (SIL OFL); fallbacks metric-matched from
    the measured rendered-width ratio (Inter 90.06 %, Caveat 91.23 %) — `xAvgCharWidth` gave an
    implausible 145 % for Inter's variable build.
12. **`fstab.yaml`** is used although the boilerplate's AGENTS.md calls it retired — the eds-new-site
    procedure relies on it for the Code Sync bot's site config, and it produced the correct
    content source.

## For the next person

- Copy changes go in DA (da.live/#/paolomoz/stardust-site-3); the reskin's normalization ledger
  (`stardust/reskin/normalize/index-v3.mjs`) records user copy edits not yet on stardust.style
  (N9, N12–N15) — those are now real content on this site.
- Design changes: edit the renderer, re-render v3, re-run `build-styles.py`, re-run the pixel diff
  (`tools/proto-shot.mjs` + `tools/pixdiff.py`) at 1440 / 768 / 390.
- `npm i` prunes `--no-save` Playwright: run `npm i` first, then `npm i --no-save playwright`.

## Go-live configuration (2026-10-12, pre-cutover)

| Item | State |
|---|---|
| Production host | config service `cdn.json` → `{"prod":{"host":"stardust.style"}}` (host only — no push invalidation yet) |
| robots.txt | config service: `Allow: /` + `Sitemap: https://stardust.style/sitemap.xml`; served only when `X-Forwarded-Host` is set (aem.page/aem.live stay noindex) |
| Sitemap | default (no config): lists only `https://stardust.style/`; `/nav` and `/footer` carry `Robots: noindex` |
| Canonical / og:url | metadata `Canonical: https://stardust.style/` (also what the pipeline derives under XFH) |
| Redirects | DA sheet `/redirects`: `/docs → /` (carried from the current site), `/og/stardust.jpg → ` the rehosted share image |
| 404 | `404.html` in the new design (nebula hero, home + go-back, the missing path) |
| Repo | github.com/paolomoz/stardust-site-3 — public |

Verified against `main--stardust-site-3--paolomoz.aem.live` with `x-forwarded-host: stardust.style`:
200 + no `x-robots-tag` on `/`, canonical/og:url `https://stardust.style/`, robots.txt as above,
sitemap `<loc>https://stardust.style/</loc>` only, `/docs` 301 → `/`, unknown paths 404 with the new page.

Cutover (Cloudflare, owner): point the stardust.style worker's `ORIGIN_HOSTNAME` at
`main--stardust-site-3--paolomoz.aem.live` (worker must send `X-Forwarded-Host` and strip
`x-robots-tag` / `age` — the official adobe/aem-cloudflare-prod-worker does), route `stardust.style/*`.
For push invalidation add `type: cloudflare`, `plan`, `zoneId`, `apiToken` (Zone › Cache Purge) to
`cdn.json` prod.

## Cutover (2026-10-12)

Cloudflare worker `stardust-prod-worker` (routes `stardust.style/*`, `www.stardust.style/*`):
`ORIGIN_HOSTNAME` main--stardust-site-eds-2--paolomoz.aem.live → **main--stardust-site-3--paolomoz.aem.live**
(code and `PUSH_INVALIDATION` unchanged). Rollback = set it back. The worker's own redirects
(`/docs*`, `/aem*`, old media → `/og/stardust.jpg`) still run before the origin. Cache key follows
the origin URL, so no purge was needed. Verified on https://stardust.style: new page, canonical,
robots, sitemap, favicon, redirects, 404, render identical to aem.live.

## Post-cutover PSI hardening (2026-10-12)

PSI mobile on stardust.style scored 91: CLS 0.165 attributed to the demo stage (the stage area was
height-locked while the fallback font showed, then autoplay changed stages) and Speed Index 4.0 s
(the full 352 KB Inter arrived at ~4.6 s on PSI's network). Fixes:
- `fonts/inter-variable.woff2` subset to Latin + the site's glyphs → 107 KB (opsz + wght, all
  layout features); regenerate from the rsms original with the `pyftsubset` line in the commit.
- Demo: all mocks stay mounted until the `interVariable` face reports `loaded` (or 5 s), then the
  stage area is locked, hidden mocks released, autoplay started. Note `document.fonts.check()`
  returns true before fonts.css registers the face — the face status is checked instead.
Local Lighthouse (PSI's simulate mode) ×3 on the origin: 100 / CLS 0.009 / SI 1.1–1.5 s.
Cloudflare caches code for 4 h and has no purge credentials — code changes reach stardust.style
after the TTL or a manual "Purge Everything".

## 2026-12-11 — design context adopted (stardust `design/` folder, adobe/skills#856)

Token values now live in `design/tokens/` (DTCG 2025.10) and are generated into
`styles/tokens.css`, loaded by `head.html` before `styles.css` (`npm run tokens`; `npm run
lint:tokens` fails on a hand edit). `styles/styles.css` no longer declares custom properties: the
lifted short names were renamed to the token names (`--page` → `--color-bg`, `--s1` →
`--color-surface`, `--container` → `--max-width`, …) and colour literals equal to a token became
`var()`. `build-styles.py` is retired, so `styles.css` is maintained by hand. Block contracts are in
`design/components/`; the block header comments moved into their reference documents.

## 2026-12-15 — nebula redesign (variant C, "collapse") ported

**Source prototype:** `stardust/prototypes/index-C-proposed.html` (approved 2026-12-15; direction in
`stardust/direction.md`, design context in `design/`). Branch `nebula-redesign`; review page
`/drafts/nebula` on https://nebula-redesign--stardust-site-3--paolomoz.aem.page/.

| Gate | Result |
|---|---|
| Pixel diff vs prototype, local harness (full page, reduced motion, canvas not masked) | 1440: **0.002 %** · 768: **0.085 %** · 390: **0.000 %**; heights identical (8971 / 11490 / 13204) |
| Scroll story (motion on, 1440×900, nine offsets and back to 0) | measured state identical to the prototype at every step; 1280×720 fits, 1280×650 story off |
| Deployed branch preview (`/drafts/nebula` and `/`) | 17/17 blocks `loaded`, 1 `<h1>`, 0 page errors, 0 failed requests, no horizontal overflow at 1440 and 390, `.plain.html` 0 `about:error` |
| Experience Workspace (`ew-editability-probe`, local) | 157 authored, 156 editable, 0 dead, 0 duplicated, 1 exempt (door 2's "A", drawn once in the fork) |
| davids-model-lint | unchanged from `content/index.html` (1 🔴 D15 justified, 8 🟡) |
| Lint | stylelint, `lint:tokens`, `lint:design` pass; `lint:js` fails on `stardust/reskin/renderers/nebula.client.js` as it already did on `main` |

What changed in the code: `styles/tokens.css` regenerated; `styles/styles.css` carries the palette/role
changes and the variant C layer before the adaptation layer; `blocks/stage/story.js` (2D canvas, scroll
scrubbed, seeded dust) replaces `blocks/stage/nebula.js`; `stage.js` builds the story stage and holds
the demo on its first chapter until the story lands; `doors.js` renders the fork; `chapter-intro.js`
adds the aria-hidden fork echo; `scripts/stardust.js` shares the old/new page drawings and colours the
mark through classes; `scripts/scripts.js` sets `html.motion-ok`; `404.html` drops the nebula and
links `styles/tokens.css` (missing since 2026-12-11).

Decisions:
1. `story.js` is imported statically: the statement on the mosaic is the LCP element and a lazy import
   delayed it. Cost: about 26 KB unminified on phones, where only a still dust frame is drawn.
2. The story is off under 760px width, under 660px viewport height, with reduced motion, and without
   JavaScript; all four show the finished hero.
3. Content: the only authored change is the two chapter quotes moved to the end of their chapters
   (`content/drafts/nebula.html`). The code renders the current live shape too, so the live DA
   document can be edited before or after the merge.
4. Not measured on the deployed page yet: CLS, LCP, PSI, AI readability, Experience Workspace itself.

## 2026-12-16 — light design ported ("next": the dark opening hands over to the light page)

**Source prototype:** `stardust/prototypes/index-next-proposed.html` (approved 2026-12-16; brief
`stardust/prototypes/index-next-shape.md`; built by `stardust/.work/next/build.mjs` from
`../stardust-site-awwwards/x-structure-a/` and variant C's opening). Branch `after-collapse`.
Local only at the time of writing: nothing committed, pushed, previewed or published.

| Gate | Result |
|---|---|
| Pixel diff vs prototype, local harness (full page, reduced motion) | 1440: **0.045 %** · 768: **0.167 %** · 390: **0.098 %**; heights identical (9967 / 12076 / 12152). With the two showcase screenshots routed to the same files on both sides: 0.007 % / 0.010 % / 0.015 %. Also equal heights and ≤ 0.015 % at 1920, 1100, 1000 and 960 |
| Scroll story (motion on, 1440×900, 13 offsets and back to 0) | measured state identical to the prototype at every step (dark / cut / lit, header, demo opacity, both headline boxes, statement, demo running), document height 12667 on both; 1920×1080 identical; 1280×720 identical but for a 1px rounding of the headline's top after the hero unpins; 1280×650 and 390×844 story off, the light page directly |
| First paint (story module delayed 2 s, fonts 4 s) | 1440: dark from the first rendered frame (curtain, then the dark header and headline, the old page and statement when the module arrives); 390: light throughout; `#migrate`: light throughout, lands lit |
| Functional (1440) | 17/17 blocks `loaded`, 0 page errors, one `<h1>` in the accessibility tree, the dark twin absent from it; anchors from header, fork rows and footer land at 86px (header bottom 62px) without a dark frame; `#migrate` / `#install` on load land lit; demo six chapters + autoplay; Copy install → the two `/plugin` lines; tab order header → demo (focus in the demo ends the story); reload at the top opens dark, reload far down stays light; mobile menu at 390 |
| Experience Workspace (`ew-editability-probe --simulate-editor`, local) | 154 authored, 150 editable, 0 dead, 0 duplicated, 4 exempt (the A / B letters of both doors); edit-mode block Δh = 0 for every block |
| qa-gate | PASS (40 ok, 1 warn: cap-probe not installed, 0 fail) |
| davids-model-lint | unchanged (1 🔴 D15 justified, 8 🟡) |
| Lint | eslint clean on `blocks/` and `scripts/`; stylelint, `lint:tokens`, `lint:design` (0 errors) pass; `eslint .` still fails on `stardust/reskin/renderers/nebula.client.js` and `stardust/scripts/deploy/sanitise.js`, as on `main` |
| Lighthouse 13.8, local harness (simulate; not comparable with the deployed 96 / 2.2 s / 0.006) | mobile ×3: 100, LCP 1.4 s, CLS 0.001, TBT 0; desktop: 100, LCP 0.3 s, CLS 0; LCP element `<h1>` in both. CLS with the font delayed 1.5 s: 0.001 at 412×823, 0.0025 at 1440×900 (story on) |

The residual pixel diff is (a) the Frescopa screenshots (the media bus rendition against the
prototype's 900px files), (b) the lede's full stop, authored outside the `<strong>` and bold in the
prototype, (c) a 0.03px offset of the text after an authored `<br>` in a heading, (d) the "≤" of the
Replica mock, which is not in the Inter subset and comes from a different fallback face.

What changed in the code:
- `design/tokens/` → `styles/tokens.css`: the roles are the light page's (`bg` starlight, `band`
  pale, `fg` void, `on-dark`, `dots`), with `window-*` for the product windows and `night-*` for the
  dark opening; fluid type (`--heading-xxl`, `--heading-xl`, `--body-lg`); layout (`--max-width`
  1180, `--spacing-gutter`, `--rail`, `--col-copy`, `--col-mock`, `--section-gap`, `--nav-*`,
  `--anchor-offset`, `--night-*`). Dust-lane, steel-light, the handwritten face and the old motion
  tokens are gone.
- `styles/styles.css` rewritten: the light page's cascade (the prototype's override layers folded
  in, unused rules left out), the dark opening under `html.story-on`, then the adaptation layer.
- Every block renders the prototype's DOM from the same authored rows. `stage.js` builds the light
  hero, the demo and (only where the story plays) the dark twin; `story.js` is the prototype's
  `story-next.js`; `chapter-intro.js` lays out its section (opener and steps on the route line,
  the flow rows and the quote after them); `step.js` carries the square assembly; `header.js` the
  mobile menu and the twin's links.
- `scripts/scripts.js`: `decorateButtons()` removed (links are styled by their slot and look the
  same in the editor), `/#id` links resolve in place, the scroll offset is kept for a reload.
  `scripts/stardust.js`: the old/new page drawings removed, slot helpers added.
- `head.html`: one inline script sets `html.story-on` / `story-wait` before first paint.
- Caveat is no longer used: `fonts/caveat-*.woff2` deleted, `styles/fonts.css` loads Inter only.
- `404.html`: the light hero band with the home page's heading pattern.

Decisions (they extend 1–12 above; 1–4 and 8 hold as written):
13. **Class names are the prototype's** (the donor build's `c-heading`, `card-directory-sp`,
    `tb-dotteds`, …), so its rules apply as written. Collisions: the prototype's `.block` is `.blk`
    (EDS puts `block` on every block), its `#header` / `#content` / `#sotd` are `body > header` /
    `main` / `.content-header`, its section class `showcase` is `showcase-sec`; `.step` is the step
    block itself, which is the prototype's grid.
14. **No class on an authored element in `main`.** Buttons and links are named by their slot
    (`.col-bt a`, `.card-recommendation__cta a`, `.step__link a`), arrows are drawn in CSS
    (`::before` / `::after` masks), so nothing is added inside an authored link and the editor shows
    the same thing (probe: block Δh = 0). This replaced `decorateButtons()` and the EW3 repaint rules.
15. **Authored line breaks in headings stay in the document and are not displayed.** The design sets
    headings as one balanced sentence; `softBreaks()` puts a space before each `<br>`, CSS hides it.
16. **The flow block is displayed after the steps** although it is authored before them:
    `chapter-intro` moves the block wrappers of its section (whole) into the route layout.
17. **The dark opening is appended to `<body>`**, not kept in the block: a sticky ancestor would
    trap its `z-index` under the header. It exists only where the story plays (no hidden twin text
    on phones), is `aria-hidden`, and its links have `tabindex="-1"`.
18. **First paint is decided in `head.html`**, on `readystatechange` (the body is parsed, the
    render-blocking stylesheets are still loading): `story-on` only for a page with a stage block,
    so other pages never go dark. A curtain on the root keeps the page dark until the block has put
    the layer up; `scripts.js` drops `story-on` if the first section did not. `story-wait` (a hash,
    or a reload more than 1.5 viewport heights down) keeps the layer hidden until the sections have
    loaded and the story has read the scroll position; the prototype's own rule (first frame) would
    show a dark frame here, because sections load one after the other.
19. **`story.js` is imported on demand** (decision 1 of 2026-12-15 reversed): the LCP element is now
    the light headline, built by `stage.js`, so nothing visible waits for the module, and phones
    never fetch it. The travel is reserved in CSS (`.story-track::after`), so its arrival moves
    nothing.
20. **Fallback faces re-measured.** The light design sets small bold text in the first viewport;
    with the old single face (Arial at 90.06 %, right for the 72px headline only) the swap shifted it
    (CLS 0.047 on a phone). Now Arial 106 % up to weight 500, Arial Bold 95.5 % from 600, and the old
    face kept as `interVariable Display Fallback` for the dark headline.
21. **Reload returns to where the visitor was.** `scripts.js` stores the scroll offset on `pagehide`
    and restores it after the sections have loaded (the browser's own restoration stops wherever
    the page ended while loading).
22. **Content: no change needed.** The live document renders the new design. Not displayed any
    more, and safe to delete in DA when convenient: the `A` / `B` paragraphs of the two doors
    (`@ew-exempt`), the fifth section of `/footer` (the wordmark). The footer's generated md5 line
    is gone with the design; the seed hash is generated in the dark opening only.

How to regenerate and verify:
- Tokens: edit `design/tokens/tokens.json`, `npm run tokens`, `npm run lint`.
- Serve: `aem up --no-open --no-livereload --port 3221 --html-folder content`, then
  `node stardust/.work/deploy2/qa/harness.mjs` (builds `stardust/.work/deploy2/harness/index.html`
  from `content/index.html` and mirrors `head.html`'s token link and first-paint script) and open
  http://localhost:3221/stardust/.work/deploy2/harness/index.html.
- QA scripts in `stardust/.work/deploy2/qa/`: `full.mjs` + `diff.py` (pixel diff; `SAMEIMG=1` routes
  the showcase images to the prototype's files), `story.mjs` + `sheet.py`, `paint.mjs` (first
  paint under throttle, frames through CDP because `page.screenshot` waits for fonts), `func.mjs`,
  `cls.mjs`, `fontratio.mjs`, `shot404.mjs`.
- Not measured on a deployed page: CLS, LCP, PSI, AI readability, Experience Workspace itself,
  Safari and Firefox (the story needs `clip-path: path()`: Safari 13.1 / Firefox 97).
