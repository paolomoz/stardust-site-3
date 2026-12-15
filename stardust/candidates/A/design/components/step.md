---
id: step
version: 0.1.0
lifecycle: interim
---

# Step

## 1. Requirements

## 2. Rules and reasons

one chapter step (v3 prototype `article.step.step-v2`): the step name + command are the
heading, then the tagline, the body, a product-UI mock and a plain list, then the GitHub link.
Decode tier: template-slotted; every authored element is MOVED into the prototype DOM (EW1).

Authoring rows (one cell each):
  1. <h3> step name (Extract, Direct, …) — also keys the mock template
  2. <p><code>command</code></p>
  3. <h4> tagline
  4. <p> body
  5. mock lines — one <p> per line, in the chapter's mock order (scripts/stardust.js MOCKS)
  6. <ul> what this step does
  7. <p><em><a>Read … on GitHub</a></em></p> — secondary button
Generated text (runtime, allowlisted): the Direct mock's date (today).
