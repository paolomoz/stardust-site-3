---
id: step
version: 0.1.0
lifecycle: interim
---

# Step

## 1. Requirements

## 2. Rules and reasons

One step of a chapter (light design): the block is a two-column grid, copy 500px and mock 620px
with a 60px gutter; in the Migrate chapter (`.chapter--b`) the columns are mirrored so the copy
sits by its line on the right. A rule runs from the chapter's route line across the copy column,
with a 9px square where it leaves the line. Under 960px the order is copy, mock, facts.
The mock is live HTML (scripts/stardust.js MOCKS, keyed by the step name: extract, direct,
prototype, replica, deploy, rollout); its lines are the authored paragraphs, moved into the
template's slots. Motion: where motion is allowed, the mock is held back and assembles once from
a field of squares (about 1.1 s, one canvas, removed after) when 30% of it is in view; without
motion, IntersectionObserver or on any error it is simply there.
Decode tier: template-slotted. The chapter-intro block places the step blocks of its section in
the chapter's `.steps` grid.

Authoring rows:
  1. <h3> name   2. <p><code>command</code></p>   3. <h4> title   4. <p> body
  5. the mock's lines, one <p> each, in the order its template reads them
  6. <ul> facts   7. <p><em><a>GitHub link</a></em></p>

Generated text (runtime value, allowlisted): the Direct mock's date.
