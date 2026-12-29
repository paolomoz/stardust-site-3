/**
 * bento — cards that act their feature out on a quiet field of tiles, and open into the whole
 * story.
 *
 * Authoring rows, one for each card: which mock | <h3> title, <p> text, <ul> points,
 * <p><strong><a> link | picture
 *   The first card is twice as wide, the last one takes the whole row.
 * Variants: (default) scenes of the product at work · simple: one object and one gesture in each
 *   card (simple.js); wide and narrow cards take turns.
 * @variants cell 1: ask | tune | board | infuse | figma | save (default ask)
 * @ew-exempt <p> cell 1: the name of the mock, never shown
 * Contract: design/components/bento.json
 */
import {
  $, $$, el, html, ICONS,
} from '../../scripts/dom.js';
import { signature } from '../../scripts/signature.js';
import { loadCSS } from '../../scripts/aem.js';
import { dialog, loadDialogStyles, opens } from '../../scripts/dialog.js';
import { loadLiveStyles } from '../../scripts/live.js';
import { loadShopStyles } from '../../scripts/shop.js';

/* the colour of the light in each card */
const TONE = {
  ask: 'first', tune: 'gold', board: 'noon', infuse: 'clay', figma: 'sage', save: 'dusk',
};

/* the mocks, moving: art(name) gives a new one */
const mocks = async (simple) => {
  if (simple) {
    const [{ default: art }] = await Promise.all([
      import('./simple.js'),
      loadCSS(`${window.hlx.codeBasePath}/blocks/bento/simple.css`),
    ]);
    return art;
  }
  const [{ default: art }, { default: act }] = await Promise.all([import('./art.js'), import('./acts.js')]);
  return (name) => {
    const mock = art(name);
    act(mock);
    return mock;
  };
};

export default async function decorate(block) {
  const simple = block.classList.contains('simple');
  const [art] = await Promise.all([
    mocks(simple), loadLiveStyles(), loadShopStyles(), loadDialogStyles(),
  ]);
  const rows = [...block.children];
  const parts = rows.map((row, i) => {
    const [key, words, media] = row.children;
    const name = TONE[key.textContent.trim()] ? key.textContent.trim() : 'ask';
    const title = $('h2, h3, h4', words);
    const list = $('ul', words);
    if (list) {
      list.classList.add('points');
      $$('li', list).forEach((li) => li.prepend(html(ICONS.check)));
    }
    const card = el('div', `bc bc-${name}`);
    if (simple ? [0, 3].includes(i % 4) : i === 0) card.classList.add('wide');
    if (!simple && i === rows.length - 1) card.classList.add('row');
    const field = (seed, hears) => signature('card', {
      tone: TONE[name], seed, move: i % 6, hears,
    });
    const hit = el('button', 'bc-hit');
    hit.type = 'button';
    hit.setAttribute('aria-haspopup', 'dialog');
    hit.setAttribute('aria-label', `${title.textContent.trim()} Open`);
    const mock = el('div', 'bc-art', art(name));
    const open = html(`<span class="bc-x" aria-hidden="true">${ICONS.open}</span>`);
    const heading = el('h3', 'two', title.textContent);
    const dlg = dialog(`card-${name}`, {
      title: heading,
      body: [...words.children].filter((n) => n !== list && n !== title),
      side: list,
      picture: $('picture, img', media),
      art: (box) => [field(4, box), art(name)],
    });
    card.append(hit, field(i + 1, card), title, open, mock);
    opens(hit, card, dlg);
    return [card, dlg];
  });
  block.replaceChildren(...parts.map(([card]) => card), ...parts.map(([, dlg]) => dlg));
}
