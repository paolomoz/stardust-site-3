---
id: hero
version: 1.0.0
lifecycle: interim
---

# Hero

## 1. Requirements

## 2. Rules and reasons

The headline can be changed by the visitor: Stardust Live runs on this very page (scripts/page-live.js), so its
prompt is a bar over the frame of the selected part, in the space that is there from the first paint, and nothing moves
when it arrives. Under the pointer a part has the same frame, lighter, and the first cell
of that bar in the same place; selecting it adds the field and the tiles. The frame has handles (scripts/handles.js): padding, margin, radius, size, and the two colours. On a
touch screen only the colours are there. At load only the title and the lede can be changed; the switch in the header
opens the rest of the page. The shader and Live load when the words are painted.

The big word lies over the shader, so its light comes through the letters. It is whole in the first screen at any size:
its height comes from the window's height as well as from its width.

Authoring rows: the comment at the top of `blocks/hero/hero.js`.
