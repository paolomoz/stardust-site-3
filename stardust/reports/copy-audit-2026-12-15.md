# Copy audit: stardust.style home (content/drafts/nebula.html) against Stardust v1.0.0

Date: 2026-12-15. Ground truth: `/tmp/stardust-src-latest/plugins/stardust/` (plugin.json version 1.0.0).
Paths below are relative to that folder unless they start with `repo README` (`/tmp/stardust-src-latest/README.md`).
Where README and a SKILL.md disagree, the SKILL.md and its reference files win; this happened once (claim 43).

Result: 62 claims checked. 47 accurate, 15 not accurate (4 inaccurate, 2 outdated, 7 imprecise, 2 cannot verify).
Revised copy: `content/drafts/nebula-copy.html` (21 text replacements, markup tag sequence identical to nebula.html, checked by `apply.py`).

## 1. Claims

Verdicts: A accurate, I inaccurate, O outdated, P imprecise, CV cannot verify from the source.

### Hero and metadata

| # | Claim on the page | Verdict | Evidence | Corrected fact |
|---|---|---|---|---|
| 1 | "Takes a website & brings it back, redesigned, fixed, migrated. Or all three." | A | README.md:3 "Modernise an existing website, with or without a redesign, and ship it"; README.md:13-23 (performance, SEO, accessibility = "fixed") | |
| 2 | Seed line: md5 of a name and today's date gives the seed ("yours alone, today only") | A | skills/stardust/reference/divergence-toolkit.md:282 "concatenate `brand.name + ISO-date (YYYY-MM-DD)`, compute an MD5 hash" | See under-played 2: the source calls the seed the fallback |
| 3 | The hash shown at runtime is md5("brand" · date) with a " · " separator | P | divergence-toolkit.md:282: plain concatenation, no separator | Code, not copy (scripts/stardust.js `seedHash`). A reader who runs name+date through MD5 gets a different hash. Reported, not changed |
| 4 | Metadata: "AI skills from Adobe. Open source, Apache 2.0." | A | plugin.json `author.name: Adobe`, `license: Apache-2.0`; README.md:283-285 | |

### Two ways in (doors)

| # | Claim | Verdict | Evidence | Corrected fact |
|---|---|---|---|---|
| 5 | "Say what you want in a sentence and the master skill picks the route." | A | skills/stardust/SKILL.md:137-145 (freeform phrase = redesign intent; migration asks pick one of two flows), :150 | |
| 6 | Redesign route: `extract → direct → prototype → migrate` | A | README.md:187-188; skills/stardust/SKILL.md:3 | |
| 7 | "New design on the site you have." | A | skills/direct/SKILL.md:12-16 | |
| 8 | Shortcut `/stardust:uplift <url>` | A | skills/uplift/SKILL.md:44 `<URL>` required | |
| 9 | "one URL, three pitch variants, one cinematic" | A | skills/uplift/SKILL.md:12, :27-29; README.md:185-186 | |
| 10 | Migrate route: `replica → deploy → rollout` | P | README.md:135 "Keep the design: `replica` → `migrate` → `deploy` / `rollout`"; skills/replica/SKILL.md:249 "migrate → deploy → rollout" | `replica → migrate → deploy → rollout`. migrate clones the pages beyond the archetypes |
| 11 | "Same design, new platform." | A | skills/replica/SKILL.md:12 | |
| 12 | Shortcut `/stardust:replica <url>` runs the route | A | skills/replica/SKILL.md:28, :82-83 (phases 1 and 5 delegate to extract and to migrate/deploy/rollout) | |
| 13 | There are two ways in | P | README.md:121-134 frames the fork as two migration flows (keep the design, redesign on the way); README.md:179-188 lists four more entry points (audit, reskin, uplift, static redesign) | The page's Redesign door is the "static redesign, no platform change" entry. The redesign-then-deliver flow, reskin and audit are not on the page. Structural proposals 1 and 2 |

