import {
  $, $$, esc, still, NS, ICONS,
} from '../../scripts/dom.js';
import { closest } from '../../scripts/ask.js';
import { NOTE } from '../../scripts/live.js';
/* ---------- the board: a page and its variants, drawn by the page's own code ---------- */
export default function board(root, cfg) {
  const view = $('.bd-view', root);
  const world = $('.bd-world', root);
  const svg = $('.bd-lines', root);
  const zoom = $('.bd-z', root);
  const FW = 1100;
  const FH = 780;
  const cam = { x: 0, y: 0, z: 0.3 };
  let to = { ...cam };
  let id = 0;
  const frames = [];
  let picked = null;
  let moved = 0;
  const paint = () => {
    world.style.transform = `translate(${cam.x.toFixed(2)}px,${cam.y.toFixed(2)}px) scale(${cam.z.toFixed(4)})`;
    root.style.setProperty('--iz', (1 / cam.z).toFixed(4));
    view.style.backgroundPosition = `${cam.x % 18}px ${cam.y % 18}px`;
    zoom.textContent = `${Math.round(cam.z * 100)}%`;
  };
  const go = () => {
    cancelAnimationFrame(id);
    if (still) {
      Object.assign(cam, to);
      paint();
      return;
    }
    let last = performance.now();
    const f = (t) => {
      const k = 1 - Math.exp((-(t - last) / 1000) * 9);
      last = t;
      let d = 0;
      ['x', 'y', 'z'].forEach((a) => {
        cam[a] += (to[a] - cam[a]) * k;
        d += Math.abs(to[a] - cam[a]) * (a === 'z' ? 900 : 1);
      });
      paint();
      if (d > 0.3) id = requestAnimationFrame(f);
      else {
        Object.assign(cam, to);
        paint();
      }
    };
    id = requestAnimationFrame(f);
  };
  const rectOf = (list) => {
    const x0 = Math.min(...list.map((f) => f.x));
    const y0 = Math.min(...list.map((f) => f.y));
    return [
      x0,
      y0,
      Math.max(...list.map((f) => f.x + FW)) - x0,
      Math.max(...list.map((f) => f.y + FH)) - y0,
    ];
  };
  const fit = (list, max) => {
    const W = view.clientWidth;
    const H = view.clientHeight;
    const [x, y, w, h] = rectOf(list);
    const small = W < 640;
    const top = 98;
    const bottom = (small ? 196 : 168) + (cfg.low || 0);
    const z = Math.min((W - (small ? 40 : 96)) / w, (H - top - bottom) / h, max || 1);
    to = { z, x: (W - w * z) / 2 - x * z, y: top + (H - top - bottom - h * z) / 2 - y * z };
    go();
  };
  const lines = () => {
    svg.textContent = '';
    frames
      .filter((f) => f.from)
      .forEach((f) => {
        const a = f.from;
        const p = document.createElementNS(NS, 'path');
        const x1 = a.x + FW + 40;
        const y1 = a.y + FH / 2;
        const x2 = f.x - 40;
        const y2 = f.y + FH / 2;
        const m = (x1 + x2) / 2;
        p.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
        if (f === picked) p.classList.add('on');
        svg.append(p);
      });
  };
  const layout = () => {
    const kids = frames.filter((f) => f.from);
    const cols = kids.length > (cfg.low ? 2 : 3) ? 2 : 1;
    const rows = Math.ceil(kids.length / cols);
    const tall = view.clientWidth < 640;
    kids.forEach((f, i) => {
      if (tall) {
        f.x = FW + 340;
        f.y = i * (FH + 380) - ((kids.length - 1) * (FH + 380)) / 2;
      } else {
        const c = i % cols;
        const r = Math.floor(i / cols);
        f.x = FW + 420 + c * (FW + 200);
        f.y = r * (FH + 230) - ((rows - 1) * (FH + 230)) / 2;
      }
      f.el.style.transform = `translate(${f.x}px,${f.y}px)`;
    });
    lines();
  };
  const pick = (f, quiet) => {
    picked = f;
    frames.forEach((g) => {
      g.el.classList.toggle('on', g === f);
      g.hit.setAttribute('aria-pressed', g === f);
    });
    lines();
    $('.bd-at', root).textContent = f ? f.name : 'Home';
    if (f && f.did && !quiet) $('.bd-say', root).textContent = f.did;
    if (!quiet && f) fit([f], 0.9);
  };
  const add = (v, from, wait) => {
    const el = document.createElement('div');
    el.className = `bf${from ? ' kid' : ''}${wait ? ' wait' : ''}`;
    el.innerHTML = `<span class="bf-pill">${from ? `<i>${frames.length}</i>` : ICONS.page}<b>${esc(v.name)}</b><small>${esc(v.sub)}</small></span><div class="bf-page"><div class="shop ${v.cls}" aria-hidden="true" inert>${cfg.shop}</div></div><button type="button" class="bf-hit" aria-label="${esc(v.name)}, ${esc(v.sub)}"></button>`;
    world.append(el);
    const f = {
      ...v, el, from, x: 0, y: 0, hit: $('.bf-hit', el),
    };
    frames.push(f);
    f.hit.addEventListener('click', () => {
      if (moved > 5) return;
      if (picked === f && Math.abs(to.z - cam.z) < 0.01 && picked) {
        pick(null);
        fit(frames);
      } else pick(f);
    });
    layout();
    return f;
  };
  let hold = null;
  view.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('.bd-dock,.bd-head')) return;
    hold = {
      x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, id: e.pointerId,
    };
    moved = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (!hold || hold.id !== e.pointerId) return;
    moved = Math.max(moved, Math.hypot(e.clientX - hold.x, e.clientY - hold.y));
    if (moved < 5) return;
    root.classList.add('drag');
    to = { z: cam.z, x: hold.cx + e.clientX - hold.x, y: hold.cy + e.clientY - hold.y };
    Object.assign(cam, to);
    paint();
  });
  const up = () => {
    hold = null;
    root.classList.remove('drag');
  };
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  const zoomAt = (k, x, y) => {
    const z = Math.max(0.12, Math.min(1, to.z * k));
    const q = z / to.z;
    to = { z, x: x - (x - to.x) * q, y: y - (y - to.y) * q };
    go();
  };
  view.addEventListener(
    'wheel',
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = view.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.006), e.clientX - r.left, e.clientY - r.top);
    },
    { passive: false },
  );
  $('[data-z=in]', root).onclick = () => zoomAt(1.35, view.clientWidth / 2, view.clientHeight / 2);
  $('[data-z=out]', root).onclick = () => zoomAt(1 / 1.35, view.clientWidth / 2, view.clientHeight / 2);
  $('[data-z=fit]', root).onclick = () => {
    pick(null);
    fit(frames);
  };
  const base = add({ name: 'Home', sub: 'live page', cls: '' }, null);
  cfg.start.forEach((k) => add(cfg.looks[k], base));
  const used = new Set(cfg.start);
  const sug = $('.bd-sug', root);
  const say = $('.bd-say', root);
  const refresh = () => {
    $$('button', sug).forEach((b) => {
      b.hidden = used.has(b.dataset.k);
    });
  };
  const make = (k) => {
    if (used.has(k)) {
      const f = frames.find((g) => g.cls === cfg.looks[k].cls);
      pick(f);
      return;
    }
    used.add(k);
    refresh();
    const f = add(cfg.looks[k], base, true);
    say.textContent = `Drawing ${cfg.looks[k].name}…`;
    pick(f, true);
    fit(frames);
    setTimeout(
      () => {
        f.el.classList.remove('wait');
        say.textContent = cfg.looks[k].did;
      },
      still ? 0 : 1500,
    );
  };
  $$('button', sug).forEach((b) => {
    b.onclick = () => make(b.dataset.k);
  });
  const f = $('.bd-dock form', root);
  f.onsubmit = (e) => {
    e.preventDefault();
    const v = $('input', f).value.trim();
    if (!v) return;
    const keys = Object.keys(cfg.looks);
    const i = closest(
      v,
      keys.map((k) => cfg.looks[k]),
    );
    if (i < 0) say.textContent = NOTE;
    else {
      $('input', f).value = '';
      make(keys[i]);
    }
  };
  refresh();
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      pick(null);
      fit(frames);
    }
  });
  let w = 0;
  new ResizeObserver(() => {
    if (view.clientWidth === w) return;
    w = view.clientWidth;
    layout();
    if (picked) fit([picked], 0.9);
    else fit(frames);
  }).observe(view);
  pick(null, true);
  layout();
  fit(frames);
  Object.assign(cam, to);
  paint();
  return { make, pick };
}
