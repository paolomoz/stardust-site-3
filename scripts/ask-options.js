/* PROTOTYPE, to pick one: three looks for the prompt that goes on from the name of the selected
   part. ?ask=a|b|c, or the switch at the lower left. The one that is picked moves into live.js. */
import {
  $, $$, el, html, still,
} from './dom.js';

const LOOKS = { a: 'One line', b: 'The tag writes', c: 'Instrument' };
const svg = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`;
const RETURN = svg('<path d="M12.5 3.500V7a2 2 0 0 1-2 2H3.500M6.200 6.300 3.500 9l2.700 2.700"/>');
const NEXT = svg('<path d="m5 6.500 3-3 3 3M5 9.500l3 3 3-3"/>');
const BOLD = svg('<path d="M5 3h3.700a2.400 2.400 0 0 1 0 4.900H5zM5 7.900h4.300a2.550 2.550 0 0 1 0 5.100H5z"/>');
const SIZE = svg('<path d="M1.800 12.500 5.200 4l3.400 8.500M3 9.700h4.400M12 12.500V4.200M9.900 6.300 12 4.200l2.100 2.100"/>');

const key = new URLSearchParams(window.location.search).get('ask');
let look = LOOKS[key] ? key : 'a';
let redraw = () => {};
let fit = () => {};
const phone = window.matchMedia('(width <= 760px)');

/* A: frame and tab are one outline. Its corners as points, then each corner rounded. */
const round = (points, r) => {
  const pts = points.filter((p, i) => {
    const q = points[(i + 1) % points.length];
    return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.5;
  });
  const to = (p, q, k) => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const t = Math.min(k, d / 2) / d;
    return `${(p[0] + (q[0] - p[0]) * t).toFixed(1)} ${(p[1] + (q[1] - p[1]) * t).toFixed(1)}`;
  };
  return `${pts.map((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length];
    const b = pts[(i + 1) % pts.length];
    return `${i ? 'L' : 'M'}${to(p, a, r)}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${to(p, b, r)}`;
  }).join('')}Z`;
};

const near = (v, edge) => (Math.abs(v - edge) < 20 ? edge : v);

export const outline = (sel, r, left, w) => {
  redraw = () => outline(sel, r, left, w);
  if (look !== 'a') return;
  let line = $('.lv-line', sel);
  if (!line) {
    line = html('<svg class="lv-line" aria-hidden="true"><path pathLength="1"/></svg>');
    sel.append(line);
  }
  const head = $('.lv-head', sel);
  const flush = sel.classList.contains('flush');
  const [x0, y0] = flush ? [1, 1] : [-10, -6];
  const [x1, y1] = [r.width - x0, r.height - y0];
  const ta = Math.min(left, x0);
  const tb = near(left + w, x1);
  const ty = y0 - head.offsetHeight;
  const sug = $('.lv-sug', head);
  const shelf = phone.matches && head.matches(':focus-within') && sug;
  const sb = shelf ? near(x0 + sug.offsetWidth, x1) : x0;
  const sy = shelf ? y1 + sug.offsetHeight : y1;
  $('path', line).setAttribute('d', round([
    [ta, ty], [tb, ty], [tb, y0], [x1, y0], [x1, y1],
    [sb, y1], [sb, sy], [x0, sy], [x0, y0], [ta, y0],
  ], 9));
};

/* B: the request is written in the tag. The next suggestion stands there: Enter asks for it. */
const write = ({ under, p, run }) => {
  const f = $('form', under);
  const input = $('input', f);
  const ghost = el('span', 'lv-ghost');
  ghost.setAttribute('aria-hidden', 'true');
  input.placeholder = ' ';
  input.after(ghost);
  $('.lv-send', f).innerHTML = RETURN;
  const label = $('label', f);
  const ask = label.textContent;
  let i = 0;
  fit = (text) => {
    const { say } = p.asks[i];
    ghost.textContent = input.value || (text ?? say);
    f.classList.toggle('typed', !!input.value);
    label.textContent = `${ask}. Enter asks for: ${say}`;
    f.style.setProperty('--w', `${Math.ceil(ghost.offsetWidth) + 2}px`);
  };
  const go = (d) => {
    i = (i + d + p.asks.length) % p.asks.length;
    fit();
    if (!still) {
      ghost.animate(
        [{ transform: `translateY(${d * 70}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 320, easing: 'cubic-bezier(0.165, 0.84, 0.44, 1)' },
      );
    }
  };
  if (p.asks.length > 1) {
    const next = html(`<button type="button" class="lv-next" aria-label="Another suggestion">${NEXT}</button>`);
    next.onclick = () => go(1);
    $('.lv-send', f).before(next);
  }
  const send = f.onsubmit;
  f.onsubmit = (e) => {
    if (input.value.trim()) {
      send(e);
      fit();
      return;
    }
    e.preventDefault();
    run(p, i);
    if (p.asks.length > 1) go(1);
  };
  input.oninput = () => fit();
  input.onkeydown = (e) => {
    if (input.value) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      go(e.key === 'ArrowDown' ? 1 : -1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      input.value = p.asks[i].say;
      fit();
    }
  };
  fit();
  document.fonts.ready.then(() => fit());
};