### Redesign chapter

| # | Claim | Verdict | Evidence | Corrected fact |
|---|---|---|---|---|
| 14 | "Three skills, three steps." | P | The route on the same page has four; skills/stardust/SKILL.md:3 "four-phase pipeline" | Three skills set the design, migrate is the fourth |
| 15 | "Each writes its files and the next one reads them." | A | skills/prototype/SKILL.md:19-23; skills/direct/SKILL.md:54-58 | |
| 16 | `/stardust:extract <url>` | A | skills/extract/SKILL.md:3, :23 | |
| 17 | "renders each page in a real browser" / "Real browser render, not view-source" | A | skills/extract/SKILL.md:140-141, :150-155 (`renderedBy: "playwright"`) | |
| 18 | Writes down palette, type scale, motifs, voice | A | skills/extract/SKILL.md:186-190; reference/brand-surface.md:272 `scaleRatio` | |
| 19 | "every block of copy" / "Every line of copy, counted" | A | skills/extract/SKILL.md:92-93 "the verbatim source of every string" (replica); reference/current-state-schema.md:63, :139 `wordCount` | |
| 20 | "Five pages by default, the whole site on request." | A | skills/extract/SKILL.md:26-29 "default 5-page cap", `--all` | |
| 21 | "It invents nothing at this stage." | A | skills/extract/SKILL.md:17-19, :196 "Do not invent values" | |
| 22 | "PRODUCT.md and DESIGN.md as output" | P | skills/extract/SKILL.md:199-215: written to `stardust/current/design/` with tokens and `context.json` | Output is a design context folder: tokens, DESIGN.md, PRODUCT.md in `stardust/current/design/` |
| 23 | Extract mock: "5 pages", "1.25 scale", brand-surface chips | A (illustrative) | default cap 5; `scaleRatio: 1.25` is the schema's own example | |
| 24 | `/stardust:direct` | A | skills/direct/SKILL.md:3, :24-26 (phrase optional, asked for if omitted) | |
| 25 | "keeps your palette and fonts unless you ask for a rebrand" / "Brand-faithful by default, rebrand on request" | A | skills/direct/SKILL.md:32-36, :145-148; reference/phase-2-divergence-inputs.md:15-29 (default when the captured signal is strong) | |
| 26 | "researches references when it can" / "References first, seed for the rest" | A | skills/stardust/reference/reference-research.md:17-18, :24-41; divergence-toolkit.md:229-236 | Nuance: the research map names default and anchor modes (reference-research.md:127); under brand-faithful mode decade, craft and register are still rolled (phase-2-divergence-inputs.md:92-96) |
| 27 | "writes the target spec and its reasoning" | P | skills/direct/SKILL.md:12-16, :239-243 | The spec is the folder `design/` (tokens, DESIGN.md, PRODUCT.md, context.json); the reasoning is `stardust/direction.md` |
| 28 | Direct mock: md5("example.com" · today) | P | divergence-toolkit.md:282 `brand.name`, not the domain | Brand name |
| 29 | Direct mock: byte a3 → decade 1970s, f7 → craft letterpress | I | divergence-toolkit.md:250-256, :284-285: `byte % len(list)`. 0xa3 % 10 = 3 → 1960s. 0xf7 % 18 = 13 → Folded-paper ephemera | A hash whose bytes give the shown values: a4 (164 % 10 = 4 → 1970s), fc (252 % 18 = 0 → Letterpress) |
| 30 | Direct mock: c9 → register "editorial" | I | divergence-toolkit.md:259-263: "editorial" is not in the Cultural register list (17 entries). 0xc9 % 17 = 14 → Travel agency brochure | cd (205 % 17 = 1) → Memoir |
| 31 | Direct mock: ground "inherited" | A | phase-2-divergence-inputs.md:110 "ground-family inherited", :206-217 | |
| 32 | "Decade, craft, register from the roll" | A | phase-2-divergence-inputs.md:105-109 | |
| 33 | `/stardust:prototype` | A | skills/prototype/SKILL.md:3, :29-30 (slug optional) | |
| 34 | "Before and after, side by side." / "puts it next to the capture" / mock tabs Before, After | O | skills/prototype/reference/proposed-file-shell.md:9-13 "There is no per-page before/after viewer... comparing to the current page happens by switching browser tabs"; reference/phase-4-and-5-iterate-and-approve.md:7-9 "the per-page before/after viewer was dropped" | One file, `stardust/prototypes/<slug>-proposed.html`, opened beside the live page |
| 35 | "renders one page of the redesign as a single HTML file" | A | skills/prototype/SKILL.md:12-15 | |
| 36 | "impeccable's craft loop: critique, audit, adapt to six viewports, check the motion" | A | reference/phase-2-5-to-2-8-quality-gates.md:5-20 (1920 / 1440 / 1280 / 800 / 414 / 375) | |
| 37 | "It rejects template-looking output." | A | README.md:17; skills/prototype/SKILL.md "anti-template" references | |
| 38 | "You pick, annotate, and re-run." | CV | reference/phase-4-and-5-iterate-and-approve.md:33-63: iteration is a refinement phrase in chat or a direct impeccable command; no annotation step in stardust | Ask for changes in chat; the gates run again |
| 39 | "Optional cinematic motion register" | A | skills/prototype/SKILL.md `--cinematic` | |
| 40 | "Approve it, and migrate carries the design to every page as static HTML." | A | skills/migrate/SKILL.md:12-16; phase-4-and-5:74-77 (approval explicit) | |

