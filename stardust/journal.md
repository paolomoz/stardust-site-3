# Journal — stardust.style redesign

Chronological log of every prompt execution. Most recent at the bottom.
See `skills/stardust/reference/journal-format.md` for entry format.

---

## 2026-12-15T12:26:53Z — extract, intent, prototype (plan, render, critique, audit, adapt) — nebula redesign from the 1.0.0 picture

**Prompt:** Redesign stardust.style with stardust, starting from the owner's Stardust 1.0.0 release picture (`4-nebula.png`) and its colour palette.

**Decisions:**
- Flow switched from `reskin` to `redesign` (MODE SWITCH in `direction.md`); work is on branch `nebula-redesign`, uncommitted.
- Read "new look" as surface only: ia-fidelity verbatim, type/layout/copy inherited. Not asked as a question.
- Palette sampled from the picture and ramped by role (void, starlight, star gold, ion teal, nebula violet, ember, dust lane); every text pair AA.
- The light cream band became a dark umber dust-lane band.
- The hero keeps its WebGL nebula (captured signature), recoloured: violet left, teal right, gold on cloud edges facing the headline, square stars, page-fragment dust, void scrim behind the copy.
- Render base: `stardust/reskin/pages/index-v3.html`, transformed by `stardust/.work/prototype/build.py`; the install session text follows the live capture.
- Plan and page brief were shown in the conversation, not confirmed with "go"; the prototype waits for the owner's review. Not approved.

**Artifacts touched:**
- stardust/current/ — created (extract: 1 page, brand surface, brand-review.html, current design context)
- design/tokens/tokens.json, design/DESIGN.md, design/PRODUCT.md, .impeccable/design.json — updated (target design context)
- stardust/direction.md, stardust/direction.json — created
- stardust/prototypes/index-shape.md, index-proposed.html, assets/fonts/ — created
- stardust/state.json, stardust/status.jsonl — updated (index: prototyped)
- package.json, package-lock.json — updated (playwright, pixelmatch, pngjs, cheerio as devDependencies)

