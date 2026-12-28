/* Small tools every block shares: queries, elements, icons, animation loops, tabs and copy
   buttons. */
export const NS = 'http://www.w3.org/2000/svg';
export const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, r) => (r || document).querySelector(s);
export const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const esc = (s) => String(s).replace(
  /[&<>"]/g,
  (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
  })[c],
);
/* 16 px line icons, drawn in the text colour */
const svg = (d, c = '') => `<svg class="ic${c}" viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`;
export const ICONS = {
  arrow: svg('<path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5"/>'),
  back: svg('<path d="M14 8H3m4.5-4.5L3 8l4.5 4.5"/>'),
  open: svg('<path class="ne" d="M9.5 3H13v3.5"/><path class="sw" d="M6.5 13H3V9.5"/>'),
  close: svg('<path d="m4 4 8 8M12 4l-8 8"/>'),
  check: svg('<path d="m3 8.5 3.3 3.3L13 4.8"/>'),
  copy: svg('<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-1h-8v8h1"/>'),
  menu: svg('<path d="M2 4.5h12M2 8h12M2 11.5h12"/>'),
  send: svg('<path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"/>'),
  spin: svg('<path d="M8 2a6 6 0 1 1-6 6"/>', ' spin'),
  text: svg('<path d="M3 4.5V3h10v1.5M8 3v10M6 13h4"/>'),
  box: svg('<rect x="2.5" y="3" width="11" height="10" rx="1.5"/>'),
  page: svg('<path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/>'),
  pointer: svg('<path d="m3.500 3 9 3.600-3.900 1.500L7 12z"/>'),
  board: svg('<rect x="2" y="5.5" width="5" height="5" rx="1"/><rect x="10" y="2" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><path d="M7 8h1.5V4H10M8.5 8v4H10"/>'),
  phone: svg('<rect x="4.5" y="1.8" width="7" height="12.4" rx="1.6"/><path d="M7.3 11.9h1.4"/>'),
  versions: svg('<path d="M8 2 14 5 8 8 2 5zM2.5 8 8 10.8 13.5 8M2.500 11 8 13.800 13.500 11"/>'),
};
/* the Stardust mark; --mk is the colour of its tile */
export const MARK = `<svg class="mark" viewBox="0 0 280 280" aria-hidden="true"><rect width="280" height="280" rx="48" fill="var(--mk, #121b2e)"/><g fill="#e7a52d">
<path d="M128 34h24v24h-24zM128 222h24v24h-24zM34 128h24v24H34zM222 128h24v24h-24z"/>
<path opacity=".75" d="M128 62h24v24h-24zM128 194h24v24h-24zM62 128h24v24H62zM194 128h24v24h-24z"/>
<path opacity=".55" d="M128 90h24v24h-24zM128 166h24v24h-24zM90 128h24v24H90zM166 128h24v24h-24zM82 82h18v18H82zM180 82h18v18h-18zM82 180h18v18H82zM180 180h18v18h-18z"/>
</g><path fill="#f6ddb0" d="M118 118h44v44h-44z"/></svg>`;

/* an element with a class and children: nodes move, strings become text, empty values are left
   out */
export function el(tag, className, ...children) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return e;
}

/* elements from the page's own markup (never from authored text) */
export function html(markup) {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.childElementCount === 1 ? t.content.firstElementChild : t.content;
}

/* a button that copies: what() gives the text when it is pressed, the label answers for a moment */
export function copies(button, what) {
  button.setAttribute('role', 'button');
  button.append(html(ICONS.copy));
  const label = [...button.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
  let was = null;
  const press = async (e) => {
    const text = what();
    if (!text) return;
    e.preventDefault();
    e.stopPropagation();
    let said = 'Copied';
    try { await navigator.clipboard.writeText(text); } catch (x) { said = 'Copy it below'; button.closest('main')?.querySelector('#install')?.scrollIntoView(); }
    if (!label) return;
    if (was === null) was = label.data;
    label.data = said;
    setTimeout(() => { if (was !== null) label.data = was; was = null; }, 1400);
  };
  button.addEventListener('click', press);
  button.addEventListener('keydown', (e) => { if (e.key === ' ') press(e); });
}
/* run fn(seconds, dt) while the node is on screen; one frame only when motion is off */
export function loop(node, fn, frame) {
  let on = false;
  let id = 0;
  let last = 0;
  const t0 = performance.now();
  const tick = (n) => {
    if (!on) return;
    const dt = Math.min(0.05, (n - last) / 1000 || 0.016);
    last = n;
    fn((n - t0) / 1000, dt);
    if (!still) id = requestAnimationFrame(tick);
  };
  new IntersectionObserver(
    (e) => {
      const v = e[e.length - 1].isIntersecting;
      if (v === on) return;
      on = v;
      cancelAnimationFrame(id);
      if (on) {
        last = performance.now();
        id = requestAnimationFrame(tick);
      }
    },
    { rootMargin: '80px' },
  ).observe(node);
  return () => {
    if (still) fn(frame || 8, 0.016);
  };
}
/* smoothed pointer over an element, in 0..1; on = 0..1 presence */
export function pointer(node) {
  const p = {
    x: 0.5, y: 0.5, on: 0, tx: 0.5, ty: 0.5, ton: 0,
  };
  node.addEventListener('pointermove', (e) => {
    const r = node.getBoundingClientRect();
    p.tx = (e.clientX - r.left) / r.width;
    p.ty = (e.clientY - r.top) / r.height;
    if (!p.ton) {
      p.x = p.tx;
      p.y = p.ty;
    }
    p.ton = 1;
  });
  node.addEventListener('pointerleave', () => {
    p.ton = 0;
  });
  p.step = (dt, k) => {
    const f = 1 - Math.exp(-dt * (k || 6));
    p.x += (p.tx - p.x) * f;
    p.y += (p.ty - p.y) * f;
    p.on += (p.ton - p.on) * f;
  };
  return p;
}
/* one rAF per component, asleep when nothing moves */
export const engine = (step) => {
  let id = 0;
  let last = 0;
  const tick = (n) => {
    const dt = Math.min(0.032, (n - last) / 1000 || 0.016);
    last = n;
    id = step(dt) ? requestAnimationFrame(tick) : 0;
  };
  return () => {
    if (!id) {
      last = performance.now();
      id = requestAnimationFrame(tick);
    }
  };
};
export const spring = (s, to, dt, k, d) => {
  if (still) {
    s.v = 0;
    s.x = to;
    return false;
  }
  s.v += ((to - s.x) * k - s.v * d) * dt;
  s.x += s.v * dt;
  if (Math.abs(s.v) < 0.01 && Math.abs(to - s.x) < 0.01) {
    s.x = to;
    s.v = 0;
    return false;
  }
  return true;
};
export function tabs(root, fn) {
  const b = $$('[role=tab]', root);
  const pick = (i, f) => {
    b.forEach((x, j) => {
      x.setAttribute('aria-selected', i === j);
      x.tabIndex = i === j ? 0 : -1;
    });
    if (f) b[i].focus();
    fn(i, b[i]);
  };
  b.forEach((x, i) => {
    x.addEventListener('click', () => pick(i));
    x.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) {
        e.preventDefault();
        pick((i + d + b.length) % b.length, true);
      }
    });
  });
  return pick;
}
