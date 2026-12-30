/* The skills as stations on dashed lines: a site and a sentence go in, pages come out. Drawn in
   SVG for the width it gets. */
import {
  $$, still, loop, NS, html, MARK,
} from '../../scripts/dom.js';

const GOLD = '#E7A52D';
const ELECTRIC = '#1E489D';
const TRAY = '#1D2A43';
const DASH = '#5A729A';
const INK = '#F5F5F5';
const QUIET = '#9CABBD';

/* which routes light up each piece: a = redesign, b = migrate, x = both */
const ROUTE = { a: ['redesign'], b: ['migrate'], x: ['redesign', 'migrate'] };

/* trays: route, x, y, width, height, words, rows · chips: name, route, centre x, centre y, width
   · lines: route, points */
const WIDE = {
  box: [1232, 500],
  hub: [616, 236, 92],
  fs: 15,
  trays: [
    ['x', 330, 16, 186, 52, ['A live URL']],
    ['a', 640, 16, 336, 52, ['A sentence', 'References', 'Seed']],
    ['a', 40, 182, 208, 108, ['palette', 'type', 'motifs', 'voice', 'copy', 'tokens'], 3],
  ],
  chips: [['extract', 'a', 423, 122, 92], ['direct', 'a', 808, 122, 80], ['replica', 'b', 423, 292, 92], ['prototype', 'a', 850, 262, 108], ['migrate', 'x', 616, 352, 94], ['deploy', 'x', 792, 424, 88], ['rollout', 'x', 930, 424, 84]],
  lines: [
    ['a', [[423, 68], [423, 214], [570, 214]]],
    ['a', [[808, 68], [808, 214], [662, 214]]],
    ['a', [[377, 122], [144, 122], [144, 182]]],
    ['b', [[355, 68], [355, 292], [616, 292], [616, 282]]],
    ['a', [[662, 262], [1010, 262]]],
    ['x', [[616, 282], [616, 388], [616, 424], [440, 424]]],
    ['x', [[616, 282], [616, 424], [1010, 424]]],
  ],
  shot: [1010, 199, 190, 126],
  static: [252, 396, 188, 56],
  pages: [1010, 356, 190, 136],
};
const TALL = {
  box: [360, 700],
  hub: [180, 292, 76],
  fs: 13,
  trays: [
    ['x', 8, 10, 104, 44, ['A live URL']],
    ['a', 124, 10, 228, 44, ['A sentence', 'References', 'Seed']],
  ],
  chips: [['extract', 'a', 60, 110, 76], ['direct', 'a', 262, 110, 68], ['replica', 'b', 60, 170, 76], ['prototype', 'a', 292, 340, 90], ['migrate', 'x', 180, 392, 78], ['deploy', 'x', 262, 486, 74], ['rollout', 'x', 262, 540, 74]],
  lines: [
    ['a', [[60, 54], [60, 280], [142, 280]]],
    ['a', [[262, 54], [262, 280], [218, 280]]],
    ['b', [[60, 54], [60, 304], [142, 304]]],
    ['a', [[218, 300], [292, 300], [292, 392]]],
    ['x', [[180, 330], [180, 440], [80, 440], [80, 470]]],
    ['x', [[180, 330], [180, 440], [262, 440], [262, 580]]],
  ],
  shot: [232, 370, 120, 60],
  static: [8, 470, 150, 56],
  pages: [160, 566, 192, 122],
};

/* a path through the points with rounded corners */
function rounded(points, radius) {
  let d = `M${points[0].join(' ')}`;
  points.slice(1).forEach(([x, y], n) => {
    const next = points[n + 2];
    if (!next) {
      d += `L${x} ${y}`;
      return;
    }
    const [a, b] = points[n];
    const [c, e] = next;
    const r1 = Math.min(radius, Math.hypot(x - a, y - b) / 2);
    const r2 = Math.min(radius, Math.hypot(c - x, e - y) / 2);
    d += `L${x - Math.sign(x - a) * r1} ${y - Math.sign(y - b) * r1}Q${x} ${y} ${x + Math.sign(c - x) * r2} ${y + Math.sign(e - y) * r2}`;
  });
  return d;
}

function add(parent, name, attrs, text) {
  const e = document.createElementNS(NS, name);
  Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v));
  if (text !== undefined) e.textContent = text;
  parent.append(e);
  return e;
}

const rect = (parent, x, y, width, height, attrs) => add(parent, 'rect', {
  x, y, width, height, ...attrs,
});

