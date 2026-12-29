/**
 * statement — two sentences that show what they say: the first is only a picture, the second works
 * (its letters answer the pointer, and a wave of weight leaves the full stop, a gold tile).
 *
 * Authoring (one cell): <p> the drawn sentence, <p> the working one, ending with a full stop,
 *   <p> optional, frame only: the plate on the frame
 * Variants: (default) an outline · frame: a drawing of a website, crooked on its nail · cuttings:
 *   words cut out of other people's pages, to throw around · real: one line that is a picture
 *   until Stardust makes it real
 * Contract: design/components/statement.json
 */
import { $$, el } from '../../scripts/dom.js';
import speak from './speak.js';

const LOOKS = { frame: () => import('./frame.js'), cuttings: () => import('./cuttings.js'), real: () => import('./real.js') };

export default async function decorate(block) {
  const [drawn, works, plate] = $$('p', block);
  if (!works) return;
  const look = Object.keys(LOOKS).find((k) => block.classList.contains(k));
  const dress = look && (await LOOKS[look]()).default;
  const box = el('div', 'statement-words', drawn, works);
  drawn.className = 'drawn';
  works.className = 'works';
  box.dataset.lp = 'say';
  block.replaceChildren(box);
  const after = dress?.({
    block, box, drawn, works, plate,
  });
  speak(box, works);
  after?.();
}
