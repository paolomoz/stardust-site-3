---
id: doors
version: 0.1.0
lifecycle: interim
---

# Doors

## 1. Requirements

## 2. Rules and reasons

"Two ways in." (light design; the section takes the id `ways`): a giant heading with its lede in
the right column, then the fork. The trunk line comes down from the hero's demo on the left; at
a 13px square the Migrate line leaves it, crosses the container above the two routes and turns
down the right side, and the Redesign line goes straight on. Each route is a column: a void card
(sub-line, name, skill chain) tied to its line by a tick, and under it a dotted row with the
shortcut label, the command, an optional note and the outlined action. The first door takes the
left line, the second the right. Under 1000px the columns stack.
Decode tier: reconstructive (one authored row per door). The section head is default content
reabsorbed into the block at decorate time (EW8: its nodes are moved). The action stays an
authored link in its paragraph; the row's table is presentational.

Authoring rows: one per door, one cell:
  <h3> name · <p> sub-line · <p><code>route</code></p> · [<p>A</p> · <p>B</p>]
  · [<p>Shortcut</p> · <p><code>command</code></p> · <p> note</p>] · <p><a href>action</a></p>
The one-letter paragraphs labelled the page drawings of the previous design. This design draws
route lines instead, so they are not displayed (`@ew-exempt` in doors.js) and can be deleted
from the document; the block renders the same with or without them.
