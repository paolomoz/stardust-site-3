/**
 * chapter-intro — the chapter opener on its route line: label, heading, and the lede in the
 * column beside it. It also lays out its section: the chapter's steps hang on the route line
 * with it, whatever closes the chapter (platform rows, quote) follows.
 * Contract: design/components/chapter-intro.json (rules and authoring rows: chapter-intro.md).
 */
import { el, slot, softBreaks } from '../../scripts/stardust.js';

/**
 * section > [intro, step…, flow?, quote?] wrappers, in any authored order, becomes
 * section > .inner > (.route-run > intro + .steps > step…) + the rest. Wrappers are moved whole.
 */
function layOut(section, wrapper) {
  if (section.querySelector(':scope > .inner')) return;
  const all = [...section.children];
  const steps = all.filter((w) => w.classList.contains('step-wrapper'));
  const rest = all.filter((w) => w !== wrapper && !steps.includes(w));
  const list = el('div', 'steps', steps);
  list.setAttribute('role', 'list');
  steps.forEach((w) => w.setAttribute('role', 'listitem'));
  section.append(el('div', 'inner', el('div', 'route-run', wrapper, steps.length ? list : null), rest));
}

export default async function decorate(block) {
  const [label, lede] = [...block.querySelectorAll('p')];
  const h2 = softBreaks(block.querySelector('h2'));
  const section = block.closest('.section');
  const id = ['redesign', 'migrate'].find((v) => block.classList.contains(v));
  if (section) {
    // the Migrate chapter is mirrored: its line runs on the right
    section.classList.add('anchor-section', 'spine', 'chapter', id === 'migrate' ? 'chapter--b' : 'chapter--a');
    if (id) {
      // the pipeline auto-ids headings from their text (an h3 "Redesign" → #redesign): the chapter
      // anchor must be unique, so clear any other element holding it
      document.querySelectorAll(`[id="${id}"]`).forEach((n) => { if (n !== section) n.removeAttribute('id'); });
      section.id = id;
    }
    layOut(section, block.parentElement);
  }
  block.replaceChildren(el('div', 'c-heading c-heading--small', el(
    'div',
    'c-heading__between',
    el('div', 'c-heading__main', slot(label, 'c-heading__top text-default'), slot(h2, 'c-heading__middle heading-5')),
    slot(lede, 'c-heading__side'),
  )));
}
