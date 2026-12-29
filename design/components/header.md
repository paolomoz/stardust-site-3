---
id: header
version: 1.0.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

Authored in the /nav document. It lies over the first section and scrolls away with it: the page has no bar that
follows. On a page that does not open at night the first section needs the style night.

The switch "Edit page" (scripts/page-live.js; in the menu on phones) makes every element of the page a part to change.
It is dressed as a selected part (frame and corner tiles), and until it is used a pointer comes by twice and tries it.
When it goes on, the parts in view show their frame and name for two seconds, starting from the switch (scripts/glow.js);
the parts further down do so when they come into view, until the first one is selected.
Beside it, while it is on, "Canvas" opens the whole page on a board (scripts/canvas.js); each section has its own
"Open in canvas" at its top right (scripts/doors.js). On a gold ground both the frames and that button are navy.
None of this is authored: it belongs to Live. While it is on, the header stays in view, so the way out is always there.

Authoring rows: the comment at the top of `blocks/header/header.js`.
