/**
 * flow — how the steps follow each other: what goes in, the step that works on it, what comes out.
 * One line from left to right; on a phone it goes down.
 *
 * Authoring rows, one for each state: a picture, or a sentence, or nothing | what it is | the step
 *   that comes next (empty in the last row)
 * With nothing in the first cell the state is drawn after the step that made it: extract, replica,
 * deploy, rollout. The step opens the card of the same name in the section.
 * Contract: design/components/flow.json
 */
import {
  $, $$, el, html, ICONS, loop, still,
} from '../../scripts/dom.js';

/* what a step leaves behind; page is the picture of the first row */
const DRAWN = {
  extract: () => html('<span class="flow-kit"><b>Aa</b><i></i><i></i><i></i><i></i></span>'),
  replica: (page) => [page(), html(`<span class="flow-ok">${ICONS.check}</span>`)],
  deploy: (page) => [page(), html('<span class="flow-cuts"><i></i><i></i><i></i><i></i></span>')],
  rollout: (page) => el('span', 'flow-all', Array.from({ length: 6 }, page)),
};
const PACE = 1.1; /* seconds for one step */

export default function decorate(block) {
  const rows = [...block.children].map((r) => [...r.children]);
  const first = $('img', block);
  const page = () => {
    const img = el('img');
    img.src = first.currentSrc || first.src;
    img.alt = '';
    img.loading = 'lazy';
    return img;
  };
  let made = '';
  const steps = [];
  const items = rows.flatMap(([look, label, next]) => {
    const pic = el('div', 'flow-pic');
    const words = look.textContent.trim();
    if ($('img', look)) pic.append($('picture, img', look));
    else if (words) pic.append(el('q', '', words));
    else if (DRAWN[made] && first) pic.append(...[DRAWN[made](page)].flat());
    label.className = 'flow-label';
    const state = el('li', 'flow-state', pic, label);
    made = next?.textContent.trim().toLowerCase() || '';
    if (!made) return [state];
    const go = el('button', 'flow-go', next.textContent.trim());
    go.type = 'button';
    go.dataset.step = made;
    const step = el('li', 'flow-step', go);
    steps.push(step);
    return [state, step];
  });
  block.replaceChildren(el('ol', 'flow-line', items));

  /* the step and its card light each other */
  const section = block.closest('.section');
  const cards = () => $$('.skill', section);
  const nameOf = (card) => $('strong', card)?.textContent.trim().toLowerCase();
  const light = (name) => {
    block.classList.toggle('one', !!name);
    steps.forEach((s) => s.classList.toggle('lit', $('.flow-go', s).dataset.step === name));
  };
  section.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const card = e.target.closest?.('.skill');
    light(card ? nameOf(card) : e.target.closest?.('.flow-go')?.dataset.step);
  });
  section.addEventListener('pointerleave', () => light());
  block.addEventListener('click', (e) => {
    const name = e.target.closest('.flow-go')?.dataset.step;
    if (name) $('.skill-hit', cards().find((c) => nameOf(c) === name) || el('i'))?.click();
  });

  /* the gold goes through once, when the line is on screen */
  if (still) return;
  steps.forEach((s) => s.style.setProperty('--p', 0));
  let t = -0.4;
  loop(block, (_, dt) => {
    if (t > steps.length * PACE) return;
    const r = block.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.8) return;
    t += dt;
    steps.forEach((s, i) => {
      const k = Math.max(0, Math.min(1, t / PACE - i));
      s.style.setProperty('--p', (1 - (1 - k) ** 3).toFixed(3));
    });
  });
}
