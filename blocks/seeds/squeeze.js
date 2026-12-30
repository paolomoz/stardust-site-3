import {
  $, $$, clamp, engine, spring,
} from '../../scripts/dom.js';
/* The carousel: one position t, and every width is a function of (i - t). The one at t is large,
   the others are squeezed into slivers. */
const SIZES = {
  wide: [0.633, 0.153, 0.103, 0.034, 0.0066, 0.0066, 0.0066],
  small: [0.76, 0.11, 0.035, 0.012, 0.012],
};

export default function squeeze(root) {
  const view = $('.seed-view', root);
  const items = $$('.seed', root);
  const notes = $$('.seed-note', root);
  const N = items.length;
  const s = { x: 0, v: 0 };
  let to = 0;
  let at = -1;
  let hold = null;
  let W = 0;
  let sizes;
  let big = 0;
  const measure = () => {
    W = view.clientWidth;
    const a = W < 640 ? SIZES.small : SIZES.wide;
    const n = Math.min(a.length, N - 1);
    const g = (i) => {
      const f = a[i] > 0.1 ? 0.013 : 0.0065;
      return Math.max(5, f * W);
    };
    const gaps = Array.from({ length: n }, (_, i) => (i === n - 1 ? 0 : g(i + 1)));
    const sum = a.slice(0, n).reduce((x, y) => x + y, 0);
    const room = W - gaps.reduce((x, y) => x + y, 0);
    sizes = a.slice(0, n).map((v, i) => ({ w: (v / sum) * room, g: gaps[i] }));
    big = sizes[0].w;
    items.forEach((it) => {
      $('img', it).style.width = `${Math.ceil(big)}px`;
    });
  };
  const val = (r, k) => {
    if (r <= -1 || r >= sizes.length) return 0;
    const f = Math.floor(r);
    const a = f < 0 ? 0 : sizes[f][k];
    const b = f + 1 < sizes.length ? sizes[f + 1][k] : 0;
    return a + (b - a) * (r - f);
  };
  const paint = () => {
    const rel = items.map((_, i) => ((((i - s.x + 1) % N) + N) % N) - 1);
    const order = rel.map((r, i) => [r, i]).sort((a, b) => a[0] - b[0]);
    let x = 0;
    const used = rel.reduce((q, r) => q + val(r, 'w') + val(r, 'g'), 0);
    const fix = W / Math.max(1, used);
    order.forEach(([r, i]) => {
      const w = val(r, 'w') * fix;
      const item = items[i];
      item.style.width = `${w.toFixed(2)}px`;
      item.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      item.style.visibility = w < 0.5 ? 'hidden' : 'visible';
      $('img', item).style.transform = `translate(-50%,0) scale(${(1 + clamp(Math.abs(r), 0, 2) * 0.05).toFixed(3)})`;
      item.style.setProperty('--on', clamp(1 - Math.abs(r) * 2.2, 0, 1).toFixed(3));
      x += w + val(r, 'g') * fix;
    });
    const now = ((Math.round(s.x) % N) + N) % N;
    if (now !== at) {
      at = now;
      notes.forEach((n, i) => {
        n.classList.toggle('on', i === at);
        n.inert = i !== at;
      });
      items.forEach((n, i) => $('.seed-hit', n).setAttribute('aria-current', i === at));
    }
  };
  const run = engine((dt) => {
    const busy = hold ? true : spring(s, to, dt, 92, 17.5);
    if (Math.abs(s.v) < 0.002 && Math.abs(to - s.x) < 0.0008 && !hold) {
      s.x = to;
      s.v = 0;
      paint();
      return false;
    }
    paint();
    return busy;
  });
  const go = (d) => {
    to = Math.round(to) + d;
    run();
  };
  $('[data-prev]', root).onclick = () => go(-1);
  $('[data-next]', root).onclick = () => go(1);
  let moved = 0;
  items.forEach((it, i) => it.addEventListener('click', () => {
    if (moved > 5) return;
    const r = (((i - Math.round(to)) % N) + N) % N;
    go(r);
  }));
  view.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    hold = { x: e.clientX, s: s.x, id: e.pointerId };
    moved = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (!hold || e.pointerId !== hold.id) return;
    const d = e.clientX - hold.x;
    moved = Math.max(moved, Math.abs(d));
    if (moved < 5) return;
    const n = hold.s - (d / big) * 1.15;
    s.v = (n - s.x) * 30;
    s.x = n;
    run();
  });
  const up = (e) => {
    if (!hold || e.pointerId !== hold.id) return;
    hold = null;
    if (moved > 5) to = Math.round(s.x + clamp(s.v * 0.12, -0.6, 0.6));
    run();
  };
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  view.addEventListener('dragstart', (e) => e.preventDefault());
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  new ResizeObserver(() => {
    measure();
    paint();
  }).observe(view);
  measure();
  paint();
}
