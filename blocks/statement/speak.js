import {
  $, $$, esc, loop, still,
} from '../../scripts/dom.js';
/* Type that is alive: each letter keeps its own cell, so weight can move through a line without
   moving the line. A wave leaves the full stop every few seconds; near the pointer the letters
   grow heavier. */
export default function speak(p, w) {
  const words = w.textContent.trim().slice(0, -1).split(' ');
  w.innerHTML = `<span class="vh">${esc(words.join(' '))}.</span>${words.map((x, i) => `<span class="w" aria-hidden="true">${[...x].map((c) => `<span class="c">${esc(c)}</span>`).join('')}${i === words.length - 1 ? '<i></i>' : ''}</span>`).join(' ')}`;
  const cs = $$('.c', w);
  const stop = $('i', w);
  const m = {
    x: 0, y: 0, on: 0, to: 0,
  };
  let at = [];
  let base = 300;
  let wide = 0;
  let end = [0, 0];
  let F = 0;
  let W = 0;
  let t = 0;
  let cell = 0;
  const heavy = new Map();
  const far = (a) => Math.hypot(end[0] - a[0], (end[1] - a[1]) * 1.6);
  const measure = () => {
    const g = getComputedStyle(p);
    base = +g.fontWeight;
    F = parseFloat(g.fontSize);
    W = p.clientWidth;
    cs.forEach((c) => {
      c.style.width = 'auto';
      c.style.fontWeight = Math.min(900, base + 110);
    });
    const ws = cs.map((c) => c.getBoundingClientRect().width / F);
    cs.forEach((c, i) => {
      c.style.width = `${ws[i].toFixed(4)}em`;
      c.style.fontWeight = still ? '' : base;
      heavy.set(c, base);
    });
    cell = base;
    const o = p.getBoundingClientRect();
    at = cs.map((c) => {
      const r = c.getBoundingClientRect();
      return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top];
    });
    const r = stop.getBoundingClientRect();
    end = [r.left - o.left, r.top - o.top];
    wide = Math.max(...at.map(far));
  };
  measure();
  if (document.fonts) document.fonts.ready.then(measure);
  new ResizeObserver(() => {
    if (parseFloat(getComputedStyle(p).fontSize) !== F || p.clientWidth !== W) measure();
  }).observe(p);
  if (still) return;
  const host = p.closest('.section');
  host.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const o = p.getBoundingClientRect();
    m.x = e.clientX - o.left;
    m.y = e.clientY - o.top;
    m.to = 1;
  });
  host.addEventListener('pointerleave', () => {
    m.to = 0;
  });
  loop(p, (_, dt) => {
    t += dt;
    m.on += (m.to - m.on) * (1 - Math.exp(-dt * 5));
    {
      const b = +getComputedStyle(p).fontWeight;
      if (b === base && b !== cell) measure();
      base = b;
    }
    const R = F * 2.1;
    const k = t % 7.5;
    const front = ((k - 0.5) / 4.6) * (wide + R * 2) - R;
    stop.style.transform = `scale(${(1 + 0.45 * Math.exp(-(((k - 0.45) / 0.22) ** 2))).toFixed(3)})`;
    cs.forEach((c, i) => {
      const wave = 230 * Math.exp(-(((far(at[i]) - front) / (R * 0.8)) ** 2));
      const d = (at[i][0] - m.x) ** 2 + (at[i][1] - m.y) ** 2;
      const near = 420 * m.on * Math.exp(-d / (R * R));
      const v = Math.round(Math.min(900, base + Math.max(wave * (1 - m.on * 0.6), near)) / 4) * 4;
      if (v !== heavy.get(c)) {
        heavy.set(c, v);
        c.style.fontWeight = v;
      }
    });
  });
}
