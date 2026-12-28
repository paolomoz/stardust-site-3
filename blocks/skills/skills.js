/**
 * skills — posters, one for each skill, that open into what the skill does.
 *
 * Authoring rows, one for each skill: picture | <p><strong> name, <p> one line
 *   | <h3> title, <p> text, <ul> points, <p><code> command, <p><strong><a> link
 * Variants: (default) three posters · steps: cards as tall as the section; the one you point at
 * takes the width
 *   and shows its first points.
 * The mock in the dialog follows the name (extract, direct, prototype, replica, deploy, rollout);
 * another name has none.
 * Contract: design/components/skills.json
 */
import {
  $, $$, el, html, ICONS,
} from '../../scripts/dom.js';
import { signature } from '../../scripts/signature.js';
import { dialog, loadDialogStyles, opens } from '../../scripts/dialog.js';
import mocks from './mocks.js';
import widen from './widen.js';

const TONE = {
  extract: 'gold', direct: 'noon', prototype: 'first', replica: 'clay', deploy: 'sage', rollout: 'dusk',
};

/* a second copy for the eye only: no ids, no editor marks */
function copy(node) {
  const c = node.cloneNode(true);
  [c, ...$$('*', c)].forEach((n) => ['id', 'data-prose-index', 'data-image-index'].forEach((a) => n.removeAttribute(a)));
  return c;
}

export default async function decorate(block) {
  await loadDialogStyles();
  const steps = block.classList.contains('steps');
  const parts = [...block.children].map((row) => {
    const [media, label, words] = row.children;
    const picture = $('picture, img', media);
    const [name, line] = $$('p', label);
    const id = name.textContent.trim().toLowerCase();
    const title = $('h2, h3, h4', words);
    const list = $('ul', words);
    const command = $$('p', words).find((p) => $('code', p) && !$('a', p));
    if (list) {
      list.classList.add('points');
      $$('li', list).forEach((li) => li.prepend(html(ICONS.check)));
    }
    if (command) command.className = 'command';
    const big = copy(picture);
    $('img', big)?.setAttribute('alt', '');
    const more = steps && list ? el('ul', 'first-points', ...$$('li', list).slice(0, 3).map((li) => el('li', '', li.textContent))) : null;
    more?.setAttribute('aria-hidden', 'true');
    const hit = el('button', 'skill-hit');
    hit.type = 'button';
    hit.setAttribute('aria-haspopup', 'dialog');
    hit.setAttribute('aria-label', `${name.textContent.trim()}: ${title.textContent.trim()} Open`);
    const card = el(
      'div',
      'skill',
      picture,
      el('div', 'skill-words', name, steps ? el('div', 'skill-more', el('div', '', line, more)) : line),
      html(`<i aria-hidden="true">${ICONS.open}</i>`),
      hit,
    );
    title.classList.add('two');
    const mock = mocks[id];
    const dlg = dialog(`skill-${id}`, {
      title,
      body: [...words.children].filter((n) => ![title, list, command].includes(n)),
      side: [list, command],
      picture: big,
      art: mock && ((box) => [signature('card', {
        tone: TONE[id], seed: 4, move: Object.keys(TONE).indexOf(id), hears: box,
      }), mock()]),
    });
    opens(hit, card, dlg);
    return [card, dlg];
  });
  const cards = parts.map(([card]) => card);
  block.replaceChildren(el('div', 'skill-row', cards), ...parts.map(([, dlg]) => dlg));
  if (steps) widen($('.skill-row', block), cards);
}
