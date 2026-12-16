/**
 * doors — "Two ways in." as the fork of the two route lines: a giant heading, then one column per
 * route (a dark card, and a dotted row with the shortcut and the action).
 * Contract: design/components/doors.json (rules and authoring rows: doors.md).
 * @ew-exempt <p> the one-letter "A" / "B" labels of each door — metadata of the previous design's
 *   page drawings; this design draws route lines and does not display them
 */
import { el, slot, softBreaks } from '../../scripts/stardust.js';

function way(cell, k) {
  const name = cell.querySelector('h3');
  const ps = [...cell.querySelectorAll(':scope > p')];
  const action = ps.find((p) => p.querySelector('a'));
  const route = ps.find((p) => p.querySelector('code'));
  const cmd = ps.find((p) => p !== route && p.querySelector('code'));
  // one-letter paragraphs are the old drawings' labels: not displayed (see @ew-exempt)
  const shown = (p) => ![action, route, cmd].includes(p) && p.textContent.trim().length > 1;
  const rest = ps.filter(shown);
  const [sub, label, note] = rest;

  const table = el('table', 'tb-dotteds', el('tbody', null, el(
    'tr',
    null,
    el('td', 'col-a', label),
    el('td', 'col-b', slot(cmd, 'col-cmd', 'span'), slot(note, 'col-sub', 'span')),
    el('td', 'col-bt', action),
  )));
  table.setAttribute('role', 'presentation');
  return el(
    'li',
    `way way--${k ? 'b' : 'a'}`,
    el(
      'div',
      'card-directory-sp',
      el('div', 'card-directory-sp__content', sub, slot(name, 'card-directory-sp__title')),
      el('div', 'card-directory-sp__footer', slot(route, null, 'span')),
    ),
    el('div', 'box-table', table),
  );
}

export default async function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    section.classList.add('anchor-section', 'spine', 'ways');
    section.id = 'ways';
  }
  const wrapper = block.parentElement;
  wrapper?.classList.add('inner');
  // the section head is default content: its nodes are moved into the block (EW8)
  const headWrap = wrapper?.previousElementSibling;
  let head = null;
  if (headWrap?.classList.contains('default-content-wrapper')) {
    const h2 = softBreaks(headWrap.querySelector('h2'));
    const lede = headWrap.querySelector('p');
    head = el(
      'div',
      'c-heading',
      slot(h2, 'c-heading__middle heading-1'),
      el('div', 'c-heading__bottom c-heading__offset', slot(lede, 'c-heading__short-desc')),
    );
    headWrap.remove();
  }
  const ways = [...block.querySelectorAll(':scope > div > div')].map(way);
  block.replaceChildren(head, el('div', 'fork', el('ul', 'grid-directory', ways)));
}