**Named deviations:** the proposed file is produced by a build script over the approved page instead of a from-scratch craft render (recorded here and in the file's provenance): under verbatim fidelity the approved page already carries every mock and script.

**Findings worth flagging:**
- `styles/tokens.css` and the EDS code still carry the old palette: `npm run lint:tokens` fails on this branch until deploy regenerates it. The live site is untouched.
- The live hero's nebula colours are hard-wired in `blocks/stage/nebula.js`; the prototype reads them from the `:root` tokens instead. Port that at deploy.
- Review items inherited from the live page and left alone: mobile seed line wraps with a dangling dot, mobile demo tabs clip without a scroll cue, last install transcript line cut by the composer, three labels for one install action.
- Not checked: header CTA hover/focus capture, demo chapters 2–6 in the new palette, footer wordmark hover colours.
- The favicon inlined in the prototype is the captured one (old coral core); the page mark now has a halo core.

**Open questions:**
- Is the umber band right, or should the "Two ways in" section sit on void like the rest?
- Should the mark's core change from coral to halo site-wide (favicon, og image)?

**Next:** owner reviews `stardust/prototypes/index-proposed.html`; on approval, port to the EDS code (tokens.css, nebula.js, band CSS) and deploy through a PR.

---

## 2026-12-15T13:18:18Z — intent, prototype render — three directions (A, B, C) with the palette pinned

**Prompt:** The palette is fine; explore new design directions. Follow the proposed three steps with directions A, B and C.

**Decisions:**
- Re-directed: ia-fidelity `reimagined`, palette and copy pinned, three role-differentiated variants (prior direction kept under History in `direction.md`).
- A = the existing full prototype (not flagged stale: unchanged by the re-direction). B "the star" and C "collapse" rendered as partial pages (header, hero, two ways in, Redesign intro + Extract step, minimal footer), each by its own agent through impeccable.
- B: Jost (self-hosted) for display capitals, 88px square module, the mark as the hero's layout, radii 2/0. C: pinned scroll story (old page → fragments → star → demo), bespoke motion register `collapse`, fork layout for "Two ways in".
- Gallery defaults to one variant at full width (keys 1/2/3), with an overview and a phone-width toggle.

**Artifacts touched:**
- stardust/direction.md, stardust/state.json — updated
- stardust/candidates/A|B|C/ (design/, direction.json) — created
- stardust/prototypes/index-B-proposed.html, index-B-shape.md, index-C-proposed.html, index-C-shape.md, variants.html, assets/fonts/jost-*.woff2 — created

**Findings worth flagging:**
- Real Chrome launch through `browser.mjs` (mode chrome) started timing out mid-session; captures after that used bundled Chromium (mode plain), so B, C and the gallery were not seen with WebGL/real GPU.
- B and C had no independent design review; each was checked by its builder and by a contact sheet.
- B changes more tokens than font and radii (max width 1144, heading sizes 84/44/36, module 88). C's first screen shows the old page; the product arrives after about three screens of scroll.
- Partial pages: "Migrate" and "Install Stardust" links have no target in B and C.

**Open questions:**
- Which direction (or mix) goes to a full page?

**Next:** owner compares in `stardust/prototypes/variants.html` and picks; then full page + quality gates for the choice.

---

## 2026-12-15T15:17:57Z — approval, deploy — variant C approved and ported to the EDS code

**Prompt:** Ship variant C (after choosing the Squares old page, moving the lede onto the mosaic under a veil, speeding and brightening the dust, completing the page); deploy it as an EDS page.

**Decisions:**
- Variant C approved by the owner; `design/` and `stardust/direction.json` are now C's.
- Deploy on the current repo (branch `nebula-redesign`, PR), not a new repo; content for review at the draft path `/drafts/nebula` so the live page's document is untouched. The new code also renders the live content shape.
- Port is a delta on the existing conversion (one stylesheet, template-slotted blocks): `blocks/stage/story.js` replaces the WebGL nebula; doors become the fork; chapter-intro gets the fork echo.

**Artifacts touched:**
- styles/tokens.css, styles/styles.css, blocks/stage/*, blocks/doors/doors.js, blocks/chapter-intro/chapter-intro.js, scripts/stardust.js, scripts/scripts.js, 404.html, favicon.svg — updated
- content/drafts/nebula.html — created (quotes moved to the end of their chapters; otherwise identical to content/index.html)
- design/ (from stardust/candidates/C), design/components/ stage, doors, chapter-intro, quote — updated

**Findings worth flagging:**
- Local parity with the prototype (reduced motion, full page): 1440 0.002 %, 768 0.085 %, 390 0.000 %, heights equal; story states equal at every sampled offset.
- CI (`npm run lint`) was already red on every branch: `stardust/reskin/renderers/nebula.client.js` fails eslint. Not fixed here.
- The 404 page had been missing `styles/tokens.css` since 2026-12-11; fixed with the port.
- Copy install copies four lines (stardust + impeccable), as authored.

**Open questions:**
- At merge, move the two quotes in the live DA document (or keep them under the intros; the code renders both).

**Next:** review the branch preview; merge the PR to go live; Cloudflare caches code for 4 h.

---

## 2026-12-15T20:15:27Z — deploy — nebula redesign published (origin live; CDN purge pending)

**Prompt:** Go live with the revised copy draft, repoint the og image URL, proceed.

**Decisions:**
- Published `/drafts/nebula-copy` content as the home page; share image is the 1.0.0 nebula picture at 1200×630; `/og/stardust.jpg` redirects to it.
- Anchors jump instead of smooth-scrolling; the story takes scroll jumps at once.
- No impeccable mentions on the page (owner: a soft dependency surfaced by the agent).

**Artifacts touched:**
- main (PR 1 merged), DA `/index`, `/redirects.json`, DA media `media/og/stardust-nebula.jpg` — published
- content/index.html, content/redirects.json, stardust/backups/ — updated / created

**Findings worth flagging:**
- Cloudflare serves a mix of old and new objects until each expires (4 h) or the zone is purged; the agent has no purge access.

**Open questions:**
- Structural proposals from the copy audit (third route, the other skills, release line, requirements row) are not built.

**Next:** purge the Cloudflare cache, then check stardust.style in a browser.
## 2026-12-16T13:14:01Z — prototype, deploy — after-collapse design: the whole page comes back redesigned

**Prompt:** After the old site collapses into the star, bring back the whole page in a new design, not just the mock. Explore directions, then ship the chosen one.

**Decisions:**
- Explored three own directions (first light, full spectrum, the star stays) and a synthesis (lit, square, in colour): `stardust/prototypes/after-*.html`, comparison in `after-collapse.html`.
- Ran a faithful-donor build with awwwards.com as donor (outside this repo, `~/stardust/2026-12/stardust-site-awwwards/`), then three variants each changing three axes of it (surface, voice, structure). The owner chose the structure variant, contained layout, with fixes (logo chip, sentence-case headlines, raised demo contrast, no sticky mocks, no floating menu).
- The owner chose to ship that design as is, knowing it derives from the awwwards copy (the agent recommended moving shape and borrowed details further first; recorded here as the owner's call).
- Hand-over: the star ignites and light spreads in square cells, cutting a dark layer away from the light page; where the story is off, the light page shows directly.
- Combined prototype `stardust/prototypes/index-next-proposed.html` approved for deploy; ported to the site code with no content change.

**Artifacts touched:**
- stardust/prototypes/after-*.html, after-collapse.html, index-next-proposed.html, index-next-shape.md, assets/media/ — created
- design/ (tokens, DESIGN.md, PRODUCT.md, components), styles/, blocks/*, scripts/, head.html, 404.html, fonts/ (Caveat removed) — updated
- stardust/eds-conversion-log.md — dated entry for the port

**Findings worth flagging:**
- Local parity with the prototype: 0.045 % / 0.167 % / 0.098 % at 1440 / 768 / 390 (0.007–0.015 % with the same showcase images), equal heights; story state identical at 14 offsets.
- First paint depends on an inline script in head.html that sets the story state before paint.
- Three authored things are no longer displayed (the doors' A/B letters, the footer wordmark section, the footer md5 line).

**Open questions:**
- Browsers other than Chromium are untested.

**Next:** push the branch, check the preview, open the PR; merge on the owner's go-ahead.

---