/* C: each suggestion is a tool with its name on hover; a colour shows itself */
const tools = ({ under, p }) => $$('.lv-sug button', under).forEach((b, i) => {
  const { say, css } = p.asks[i];
  let icon = SIZE;
  if (css['font-weight']) icon = BOLD;
  if (css.color) icon = `<i class="lv-dot" style="background:${css.color}"></i>`;
  b.setAttribute('aria-label', say);
  b.innerHTML = `${icon}<span class="lv-tip" aria-hidden="true">${say}</span>`;
});

export const dress = (x) => {
  const layer = x.sel.parentElement;
  Object.keys(LOOKS).forEach((k) => layer.classList.toggle(`ask-${k}`, k === look));
  layer.classList.toggle('on-night', !!x.el.closest('.hero,.night,.dusk'));
  fit = () => {};
  if (look === 'b') write(x);
  if (look === 'c') tools(x);
  const line = $('.lv-line', x.sel);
  if (line) line.remove();
  if ('redraws' in x.head.dataset) return;
  x.head.dataset.redraws = '';
  ['focusin', 'focusout'].forEach((t) => {
    x.head.addEventListener(t, () => requestAnimationFrame(() => redraw()));
  });
};

/* the example, once, letter by letter */
export const typeOnce = (input, text) => {
  if (still || !input) return;
  const rest = input.placeholder;
  const show = look === 'b' ? (t) => fit(t) : (t) => { input.placeholder = t === undefined ? rest : `${t}|`; };
  let at = 0;
  let timer = 0;
  const stop = () => {
    clearTimeout(timer);
    show();
    input.removeEventListener('focus', stop);
  };
  const step = () => {
    at += 1;
    show(text.slice(0, at));
    timer = at < text.length ? setTimeout(step, 70) : setTimeout(stop, 2200);
  };
  if (look === 'b') show('');
  input.addEventListener('focus', stop);
  timer = setTimeout(step, 1100);
};

export const switcher = (again) => {
  const bar = el('nav', 'ask-switch');
  bar.setAttribute('aria-label', 'Prototype: three looks');
  bar.innerHTML = Object.entries(LOOKS).map(([k, v]) => `<button type="button" data-k="${k}"><b>${k.toUpperCase()}</b> <span>${v}</span></button>`).join('');
  const mark = () => $$('button', bar).forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === look));
  bar.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    look = b.dataset.k;
    const u = new URL(window.location.href);
    u.searchParams.set('ask', look);
    window.history.replaceState(null, '', u);
    mark();
    again();
  };
  mark();
  document.body.append(bar);
};
