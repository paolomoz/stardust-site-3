/* The mocks act their feature out, slowly, until somebody takes over. Nothing moves when motion
   is off. */
import {
  $, $$, loop, still,
} from '../../scripts/dom.js';

/* a request is typed, sent, and the title answers */
function ask(a) {
  if (still) {
    a.classList.add('done');
    return;
  }
  const p = $('.a-say p', a);
  const text = p.textContent;
  let at = 0;
  let was = text;
  loop(a, (_, dt) => {
    at = (at + dt) % 11;
    const typed = Math.round(Math.max(0, Math.min(1, (at - 1) / 1.6)) * text.length);
    const now = at > 3.1 ? '' : text.slice(0, typed);
    if (was !== now) {
      was = now;
      p.textContent = now || 'Ask for a change to this title';
      p.classList.toggle('empty', !now);
    }
    a.classList.toggle('done', at > 3.4 && at < 9.6);
    a.classList.toggle('typing', !!now);
  });
}

/* sliders that move the word above them */
function tune(a) {
  const word = $('.a-word', a);
  const ranges = $$('input', a);
  const show = (r) => {
    const v = r.value + r.dataset.u;
    r.style.setProperty('--p', `${((r.value - r.min) / (r.max - r.min)) * 100}%`);
    word.style.setProperty(r.dataset.v, v);
    r.nextElementSibling.textContent = v;
  };
  ranges.forEach((r) => {
    r.addEventListener('input', () => show(r));
    show(r);
  });
  if (still) return;
  const from = ranges.map((r, i) => [+r.value, (r.max - r.min) * (i === 1 ? 0.1 : 0.2)]);
  let own = false;
  let t = 0;
  ['pointerdown', 'keydown'].forEach((e) => a.addEventListener(e, () => { own = true; }));
  loop(a, (_, dt) => {
    if (own) return;
    t += dt;
    ranges.forEach((r, i) => {
      const [v, d] = from[i];
      r.value = v + d * Math.sin(t * (0.62 - i * 0.13) + i * 1.9) * Math.min(1, t / 3);
      show(r);
    });
  });
}

/* two buttons on one wire: the page follows Figma a second later */
function figma(a) {
  if (still) return;
  const [here, there] = $$('.a-btn', a);
  const number = $('dd', a);
  let t = 0;
  const radius = (s) => 14 + 10 * Math.cos(Math.max(0, s) * 0.85);
  loop(a, (_, dt) => {
    t += dt;
    here.style.borderRadius = `${radius(t).toFixed(1)}px`;
    there.style.borderRadius = `${radius(t - 1).toFixed(1)}px`;
    const v = String(Math.round(radius(t)));
    if (number.textContent !== v) number.textContent = v;
  });
}

/* the version you are on changes */
function save(a) {
  if (still) return;
  const versions = $$('.a-ver li', a);
  let t = 0;
  let at = 0;
  loop(a, (_, dt) => {
    t += dt;
    const n = Math.floor(t / 3.6) % versions.length;
    if (n === at) return;
    at = n;
    versions.forEach((v, i) => v.classList.toggle('on', i === n));
  });
}

/* the shop drawn small: 1100 x 780, scaled to its frame */
function board(a) {
  const ro = new ResizeObserver((all) => all.forEach((e) => e.target.style.setProperty('--k', e.contentRect.width / 1100)));
  $$('.a-f', a).forEach((f) => ro.observe(f));
}

const ACTS = {
  ask, tune, figma, save, board,
};

export default function act(scope) {
  Object.entries(ACTS).forEach(([name, play]) => {
    const mock = scope.matches(`.a-${name}`) ? scope : $(`.a-${name}`, scope);
    if (mock) play(mock);
  });
}
