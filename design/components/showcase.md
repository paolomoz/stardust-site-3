---
id: showcase
version: 0.1.0
lifecycle: interim
---

# Showcase

## 1. Requirements

## 2. Rules and reasons

"Before and after" (light design): heading, two captioned screenshots, then a line of text and
a link under the second one. The Redesign route line ends here: it turns from the left into the
first screenshot, crosses the gap and stops at the second in a 13px square; the Migrate line
passes on the right, dotted.
The section takes the id `showcase`. Under 768px the screenshots stack.
Decode tier: template-slotted. The heading's authored line break is kept in the document and not
displayed (the heading is set as one balanced sentence).

Authoring rows:
  1. <h2> heading
  2. <p> lede
  3. <p><em><a>action</a></em></p>
  4+. one row per figure, two cells: caption | picture
