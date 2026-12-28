/**
 * quote — a sentence somebody said, and who.
 *
 * Authoring rows: 1. <p> the quote, with its quotation marks · 2. <p> who said it, and where
 * Contract: design/components/quote.json
 */
import { el } from '../../scripts/dom.js';

export default function decorate(block) {
  const [said, by] = [...block.children].map((row) => row.firstElementChild);
  if (!said) return;
  block.replaceChildren(el(
    'figure',
    '',
    el('blockquote', '', ...said.childNodes),
    by && el('figcaption', '', ...by.childNodes),
  ));
}
