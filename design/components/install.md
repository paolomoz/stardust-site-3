---
id: install
version: 0.1.0
lifecycle: interim
---

# Install

## 1. Requirements

## 2. Rules and reasons

The last section (id `install`, the target of every install link): two void cards and a quote.
The first card carries the heading, the lede, the copy-install button and the README link; the
second a terminal session as plain lines. The quote is the same dark card the quote block draws.
Copy install copies the authored lines that start with `/plugin`, joined by a newline, and shows
"Copied" for 1.6 s (generated text, allowlisted).
Decode tier: template-slotted. Session lines: a paragraph holding <code> is a command; a
paragraph ending in "›" is a prompt and shares its row with the next command; anything else is
output.

Authoring rows:
  1. <h2> heading
  2. <p> lede
  3. <p><strong><a>Copy install</a></strong></p> <p><em><a>README</a></em></p>
  4. <p> quote   5. <p> attribution
  6. <p> terminal title
  7. the session, one <p> per line
