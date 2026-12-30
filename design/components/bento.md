---
id: bento
version: 1.0.0
lifecycle: interim
---

# Bento

## 1. Requirements

## 2. Rules and reasons

The mock is chosen by the first cell: ask, tune, board, infuse, figma, save. The content of a card does not float
or drift; only what the feature itself moves is allowed to move, and the field behind it stays subtle. A dialog fits one
screen without scrolling, at every size the check covers (tools/act.py).

The variant `simple` has one object and one gesture in each card, read from left to right, and a title of one word with
one line. What a card leaves out is in its dialog.

The columns, the gap and the cards can be changed on the page in edit mode. A card therefore answers to its own width
(`@container card`), not to the window: in a narrow one the mock is drawn smaller, it does not break.

Authoring rows: the comment at the top of `blocks/bento/bento.js`.
