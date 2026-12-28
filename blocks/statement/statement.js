/**
 * statement — two sentences that show what they say: the first is drawn, the second works (its
 * letters answer the pointer,
 * and a wave of weight leaves the full stop). The full stop is the gold tile.
 *
 * Authoring (one cell): <p> the drawn sentence, <p> the working one, ending with a full stop.
 * Contract: design/components/statement.json
 */
import { $$, el } from '../../scripts/dom.js';
import speak from './speak.js';

export default function decorate(block) {
  const [drawn, works] = $$('p', block);
  if (!works) return;
  const box = el('div', 'statement-words', drawn, works);
  drawn.className = 'drawn';
  works.className = 'works';
  box.dataset.lp = 'say';
  block.replaceChildren(box);
  speak(box, works);
}
