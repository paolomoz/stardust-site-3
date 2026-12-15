---
id: doors
version: 0.1.0
lifecycle: interim
---

# Doors

## 1. Requirements

## 2. Rules and reasons

"Two ways in." (variant C, `section.sec.ways.band-light.fork`): the dust-lane band with the
section head and a fork: the old page (A) drawn once on the left, two hairlines out, and two
whole-row links stacked on the right, each with its B drawing (a new design; the same design on
a new base).
Decode tier: reconstructive (one authored row per door). The section head is DEFAULT CONTENT
(D1) reabsorbed into the band's container at decorate time (EW8: its nodes are moved).

Authoring rows: one per door, one cell:
  <h3> name · <p> sub-line · <p><code>route</code></p> · <p>A</p> · <p>B</p>
  · [<p>Shortcut</p> · <p><code>command</code></p> · <p> note</p>] · <p><a href>action</a></p>
The row is a link to the authored action's href; the inner anchor is unwrapped (EW6).
The old page (A) is drawn once, with the first door's A; the A of the other doors is authored but
not displayed (`@ew-exempt` in doors.js). The fork lines wipe in once when the section enters
(`html.motion-ok`, set by scripts.js where motion is allowed). Under 900px the lines are hidden and
the rows stack under the old page.