### Showcase and quotes (evidence, not product claims)

| # | Claim | Verdict | Evidence | Note |
|---|---|---|---|---|
| 41 | "Redesigned with extract, direct, prototype." | A (no contradiction) | consistent with the route | |
| 42 | "How it was made" links to the plugin README | CV | README.md has no mention of Frescopa (no hit in the whole tree) | The link works but does not explain this showcase. Either relabel ("README on GitHub") or point it at a page that does. Not changed |
| – | Three quotes | not verified | none contradicts the product | Unchanged |

### Migrate chapter

| # | Claim | Verdict | Evidence | Corrected fact |
|---|---|---|---|---|
| 43 | "Replica rebuilds it as clean HTML and proves the match." | A | skills/replica/SKILL.md:21-24 | |
| 44 | "Deploy and rollout carry it to AEM Edge Delivery, one page first, then the whole site." | A | README.md:131; skills/rollout/SKILL.md:12-14 | |
| 45 | "with in-place authoring, drafts, translations and scheduled releases" | CV | In-place authoring: skills/deploy/SKILL.md:108 (Experience Workspace editability). Language trees: skills/rollout/SKILL.md:226-229. Drafts and scheduled releases: nothing in the source | These are Edge Delivery / Document Authoring features, not Stardust's. Left as is; confirm against the platform docs |
| 46 | Flow: "Static HTML: every page, tokens, provenance · any host" | A | skills/migrate/SKILL.md:12-22; README.md:23; skills/stardust/SKILL.md:230-235 | |
| 47 | Flow: "stardust:deploy: one page → EDS blocks + authorable content" | A | skills/stardust/SKILL.md:128; README.md:76-78 | |
| 48 | Flow: "AEM Edge Delivery: rollout the site · qa the live pages" | A | README.md:131 | |
| 49 | "recreates one page per template as clean HTML and CSS, never a DOM copy" | A | skills/replica/SKILL.md:21-24, :139 | |
| 50 | "gates each one against the original at two breakpoints: structure, visuals, a stitched pixel diff" | A | skills/replica/SKILL.md:29 "default `1440,360`", :3 | |
| 51 | Replica mock: "diff < 2% ✓" | I | skills/replica/SKILL.md:205-206 "pixel aligned ≤ 10 %"; reference/source-fidelity-gate.md:91-93 "10% is the ship bar"; :99 the 2% bar is the header and footer crop only | Page pass bar: pixel diff ≤ 10%. Header and footer bands: ≤ 2% each |
| 52 | "The only design changes allowed are the ones you list." | A | skills/replica/SKILL.md:120-125 (inconsistency register) | |
| 53 | "Then migrate clones the rest of the pages." | A | skills/replica/SKILL.md:256-261 | |
| 54 | "turns each section into an Edge Delivery block" / "Each section becomes one block" | P | README.md:78 and the deploy description say so; skills/deploy/SKILL.md:48-53 overrides: "One distinct visual PATTERN = one EDS block, and a section with NO pattern is NOT a block at all"; same-pattern sections share one block with variants. SKILL.md wins over README | One block per distinct pattern; plain prose stays default content |
| 55 | "It writes both through the Document Authoring API" | I | skills/deploy/reference/da-source-api.md:11 "Code: `git push` the branch → AEM Code Sync builds it"; :14 content: DA Source API | Block code goes through git, content through the DA API |
| 56 | "previews, publishes, then reads the live page back and checks it. A page counts as deployed only when that check passes." | A | da-source-api.md:22 "Per-page atomic delivery contract" | |
| 57 | "Copy stays editable in Document Authoring" | A | skills/deploy/SKILL.md:108, :139 | |
| 58 | "Internal links rewritten to the new origin" | A | da-source-api.md:24 | |
| 59 | "Rollout runs deploy across the migrated tree... ledger... shares blocks... sitemap and redirects... audits every link" | A | skills/rollout/SKILL.md:12-14, :67-76, :182-203, :257-273 | |
| 60 | Rollout mock: file `stardust/rollout/ledger.json`; statuses delivered / deploying / pending | O / P | skills/rollout/reference/coverage-model.md:6-17: the page ledger is `stardust/rollout/coverage/pages.json`; no `ledger.json` anywhere. Statuses (:29-50): content-pending, pending, converting, deployed, verified, failed, stale | Path fixed. Status words kept: the mock template colours by the words "deliver" and "deploy" (scripts/stardust.js `rollout`), so the real vocabulary needs a code change. Structural proposal 5 |
| 61 | "qa sweeps the live site and reports what it finds. It never edits." | A | skills/qa/SKILL.md:10-13 | |

