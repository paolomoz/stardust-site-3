/* The mocks of the simple cards: one object and one gesture each, read from left to right. Names
   start with one-; the root is an a-* like the others, so that a dialog fits it. */
import {
  $, $$, html, loop, still, ICONS,
} from '../../scripts/dom.js';
import { shop } from '../../scripts/shop.js';

let uid = 0;
const ASK = 'Make it bolder';
const stack = (c) => `<span class="one-stack ${c}"><i></i><i></i><i></i></span>`;

const MOCKS = {
  ask: () => `<span class="one-part"><span class="one-bar"><b>Heading</b><span>${ASK}</span>${ICONS.send}</span><span class="one-word">Good morning</span></span>`,
  tune: (id) => `<span class="one-word">Aa</span><label class="one-range" for="one-${id}"><span class="vh">Weight</span><input id="one-${id}" type="range" min="200" max="800" value="420"></label>`,
  infuse: () => `${stack('ref')}<span class="one-thread"></span>${stack('own')}`,
  board: () => ['s-evening', 's-editorial', 's-poster'].map((l) => `<span class="one-f"><span class="shop ${l}">${shop()}</span></span>`).join(''),
  save: () => ['Version', 'Draft', 'Pull request'].map((n) => `<span class="one-stop">${n}</span>`).join(''),
  figma: () => '<span class="one-btn"><b>Start the quiz</b>Figma</span><span class="one-thread"></span><span class="one-btn"><b>Start the quiz</b>Page</span>',
};

const ACTS = {
  /* typed, sent, and the title answers */
  ask(a) {
    a.classList.add('done');
    if (still) return;
    const p = $('.one-bar span', a);
    let t = 5;
    let was = ASK;
    loop(a, (_, dt) => {
      t = (t + dt) % 9;
      const now = ASK.slice(0, Math.round(Math.min(1, Math.max(0, (t - 1) / 1.5)) * ASK.length));
      if (now !== was) {
        was = now;
        p.textContent = now;
      }
      a.classList.toggle('done', t > 3.1);
    });
  },
  /* the slider moves the word, until somebody takes it */
  tune(a) {
    const r = $('input', a);
    const show = () => {
      a.style.setProperty('--w', r.value);
      r.style.setProperty('--p', `${((r.value - r.min) / (r.max - r.min)) * 100}%`);
    };
    let own = still;
    ['pointerdown', 'keydown'].forEach((e) => r.addEventListener(e, () => { own = true; }));
    r.addEventListener('input', show);
    show();
    let t = 0;
    if (!still) {
      loop(a, (_, dt) => {
        if (own) return;
        t += dt;
        r.value = 500 + 290 * Math.sin(t * 0.7);
        show();
      });
    }
  },
  /* one at a time */
  board(a) {
    const all = $$('.one-f', a);
    const ro = new ResizeObserver((l) => l.forEach((e) => e.target.style.setProperty('--k', e.contentRect.width / 1100)));
    all.forEach((f) => ro.observe(f));
    let t = 0;
    const at = (n) => all.forEach((f, i) => f.classList.toggle('on', i === n));
    at(1);
    if (!still) {
      loop(a, (_, dt) => {
        t += dt;
        at((1 + Math.floor(t / 2.6)) % 3);
      });
    }
  },
  /* from one stop to the next */
  save(a) {
    const all = $$('.one-stop', a);
    const at = (n) => all.forEach((s, i) => s.classList.toggle('on', i <= n));
    at(2);
    let t = 0;
    if (!still) {
      loop(a, (_, dt) => {
        t += dt;
        at(Math.min(2, Math.floor((t % 6.4) / 1.4)));
      });
    }
  },
  /* the page follows a moment later */
  figma(a) {
    if (still) return;
    const [here, there] = $$('.one-btn b', a);
    let t = 0;
    const radius = (s) => `${(13 - 11 * Math.cos(Math.max(0, s) * 0.9)).toFixed(1)}px`;
    loop(a, (_, dt) => {
      t += dt;
      here.style.borderRadius = radius(t);
      there.style.borderRadius = radius(t - 0.9);
    });
  },
};

export default function art(name) {
  uid += 1;
  const box = html(`<div class="a-one one-${name}"${name === 'tune' ? '' : ' aria-hidden="true"'}>${MOCKS[name](uid)}</div>`);
  ACTS[name]?.(box);
  return box;
}
