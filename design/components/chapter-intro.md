---
id: chapter-intro
version: 0.1.0
lifecycle: interim
---

# Chapter intro

## 1. Requirements

## 2. Rules and reasons

The chapter opener (light design): a small label, the heading in the copy column under a rule
that starts at the chapter's route line (13px square on the line), and the lede in the column
beside it. `redesign` puts the chapter on the left line, `migrate` on the right one and mirrors
it. The section takes the variant's name as its id (the anchor the header, the fork and the
footer link to); another element holding that id (a heading auto-id) gives it up.
The block also lays out its section: the opener and the section's step blocks go on the route
line together (`.inner > .route-run > opener + .steps`), and whatever else the section holds
(the platform rows of the flow block, the quote) follows below in authored order. Block wrappers
are moved whole; nothing is re-created. So a flow block authored between the opener and the steps
is displayed after the steps, as the design has it.
Decode tier: template-slotted. The heading's authored line break is kept in the document and not
displayed.

Authoring rows:
  1. <p> label   2. <h2> heading   3. <p> lede