### Install

| # | Claim | Verdict | Evidence | Corrected fact |
|---|---|---|---|---|
| 62 | The four `/plugin` commands (adobe/skills, stardust@adobe-skills, pbakaus/impeccable, impeccable@impeccable) | A | README.md:209-214, identical | |
| 63 | `/stardust make example.com feel like a magazine, keep our type` | P | skills/stardust/SKILL.md:110-112 "Claude Code namespaces plugin skills as `stardust:<name>`"; the master skill's name is `stardust` | `/stardust:stardust <phrase>` in Claude Code, bare `stardust` in Copilot (README.md:226-228). Changed; see "unsure" |
| 64 | Session order: reads the site, rolls the seed, then "plan written to stardust/direction.md · confirm to run" | I | skills/stardust/SKILL.md:142-145 "Do not execute any impeccable or stardust command before showing the resolved plan"; reference/intent-reasoning.md:79-103 (plan shown in chat, "Reply go"), :113-115 (direction.md is appended after the run); skills/direct/SKILL.md:142 (seed resolved after the plan is confirmed) | Plan first, in chat. Then the run. direction.md holds the reasoning trace afterwards. Only hands-off mode records the plan in direction.md instead of waiting |
| 65 | "Stardust is a set of AI skills." | A | plugin.json; 16 skills | Requirements missing, see Missing 3 |
| 66 | Footer: "Open Source · Apache 2.0", "AI skills from Adobe" | A | plugin.json; README.md:285; repo README:142 | |
| 67 | GitHub links: `plugins/stardust`, `#readme`, `skills/extract`, `direct`, `prototype`, `replica`, `deploy`, `rollout` | A | all eight paths exist in the tree | |

