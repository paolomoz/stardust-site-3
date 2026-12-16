/**
 * quote — a pull quote on a dark card that closes its chapter.
 * Contract: design/components/quote.json (rules and authoring rows: quote.md).
 */
import { el } from '../../scripts/stardust.js';

/** The dark quote card (also used by the install block). */
export function quoteCard(quote, who) {
  return el(
    'figure',
    'card-directory-sp card-directory-sp--wide',
    el('blockquote', 'card-directory-sp__content', el('div', 'card-directory-sp__title', quote)),
    el('figcaption', 'card-directory-sp__footer', el('span'), el('span', null, who)),
  );
}

export default async function decorate(block) {
  const [quote, who] = [...block.querySelectorAll('p')];
  block.replaceChildren(quoteCard(quote, who));
}
