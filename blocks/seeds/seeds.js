/**
 * seeds — a carousel where one picture is large and the others wait as slivers; drag it, use the
 * arrows or the keys.
 *
 * Authoring rows, one for each seed: picture | label on the picture | <p> the seed, what it means
 * in <em>
 * The heading above the block is default content of the same section; the arrows stand beside it.
 * Contract: design/components/seeds.json
 */
import {
  $, el, ICONS,
} from '../../scripts/dom.js';
import squeeze from './squeeze.js';

const arrow = (name, icon, label) => {
  const b = el('button', 'square');
  b.type = 'button';
  b.dataset[name] = '';
  b.setAttribute('aria-label', label);
  b.innerHTML = ICONS[icon];
  return b;
};

export default function decorate(block) {
  const view = el('div', 'seed-view');
  const notes = el('div', 'seed-notes');
  [...block.children].forEach((row) => {
    const [media, label, note] = row.children;
    label.className = 'seed-label';
    note.className = 'seed-note';
    const hit = el('button', 'seed-hit');
    hit.type = 'button';
    hit.setAttribute('aria-label', label.textContent.trim().replace(/\s+/g, ' '));
    view.append(el('div', 'seed', $('picture, img', media), label, hit));
    notes.append(note);
  });
  block.replaceChildren(view, notes);
  block.setAttribute('role', 'group');
  block.setAttribute('aria-label', 'Seeds');
  const arrows = el('div', 'arrows', arrow('prev', 'back', 'Previous'), arrow('next', 'arrow', 'Next'));
  const section = block.closest('.section');
  const head = section && $('.default-content-wrapper', section);
  if (head) head.append(arrows);
  else block.prepend(arrows);
  squeeze(section || block);
}
