/* One line. It is a picture until somebody asks Stardust to make it real: a gold edge goes over it
   and leaves the sentence that works. It plays by itself; the button does it by hand. */
import {
  $, el, html, ICONS, loop, still,
} from '../../scripts/dom.js';

const SAY = 'Make it real';
const [TYPE, SEND, BACK] = [1.4, 3, 10.5];

export default function real({ box }) {
  if (still) return null; /* both sentences, one under the other */
  box.classList.add('st-one');
  const bar = html(`<div class="st-bar"><b>Picture</b><span></span><button type="button" aria-label="${SAY}">${ICONS.send}</button></div>`);
  box.prepend(bar);
  box.append(el('i', 'st-edge'));
  const text = $('span', bar);
  const name = $('b', bar);
  let t = 0;
  let k = 0;
  let to = 0;
  $('button', bar).onclick = () => {
    if (to) {
      t = 0;
      to = 0;
    } else t = SEND;
  };
  return () => loop(box, (_, dt) => {
    if (box.getBoundingClientRect().top > window.innerHeight * 0.7 && !k) return;
    t += dt;
    if (t > BACK) t = 0;
    to = t >= SEND ? 1 : 0;
    k += Math.sign(to - k) * Math.min(Math.abs(to - k), dt / 1.3);
    /* slow at both ends */
    const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
    box.style.setProperty('--k', e.toFixed(4));
    box.classList.toggle('moving', k > 0 && k < 1);
    box.classList.toggle('done', k === 1);
    const n = t < TYPE ? 0 : Math.min(1, (t - TYPE) / 1.1) * SAY.length;
    const said = k === 1 && to ? 'Undo' : SAY.slice(0, Math.round(n));
    if (text.textContent !== said) text.textContent = said;
    const what = k > 0.5 ? 'Heading' : 'Picture';
    if (name.textContent !== what) name.textContent = what;
  });
}
