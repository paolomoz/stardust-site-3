/**
 * showcase — "before and after": the Redesign line turns into the first screenshot, crosses to
 * the second and ends there; caption and link sit under the second.
 * Contract: design/components/showcase.json (rules and authoring rows: showcase.md).
 */
import { el, slot, softBreaks } from '../../scripts/stardust.js';

export default async function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    section.classList.add('anchor-section', 'spine', 'showcase-sec');
    section.id = 'showcase';
  }
  block.parentElement?.classList.add('inner');
  const rows = [...block.children];
  const h2 = softBreaks(block.querySelector('h2'));
  const lede = rows[1]?.querySelector('p');
  const action = rows[2]?.querySelector('p');

  const figs = rows.slice(3).map((r) => {
    const cap = r.querySelector('p:not(:has(picture, img))');
    const pic = r.querySelector('picture, img');
    return el('li', null, el(
      'div',
      'card-slide',
      el('figure', 'figure-rollover', pic),
      el('div', 'card-slide__info', slot(cap, 'card-slide__title')),
    ));
  });
  block.replaceChildren(
    el(
      'div',
      'route-run',
      el('div', 'c-heading c-heading--small', el('div', 'c-heading__between', el('div', 'c-heading__main', slot(h2, 'c-heading__middle heading-5')))),
      el('ul', 'grid-cards', figs),
    ),
    el('div', 'c-view-all', el('div', 'c-view-all__row', slot(lede, null, 'span'), action)),
  );
}