export default function diagram(host, first) {
  let route = first;
  let plan = null;
  let lines = [];

  const set = (r) => {
    route = r;
    $$('.dg', host).forEach((g) => g.classList.toggle('off', !g.dataset.r.split(' ').includes(r)));
  };

  const build = () => {
    const next = host.clientWidth < 680 ? TALL : WIDE;
    if (next === plan) return;
    plan = next;
    const { fs } = plan;
    host.replaceChildren();
    const svg = add(host, 'svg', { viewBox: `0 0 ${plan.box.join(' ')}`, role: 'img', 'aria-label': host.dataset.label });
    const group = (r, c = '') => add(svg, 'g', { class: `dg${c}`, 'data-r': ROUTE[r].join(' ') });
    const label = (parent, x, y, words, attrs) => add(parent, 'text', {
      x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: INK, 'font-size': fs, 'font-weight': 500, ...attrs,
    }, words);
    const tray = (r, [x, y, w, h]) => {
      const g = group(r);
      rect(g, x, y, w, h, { rx: 6, fill: TRAY });
      return g;
    };

    /* the lines, each with two squares of data travelling on it */
    lines = plan.lines.map(([r, points]) => {
      const g = group(r);
      const path = add(g, 'path', {
        d: rounded(points, 14), fill: 'none', stroke: '#7F97C4', 'stroke-width': 1.4, 'stroke-dasharray': '3 4',
      });
      const dots = [0, 1].map(() => rect(g, 0, 0, 7, 7, { rx: 1, fill: GOLD, opacity: 0 }));
      return {
        path, dots, length: path.getTotalLength(), routes: ROUTE[r], off: Math.random(),
      };
    });

    /* what goes in, and what extract finds */
    plan.trays.forEach(([r, x, y, w, h, words, rows]) => {
      const g = tray(r, [x, y, w, h]);
      const pad = 7;
      const cols = rows ? 2 : words.length;
      const room = w - pad * (cols + 1);
      const sizes = words.map((s) => s.length + 3);
      const total = sizes.reduce((a, b) => a + b, 0);
      const ch = (h - pad * ((rows || 1) + 1)) / (rows || 1);
      let cx = x + pad;
      words.forEach((s, i) => {
        const cw = rows ? room / cols : (room * sizes[i]) / total;
        const xx = rows ? x + pad + (i % cols) * (cw + pad) : cx;
        const yy = y + pad + Math.floor(i / cols) * (ch + pad);
        cx += cw + pad;
        if (rows) {
          rect(g, xx, yy, cw, ch, {
            rx: 4, fill: 'none', stroke: DASH, 'stroke-dasharray': '3 3', opacity: 0.6,
          });
        }
        const c = add(g, 'g', { class: rows ? 'dg-swap' : '', style: `--i:${i}` });
        rect(c, xx, yy, cw, ch, { rx: 4, fill: '#2A3F70' });
        label(c, xx + cw / 2, yy + ch / 2, s, { 'font-size': fs - (rows || plan === TALL ? 2 : 1) });
      });
    });

    /* what comes out: the prototype, static HTML, the site */
    const [sx, sy, sw, sh] = plan.shot;
    const shot = add(tray('a', plan.shot), 'image', {
      x: sx + 7, y: sy + 7, width: sw - 14, height: sh - 14, href: `${window.hlx.codeBasePath}/images/frescopa/after-small.webp`, preserveAspectRatio: 'xMidYMid slice',
    });
    shot.style.clipPath = 'inset(0 round 4px)';
    const [hx, hy, hw, hh] = plan.static;
    const files = tray('x', plan.static);
    label(files, hx + hw / 2, hy + hh / 2 - 9, 'Static HTML');
    label(files, hx + hw / 2, hy + hh / 2 + 10, 'any host', { fill: QUIET, 'font-weight': 400, 'font-size': fs - 2 });
    const [px, py, pw, ph] = plan.pages;
    const site = tray('x', plan.pages);
    label(site, px + pw / 2, py + 18, 'AEM Edge Delivery', { 'font-size': fs - 1 });
    const cw = (pw - 14 - 6 * 5) / 6;
    const ch = (ph - 42 - 6 * 2) / 3;
    for (let i = 0; i < 18; i += 1) {
      const xx = px + 7 + (i % 6) * (cw + 6);
      const yy = py + 35 + Math.floor(i / 6) * (ch + 6);
      rect(site, xx, yy, cw, ch, {
        rx: 3, fill: 'none', stroke: DASH, 'stroke-dasharray': '3 3',
      });
      const page = add(site, 'g', { class: 'dg-page', style: `--i:${i}` });
      rect(page, xx, yy, cw, ch, { rx: 3, fill: ELECTRIC });
      rect(page, xx + 4, yy + 5, cw - 8, 3, { fill: GOLD });
      rect(page, xx + 4, yy + 11, (cw - 8) * 0.7, 2, { fill: QUIET });
    }

    /* the skills, and Stardust in the middle */
    plan.chips.forEach(([name, r, x, y, w]) => {
      const g = group(r);
      const h = plan === TALL ? 30 : 36;
      rect(g, x - w / 2, y - h / 2, w, h, { rx: 4, fill: ELECTRIC });
      label(g, x, y, name);
    });
    const [ux, uy, uw] = plan.hub;
    const hub = html(MARK);
    Object.entries({
      x: ux - uw / 2, y: uy - uw / 2, width: uw, height: uw, class: 'dg-hub',
    }).forEach(([k, v]) => hub.setAttribute(k, v));
    svg.append(hub);
    set(route);
  };
  build();
  new ResizeObserver(build).observe(host);

  if (!still) {
    loop(host, (t) => lines.forEach((l) => {
      const on = l.routes.includes(route);
      l.dots.forEach((dot, i) => {
        if (!on) {
          dot.setAttribute('opacity', 0);
          return;
        }
        const k = (t * (90 / l.length) + l.off + i / 2) % 1;
        const q = l.path.getPointAtLength(k * l.length);
        dot.setAttribute('x', q.x - 3.5);
        dot.setAttribute('y', q.y - 3.5);
        dot.setAttribute('opacity', Math.min(1, k * 8, (1 - k) * 8));
      });
    }));
  }
  return { set };
}
