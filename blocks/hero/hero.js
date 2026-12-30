/**
 * hero — the night the page opens on: a headline, a lede and the ways in, over the signature
 * shader.
 * Its headline is the first part Stardust Live has selected. The prompt goes on from
 * its name tag, on the edge of the frame, so the words never move for it.
 *
 * Authoring (one cell): <h1> with the gold-able word in <em>, <p> lede, <p><strong><a> primary,
 * <p><em><a> secondary.
 * A second row, optional: one word, set as wide as the page behind it, over the shader.
 * A primary link to /#install copies the first install commands of the install block.
 * Contract: design/components/hero.json
 */
import { $, $$, el } from '../../scripts/dom.js';
import { signature } from '../../scripts/signature.js';
import copyInstall from '../../scripts/copy-install.js';

/* the shader and the overlay wait until the words are painted */
const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));

export default function decorate(block) {
  const words = $(':scope > div > div', block);
  if (!words) return;
  const big = block.children[1];
  words.className = 'hero-words';
  words.parentElement.className = 'hero-in';
  const lede = $$('p', words).find((p) => !$('a, picture', p));
  if (lede) lede.dataset.lp = 'lede';
  const title = $('h1', words);
  if (title) title.dataset.lp = 'h1';
  const actions = $$('p', words).filter((p) => $('a.button', p));
  if (actions.length) {
    const box = el('div', 'actions');
    actions[0].before(box);
    box.append(...actions);
    copyInstall(box);
  }
  const sky = el('div', 'hero-sky');
  block.prepend(sky);
  if (big?.textContent.trim()) {
    const word = el('div', 'hero-word', big.textContent.trim());
    word.setAttribute('aria-hidden', 'true');
    sky.after(word);
  }
  big?.remove();
  idle(async () => {
    sky.append(signature('hero', {
      tone: 'night', seed: 1, low: 0.66, hears: block,
    }));
    if (!title) return;
    const { default: pageLive } = await import('../../scripts/page-live.js');
    pageLive(block);
  }, { timeout: 1200 });
}
