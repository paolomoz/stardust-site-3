/**
 * step — one chapter step on its route line: name + command, title, body, beside its live
 * product mock; facts and the GitHub link under the copy. The mock assembles once from squares
 * when it enters the viewport.
 * Contract: design/components/step.json (rules and authoring rows: step.md).
 */
import {
  MOCKS, el, slot, token,
} from '../../scripts/stardust.js';

/* ---- squares reassembling: the window assembles once from a field of small squares that streams
   in from its route's line and lands on a grid; then the real window takes over. One canvas per
   window, drawn only while it plays (about 1.1s), removed after. Reduced motion, no
   IntersectionObserver or any error: the window is simply there. */
const FLY = 620; const SPREAD = 420; const TOTAL = FLY + SPREAD;
const show = (w) => w.classList.remove('sq-wait');
const rnd = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
let tints = null;
// the window's own darks, with a little gold and starlight
const TINTS = ['umbra', 'umbra', 'umbra', 'umbra', 'penumbra', 'penumbra', 'rule', 'steel', 'gold', 'starlight'];
const tileTints = () => TINTS.map((n) => token(`--color-${n}`) || '#000');

function play(w) {
  const r = w.getBoundingClientRect();
  const W = Math.round(r.width); const H = Math.round(r.height);
  if (!W || !H) { show(w); return; }
  const vw = document.documentElement.clientWidth;
  const fromRight = !!w.closest('.chapter--b');
  const M = Math.max(0, Math.min(72, Math.floor(r.left), Math.floor(vw - r.right)));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const c = el('canvas', 'sq-canvas');
  c.setAttribute('aria-hidden', 'true');
  c.width = Math.round((W + 2 * M) * dpr); c.height = Math.round((H + 2 * M) * dpr);
  Object.assign(c.style, {
    left: `${-M}px`, top: `${-M}px`, width: `${W + 2 * M}px`, height: `${H + 2 * M}px`,
  });
  const g = c.getContext('2d');
  if (!g) { show(w); return; }
  g.scale(dpr, dpr);
  tints = tints || tileTints();
  let S = 20;
  if (W < 480) S = 16; else if (W > 900) S = 28;
  const cols = Math.ceil(W / S); const rows = Math.ceil(H / S); const sq = []; let i = 0;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const a = rnd(i); const b = rnd(i + 0.5); const k = rnd(i + 0.25); i += 1;
      const u = fromRight ? 1 - (x + 0.5) / cols : (x + 0.5) / cols; // 0 at the route's line
      const v = (y + 0.5) / rows - 0.5;
      sq.push({
        x: x * S,
        y: y * S,
        w: Math.min(S, W - x * S),
        h: Math.min(S, H - y * S),
        // start: a loose field hanging off the line, spread wider than the window, drifting up
        dx: (fromRight ? 1 : -1) * (M * 0.9 + u * W * 0.22 + a * 40),
        dy: v * H * 0.45 + (b - 0.5) * 90 - 24,
        delay: (u * 0.82 + a * 0.18) * SPREAD,
        tint: tints[Math.floor(k * tints.length)],
      });
    }
  }
  w.append(c);
  let t0 = 0; let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    w.classList.add('sq-in');
    show(w);
    c.style.opacity = '0';
    setTimeout(() => { c.remove(); w.classList.remove('sq-in'); }, 320);
  };
  const frame = (now) => {
    if (done) return;
    if (!t0) t0 = now;
    const t = now - t0;
    g.clearRect(0, 0, W + 2 * M, H + 2 * M);
    for (let n = 0; n < sq.length; n += 1) {
      const q = sq[n]; let p = (t - q.delay) / FLY;
      if (p > 0) {
        if (p > 1) p = 1;
        const e = p === 1 ? 1 : 1 - 2 ** (-10 * p);
        const sc = 0.3 + 0.7 * e; const ww = q.w * sc; const hh = q.h * sc;
        const gap = e < 1 ? 1 : 0;
        g.globalAlpha = Math.min(1, p * 4);
        g.fillStyle = e > 0.9 ? tints[0] : q.tint;
        const px = M + q.x + q.dx * (1 - e) + (q.w - ww) / 2;
        const py = M + q.y + q.dy * (1 - e) + (q.h - hh) / 2;
        g.fillRect(px, py, ww - gap, hh - gap);
      }
    }
    g.globalAlpha = 1;
    if (t >= TOTAL) finish(); else requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  setTimeout(finish, TOTAL + 900); // never leave a window hidden (background tab, stalled frames)
}

let io = null;
function assemble(w) {
  if (!w.firstElementChild || !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches
    || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;
  try {
    io = io || new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      try { play(en.target); } catch (err) { show(en.target); }
    }), { threshold: 0.3 });
    w.classList.add('sq-wait');
    io.observe(w);
  } catch (err) {
    show(w);
  }
}

export default async function decorate(block) {
  const rows = [...block.children].map((r) => r.firstElementChild);
  const name = block.querySelector('h3');
  const title = block.querySelector('h4');
  const cmd = [...block.querySelectorAll('p')].find((p) => p.querySelector('code') && !p.closest('ul'));
  const body = rows[3]?.querySelector('p');
  const mockLines = [...(rows[4]?.querySelectorAll(':scope > p') || [])];
  const list = block.querySelector('ul');
  const link = [...block.querySelectorAll('p a')].pop();
  const key = (name?.textContent || '').trim().toLowerCase();

  const mock = el('div', 'step__mock', MOCKS[key] ? MOCKS[key](mockLines) : null);
  block.replaceChildren(
    el(
      'div',
      'step__copy',
      el('div', 'step__name', slot(name, 'step__name-t'), slot(cmd, 'step__name-c')),
      slot(title, 'card-course__title'),
      slot(body, 'card-course__desc'),
    ),
    mock,
    el('div', 'step__list', slot(list, 'step__facts'), slot(link?.closest('p'), 'step__link')),
  );
  assemble(mock);
}