(The table has 67 rows because some of the 62 claims are split across mock and body; the counts above use the 62 distinct claims.)

## 2. Missing

1. **Ten of sixteen skills are never named as skills.** reskin, audit, spec, dynamics, diff, prepare-migration have no mention; qa and migrate appear only inside other steps' copy; the master skill is unnamed. README.md:38-101 lists all sixteen. reskin (README.md:182-184, content stays, design from another site, prototypes or a Figma file) and audit (README.md:181, scorecard from one URL) are the two with their own entry point.
2. **Redesign and migrate in one run.** README.md:128-134, :166-177: "Redesign on the way: `prepare-migration` → `migrate` → `deploy` / `rollout`". The page treats redesign as ending in static HTML and migration as design-kept. Partly fixed in the Prototype body ("Deploy and rollout take it to Edge Delivery from there").
3. **Requirements and supported agents.** README.md:202-205 (Claude Code and GitHub Copilot install from the marketplace), :230-254 (other agents through `npx skills add`), :256-261 (Node 22 or later, Playwright with Chromium), :265 "Stardust requires impeccable and has no fallback". The page showed the impeccable install but never said why, and named no agent. Fixed in the install lede.
4. **The 1.0.0 release.** CHANGELOG.md:3-13; README.md:275-281: in production use, version follows the skills' contracts from 1.0.0. Not on the page.
5. **Hands-off mode.** README.md:190-198; skills/stardust/SKILL.md:171-199: `--hands-off` runs the whole chain without approval pauses, quality gates unchanged.
6. **The gates as a set.** skills/stardust/SKILL.md:196-199 names them: provenance validation, the validation loop, fidelity gates, delivery gates, rollout's optimize gate. The page shows the replica gate and the deploy check, not that every phase has one.
7. **What gets measured besides design.** README.md:13-23 leads with seven dimensions: design, performance, SEO and technical, AI-search visibility, accessibility, content fidelity, platform. The page says "fixed" once and never says what.
8. **The `design/` folder.** skills/stardust/SKILL.md:218-221: target design context at the project root, current one in `stardust/current/design/`. Replica leaves it behind too, so new pages can be built on the same system (README.md:137-141). Fixed for Extract and Direct.
9. **Experience Workspace editability and David's Model** are deploy gates (README.md:78-81). The page says "authorable", not that it is checked.
10. **Dynamic features.** README.md:89-92: forms, search, modals, APIs get a disposition before import in both migration flows. Not on the page.

## 3. Under-played, and over-played

1. **Under-played: the second half of the product.** README.md:5-8 "It started as a redesign tool and still puts design first, but design is one of several things a modern site needs." The headline and hero are redesign-first; migration quality (performance, SEO, accessibility, AI readability ≥ 98 on the published page, da-source-api.md:22) is carried by the single word "fixed".
2. **Over-played: the seed.** It is in the hero, the Direct mock, a list item, the install session and the footer ("brief + seed = star"). The source: "The deterministic seed roll ... remains the documented fallback; it is no longer the default path" (reference-research.md:17-18), and by default palette and type are pinned and never rolled. The copy is accurate ("References first, seed for the rest"), the weight is not.
3. **Under-played: migrate.** It is the step that produces the deployable site in both routes (README.md:59-61) and has no step of its own; it was missing from the migrate route.
4. **Under-played: rollout's own quality work.** Full-site verify, the optimize gate (accessibility, SEO, AI search), AEM autofixes, report and dashboard (skills/rollout/SKILL.md:231-347). The page gives rollout a ledger and hands quality to qa.
5. **Under-played: the measured gate.** The replica gate has eight pass conditions (skills/replica/SKILL.md:204-208) plus interaction parity and a final run against the published origin. The page shows three ticks.
6. **Over-played: uplift and replica as "shortcuts" of equal standing.** uplift is a presales tool (one page, three pitch variants); replica is the full production flow. Same label on both doors.

