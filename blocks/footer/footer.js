/**
 * footer — the mark and the licence, two lists of links, and the closing line.
 *
 * Authoring: the /footer document (or the page's footer metadata), one section for each column:
 *   brand link and lines | heading and <ul> | heading and <ul> | closing line
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import {
  $, $$, el, html, MARK,
} from '../../scripts/dom.js';

export default async function decorate(block) {
  const meta = getMetadata('footer');
  const path = meta ? new URL(meta, window.location).pathname : '/footer';
  const fragment = await loadFragment(path);
  if (!fragment) return;
  const parts = $$(':scope > .section', fragment).filter((s) => s.children.length);
  const columns = parts.map((s) => $('.default-content-wrapper', s) || s);
  columns.forEach((c) => { c.className = 'column'; });
  const brand = columns[0] && $('a', columns[0]);
  brand?.prepend(html(MARK));
  brand?.closest('p')?.classList.add('brand');
  block.replaceChildren(el('div', 'columns', columns));
}
