---
id: stage
version: 0.1.0
lifecycle: interim
---

# Stage

## 1. Requirements

## 2. Rules and reasons

the hero: headline left, lede and today's seed right, and below them the demo browser that plays
the six chapter mocks as one stardust run. Variant C (collapse): the hero is a pinned stage
(the block is `.story-stage`, its section `.hero.story`). While it is pinned, scroll progress
(three viewport heights of travel, `--story-length`) scrubs one story on a canvas behind the copy:
an old page drawn as a mosaic of squares in the demo's own rectangle, under a flat veil, with the
lede and seed line set on it; the statement fades and the veil lifts; the squares collapse into
the star (the mark, flat gold squares) and come back out as the demo window; the real demo takes
over and the lede and seed line return beside the headline. The lede and seed are ONE element
(`.story-say`) with two places, never duplicated.
Fallbacks (the finished hero: headline, lede, seed, demo; one still frame of dust): reduced
motion, a viewport under 760px wide or under 660px tall, a stage that cannot fit under the header
(it first gives up paddings, the gap, the demo's body height and the step list's density), no 2D
canvas, a story that throws.
The story (`blocks/stage/story.js`, imported by the block) starts in the frame the section is first
painted, so the headline, the old page of squares and the statement arrive together and wait for
neither the fonts nor the demo's lock; the travel is reserved in CSS. The demo rests on its first
chapter while the story plays and starts when it lands (`story:land` / `story:lift` / `story:off`).
PSI hardening kept: every mock stays mounted until the brand font has loaded, then the demo's
stage area is locked and only the playing mock stays mounted; the story unlocks it while it
measures.
Decode tier: template-slotted (deploy SKILL.md #95) — authored elements are MOVED into the
prototype's hero DOM; the demo is presentational (built from clones of the step blocks).

Authoring rows:
  1. <h1> — the page headline
  2. <p> lede — line 1, <br>, <strong>accent verbs</strong>, <em>highlighted close</em>
  3. <p><strong>seed</strong> tail text</p> — the md5 hash is inserted between at runtime

Generated text (runtime values, allowlisted): the seed hash `md5("brand" · <today>) → <hash> ·`
and the Direct mock's date. The demo's step names, taglines, commands and mock lines are
presentational clones of the step blocks' authored text (EW4: instrumentation stripped).
@ew-exempt <p> demo clones — presentational copies of the step blocks' authored lines
