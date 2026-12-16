---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

The site header (light design, 2026-12-16): a pale bar in the 1180px container, sticky 8px under
the top of the window, with the mark on a void chip, the in-page links, GitHub and the install
button. Under 768px the bar is flush and full width, shows a menu button and the name, and the
four links move to a full-screen panel (`#nav-panel`) that the button toggles; a tap on a link or
Escape closes it.
Decode tier: template-slotted from the authored `/nav` document (three sections: brand link, link
list, GitHub + install). The anchors are moved and carry the chrome's classes (decision 8 of the
conversion log); the panel's links are presentational copies of them.
While the hero story plays, the dark opening shows a twin of this header (`.night .nav`): it is
filled by `fillTwinNav()` (scripts/stardust.js) from copies of these links, out of the tab order
and hidden from assistive technology. Keyboard focus goes to the real links; the story shows the
focus ring on the twin.
@ew-exempt <p> nav wrappers — the anchors move into the chrome bar (the link labels stay editable)
