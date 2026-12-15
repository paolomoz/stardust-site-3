/**
 * chapter-intro — the chapter opener: gold label band, heading and lede, and beside the heading
 * the way taken, echoed from the "Two ways in." fork (the old page A, an arrow, where this
 * chapter brings it B).
 * Contract: design/components/chapter-intro.json (rules and authoring rows: chapter-intro.md).
 */
import {
  ICONS, el, html, oldPage, newPage, stripInstrumentation,
} from '../../scripts/stardust.js';

/**
 * The fork echo: presentational (aria-hidden). Its two letters are clones of the doors block's
 * authored letters (EW4: instrumentation stripped), found whether or not that block is decorated;
 * without a doors block the pages are drawn without letters.
 */
function forkEcho(main, id) {
  const doors = main.querySelector('.doors');
  const letters = (root) => (root ? [...root.querySelectorAll('p')].filter((p) => p.textContent.trim().length === 1) : []);
  const copy = (p) => (p ? stripInstrumentation(p.cloneNode(true)) : null);
  const link = doors?.querySelector(`a[href$="#${id}"]`);
  const door = link && (link.matches('.route') ? link : link.closest('div'));
  const a = copy(letters(doors)[0]);
  const b = copy(letters(door).pop());
  const migrate = id === 'migrate';
  const ab = el('div', `ab ${migrate ? 'ab-migrate' : 'ab-redesign'}`, oldPage(a), html(ICONS.arrow), newPage(migrate, b));
  const fork = el('div', 'chapter-fork band-light', ab);
  fork.setAttribute('aria-hidden', 'true');
  return fork;
}

export default async function decorate(block) {
  const [label, ...rest] = [...block.querySelectorAll('p')];
  const h2 = block.querySelector('h2');
  const lede = rest[0];
  const section = block.closest('.section');
  const id = ['redesign', 'migrate'].find((v) => block.classList.contains(v));
  if (section) {
    section.classList.add('sec', 'chapters');
    if (block.classList.contains('band')) section.classList.add('band');
    if (id) {
      // the pipeline auto-ids headings from their text (an h3 "Redesign" → #redesign): the chapter
      // anchor must be unique, so clear any other element holding it
      document.querySelectorAll(`[id="${id}"]`).forEach((n) => { if (n !== section) n.removeAttribute('id'); });
      section.id = id;
    }
  }
  const text = el('div', null, h2 ? el('div', 'h2', h2) : null, lede ? el('div', 'lede', lede) : null);
  const head = el('div', 'sec-head row', text, id ? forkEcho(block.closest('main') || document, id) : null);
  const band = el('div', 'intro-label', el('span', 'tab', label));
  block.replaceChildren(el('div', 'container', band, head));
}