## 4. Structural proposals (not in the file)

1. **A third door, "Redesign and migrate".** Sub-line: "New design, new platform." Route: `prepare-migration → migrate → deploy → rollout`. Note: "one crawl, page types confirmed, one prototype per type". Needs the doors layout to take three rows and a heading change ("Three ways in.").
2. **A row of the other skills** after the migrate chapter. Heading: "The rest of the kit." Items: "audit. One URL in, a scored report out: design, SEO, AI-search visibility, Core Web Vitals." / "reskin. Your content, another design: a live site, local prototypes or a Figma file." / "spec. The site measured before a migration: pages, redirects, blocks, open decisions." / "qa. A read-only sweep of the live site. It reports and never fixes." / "diff. Prototype against build, pixels and structure." / "dynamics. Forms, search, modals and APIs, each with a decision before import."
3. **A release line** in the hero or the install head: "1.0.0. In production use. From here a breaking change to a skill's contract is a major release."
4. **A requirements row in the install block**, under the terminal: "Needs: impeccable, Node 22 or later, Playwright with Chromium. Runs in: Claude Code, GitHub Copilot CLI. Other agents: `npx skills add adobe/skills`." Today this is squeezed into the lede.
5. **Rollout mock statuses (code change).** Let the template map `verified` and `deployed` to done, `converting` to running, the rest to waiting, then author the rows with the real words and the header "verified 112 / 134".
6. **A migrate step** between Prototype and the quote, and a hands-off line in the migrate chapter intro: "Add `--hands-off` and the chain runs without approval pauses. The gates still have to pass." Adding a step changes the hero demo, so it is a proposal.
7. **Seed hash separator (code).** Drop the " · " inside the md5 input so the hero hash reproduces with any MD5 tool, as the source promises (divergence-toolkit.md:289).
8. **"How it was made"** needs a real target or a new label.

## 5. Change list (nebula.html → nebula-copy.html)

