/**
 * compare — one page before, and the directions it could take, under one cut that you slide.
 *
 * Authoring rows: 1. Before | (empty) | picture · 2 and on, one for each direction: name | <p>
 * one line and a link | picture
 * @ew-exempt <p> cell 1: the names become the buttons, "Before" is never shown
 * Contract: design/components/compare.json
 */
import {
  $, $$, clamp, el, still,
} from '../../scripts/dom.js';

let uid = 0;

export default function decorate(block) {
  const [first, ...rows] = [...block.children];
  if (!rows.length) return;
  uid += 1;
  const picture = (row) => $('picture, img', row.lastElementChild);
  const before = picture(first);
  before.classList.add('before');
  const range = el('input');
  range.type = 'range';
  range.id = `compare-${uid}`;
  Object.assign(range, { min: 0, max: 100, value: 30 });
  const label = el('label', 'vh', 'Slide between before and after');
  label.htmlFor = range.id;
  const cut = el('div', 'cut', before);
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', 'Direction');
  const lines = el('div', 'compare-lines');
  lines.setAttribute('aria-live', 'polite');

  const set = (v) => {
    range.value = v;
    cut.style.setProperty('--cut', `${clamp(v, 0, 100)}%`);
  };
  const ways = rows.map((row) => {
    const [name, line] = row.children;
    const button = el('button', '', name.textContent.trim());
    button.type = 'button';
    seg.append(button);
    lines.append(line);
    const after = picture(row);
    after.classList.add('after');
    cut.append(after);
    return { button, line, after };
  });
  const show = (way) => ways.forEach((w) => {
    const on = w === way;
    w.button.setAttribute('aria-pressed', on);
    w.line.hidden = !on;
    w.after.classList.toggle('on', on);
    w.after.setAttribute('aria-hidden', !on);
  });
  /* a new direction comes in from the left, so that most of it shows */
  const open = (way) => {
    show(way);
    const from = +range.value;
    const t0 = performance.now();
    const go = (t) => {
      const q = still ? 1 : clamp((t - t0) / 700, 0, 1);
      set(from + (12 - from) * (1 - (1 - q) ** 3));
      if (q < 1 && way.button.getAttribute('aria-pressed') === 'true') requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  };
  ways.forEach((way) => way.button.addEventListener('click', () => open(way)));
  range.addEventListener('input', () => set(+range.value));
  cut.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = cut.getBoundingClientRect();
    set(((e.clientX - b.left) / b.width) * 100);
  });
  cut.append(el('i'), label, range);
  $$('img', cut).forEach((img) => img.setAttribute('draggable', 'false'));
  block.replaceChildren(el('div', 'compare-head', seg, lines), cut);
  show(ways[0]);
  set(30);
}
