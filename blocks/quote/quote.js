/**
 * quote — a notebook-page pull quote.
 * Contract: design/components/quote.json (rules and authoring rows: quote.md).
 */
import { ICONS, el, html } from '../../scripts/stardust.js';

export default async function decorate(block) {
  const [quote, who] = [...block.querySelectorAll('p')];
  const figure = el(
    'figure',
    'quote',
    el('blockquote', null, quote),
    el('figcaption', null, html(`<span class="quote-mark" aria-hidden="true">${ICONS.mark}</span>`), who),
  );
  block.replaceChildren(el('div', 'container', figure));
}