| # | Section / block | Old | New | Reason (source) |
|---|---|---|---|---|
| 1 | Two ways in / doors, Migrate as is, route | `replica → deploy → rollout` | `replica → migrate → deploy → rollout` | Claim 10. README.md:135 |
| 2 | Redesign / chapter-intro lede | "Three skills, three steps. Each writes..." | "Three skills set the design. A fourth, migrate, carries it to every page. Each writes..." | Claim 14. skills/stardust/SKILL.md:3 |
| 3 | Extract / body | "The capture is the evidence the next steps argue from." | "The capture lands in stardust/current/ and is the evidence the next steps argue from." | Claim 22, names the folder. skills/extract/SKILL.md:12-15 |
| 4 | Extract / list | "PRODUCT.md and DESIGN.md as output" | "PRODUCT.md, DESIGN.md and tokens as output" | Claim 22. skills/extract/SKILL.md:199-215 |
| 5 | Direct / body | "It writes the target spec and its reasoning, so you can argue with it." | "It writes the target spec to design/ and its reasoning to stardust/direction.md, so you can argue with it." | Claim 27. skills/direct/SKILL.md:239-243 |
| 6 | Direct / list | "A target spec and its reasoning trace" | "Spec in design/, reasoning in direction.md" | Same. 5 characters longer |
| 7 | Direct / mock label and first hash | `md5("example.com" · today)`, `a3f7c92e` | `md5("Example" · today)`, `a4fccd2e` | Claims 28-30. divergence-toolkit.md:282-286. The hash is illustrative as before, now consistent with the lists |
| 8 | Direct / mock pills | `a3`, `f7`, `c9` | `a4`, `fc`, `cd` | Same |
| 9 | Direct / mock register | "editorial" | "memoir" | Claim 30. "editorial" is not a register in divergence-toolkit.md:259-263 |
| 10 | Prototype / tagline (also the hero demo's nav subtitle) | "Before and after, side by side." | "One page, redesigned and checked." | Claim 34. proposed-file-shell.md:9-13 |
| 11 | Prototype / body | "...as a single HTML file and puts it next to the capture." | "...as a single HTML file you open beside the live page." | Same |
| 12 | Prototype / body | "You pick, annotate, and re-run. Approve it, and migrate carries the design to every page as static HTML." | "You ask for changes in plain words and it runs again. Approve it, and migrate carries the design to every page as static HTML. Deploy and rollout take it to Edge Delivery from there." | Claim 38 (phase-4-and-5:33-50) and Missing 2 (README.md:166-177). Body is 16 words longer |
| 13 | Prototype / mock tabs | "Before", "After" | "Current", "Proposed" | Claim 34. The file is `<slug>-proposed.html` |
| 14 | Replica / mock bar | "diff < 2% ✓" | "pixel diff ≤ 10% ✓" | Claim 51. skills/replica/SKILL.md:205-206. 7 characters longer in the window bar |
| 15 | Deploy / body | "turns each section into an Edge Delivery block with its own CSS, and the copy into authorable content. It writes both through the Document Authoring API, previews," | "turns each distinct pattern into an Edge Delivery block with its own CSS, leaves plain prose as default content, and keeps the copy authorable. It pushes the code with git, writes the content through the Document Authoring API, previews," | Claims 54, 55. skills/deploy/SKILL.md:48-53; da-source-api.md:11-14 |
| 16 | Deploy / list | "Each section becomes one block" | "One block per distinct pattern" | Claim 54 |
| 17 | Rollout / body | "adds the sitemap and redirects, and audits every link." | "adds the sitemap and redirects, verifies every page and audits every link." | Under-played 4. skills/rollout/SKILL.md:231-238 |
| 18 | Rollout / mock bar | "stardust/rollout/ledger.json" | "stardust/rollout/coverage/pages.json" | Claim 60. coverage-model.md:11. 8 characters longer in the window bar |
| 19 | Install / lede | "Stardust is a set of AI skills. Install it, then say what you want in your own words." | "Stardust is a set of AI skills for Claude Code and GitHub Copilot. It needs impeccable, Node 22 and Playwright. Install both, then say what you want in your own words." | Missing 3. README.md:202-205, :256-265. Twice as long; see proposal 4 |
| 20 | Install / session command | `/stardust make example.com feel like a magazine, keep our type` | `/stardust:stardust make example.com feel like a magazine, keep our type` | Claim 63. skills/stardust/SKILL.md:110-112 |
| 21 | Install / session output (4 lines, still 4) | "reading example.com · 5 pages" / "brand-faithful mode · palette and type pinned" / "decade ✓ rolled → 1970s craft ✓ rolled → letterpress" / "plan written to stardust/direction.md · confirm to run" | "plan: extract, direct, prototype · reply go to run" / "reading example.com · 5 pages" / "brand-faithful mode · palette and type pinned" / "seed rolled → 1970s, letterpress · trace in stardust/direction.md" | Claim 64. skills/stardust/SKILL.md:142-145; intent-reasoning.md:79-115 |

Unchanged: hero, flow row, showcase, the three quotes, metadata, nav.html, footer.html. No chrome change is needed.

## 6. Not verified, or unsure

- `/stardust:stardust` (change 20): the source states the namespacing rule but never writes the master skill's Claude Code slash form. If `/stardust` alone resolves in Claude Code, revert this one line.
- "drafts, translations and scheduled releases" (claim 45): platform features outside the plugin source.
- "You pick, annotate" (claim 38): impeccable's live mode may be what "annotate" meant (impeccable-command-map.md:156-157, a tool the user can run directly); impeccable's source was not in scope.
- Change 7 swaps one illustrative hash for another. It is not the md5 of anything; it only makes the byte arithmetic in the mock true.
- The preview URL was not opened; nebula-copy.html was checked for identical markup, not rendered. The longer lines to look at: replica and rollout window bars, the install lede.
