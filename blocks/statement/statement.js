/**
 * statement — two sentences that show what they say: the first is only a picture, the second works
 * (its letters answer the pointer, and a wave of weight leaves the full stop, a gold tile).
 *
 * Authoring (one cell): <p> the drawn sentence, <p> the working one, ending with a full stop
 * Variants: (default) the first is an outline · cuttings: its words are cut out of other pages, to
 *   pick up and throw around
 * Contract: design/components/statement.json
 */
import { $$, el } from '../../scripts/dom.js';
import speak from './speak.js';

export default async function decorate(block) {
  const [drawn, works] = $$('p', block);
  if (!works) return;
  const cut = block.classList.contains('cuttings') && (await import('./cuttings.js')).default;
  const box = el('div', 'statement-words', drawn, works);
  drawn.className = 'drawn';
  works.className = 'works';
  box.dataset.lp = 'say';
  block.replaceChildren(box);
  if (cut) cut(box, drawn);
  speak(box, works);
}
