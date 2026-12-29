/* The canvas: a section, or the whole page, steps out of the page and becomes a frame on a board.
   Variants asked for in words are drawn beside it with the page's own markup and styles (a copy
   that wears a look, looks.js), any of them can be the start of the next one, and one goes back
   into the page. Nothing on the page changes until then. */
import {
  $, $$, clamp, el, esc, still, ICONS,
} from './dom.js';
import { prompt, takes } from './live.js';
import { loadCSS } from './aem.js';
import {
  alike, crossed, readLook, wear,
} from './looks.js';

const TAG = 34; /* px over a frame for its name */
const GAP = 34;
const LAND = 460; /* ms for a frame to land on its place in the page */
const wait = (ms) => new Promise((ok) => { setTimeout(ok, still ? 0 : ms); });

/* a copy to look at: no ids, no dialogs, nothing to act on; canvases as they are now */
const copy = (node) => {
  const c = node.cloneNode(true);
  const from = $$('canvas', node);
  $$('canvas', c).forEach((k, i) => {
    const o = from[i];
    o.draw?.();
    k.width = Math.max(1, Math.round(o.width / 2));
    k.height = Math.max(1, Math.round(o.height / 2));
    const take = () => o.width && o.height && k.getContext('2d').drawImage(o, 0, 0, k.width, k.height);
    take();
    /* in other colours: the one on the page paints a frame in them, and goes back to its own */
    k.retone = o.retone && ((tone) => {
      o.retone(tone);
      take();
      o.retone(o.closest('[data-night="0"]') ? 'first' : '');
    });
  });
  $$('dialog, script, .lv-layer', c).forEach((n) => n.remove());
  [c, ...$$('*', c)].forEach((n) => ['id', 'tabindex', 'contenteditable', 'loading'].forEach((a) => n.removeAttribute(a)));
  const vals = $$('input', node);
  $$('input', c).forEach((n, i) => { if (vals[i]) n.value = vals[i].value; });
  wear([c], null);
  return c;
};

const WISHES = {
  hero: ['Turn it upside down, centred', 'A bold serif title on beige'],
  bento: ['One card to a row, on beige', 'Dark, in two columns'],
  statement: ['The two sentences side by side', 'Dark, in heavy type'],
  skills: ['Put the heading beside the cards', 'Dark, with a serif title'],
  page: ['Calmer, with more air', 'Dark, with serif titles'],
};
/* what a variant does not have yet */
const next = (l) => [
  l.face !== 'serif' && 'The same, with a serif title',
  l.ground !== '#121B2E' && 'The same, but dark',
  !(l.air > 1) && 'The same, with more air',
  !l.corners && 'The same, with round corners',
  l.align !== 'center' && 'The same, centred',
].filter(Boolean);

/**
 * @param {object} cfg places: what can be opened ({ key, name, kind, els() }), use(place, variant):
 * puts it on the page, worn(place): the look a place has on the page, top(): height of the header
 */
export default async function canvas(cfg) {
  await loadCSS(`${window.hlx.codeBasePath}/styles/canvas.css`);
  /* the boards stay as they were left */
  const boards = new Map();
  let root = null;
  let back = null;
  let place = null;
  let board = null;
  let picked = null;
  let W = 0;
  const cam = { x: 0, y: 0, z: 1 };
  let to = { ...cam };
  let id = 0;
  let world;
  let view;
  let dock;

  /* ------------------------------------------------------------------------------- the camera */
  const paint = () => {
    world.style.transform = `translate(${cam.x.toFixed(2)}px,${cam.y.toFixed(2)}px) scale(${cam.z.toFixed(5)})`;
    root.style.setProperty('--iz', (1 / cam.z).toFixed(4));
    root.style.setProperty('--fw', `${(W * cam.z).toFixed(1)}px`);
    view.style.backgroundPosition = `${(cam.x % 20).toFixed(1)}px ${(cam.y % 20).toFixed(1)}px`;
    $('.cv-zoom output', root).textContent = `${Math.round(cam.z * 100)}%`;
  };
  const go = (fast) => {
    cancelAnimationFrame(id);
    if (still || fast) {
      Object.assign(cam, to);
      paint();
      return;
    }
    let last = performance.now();
    const f = (t) => {
      if (!root) return;
      const k = 1 - Math.exp((-Math.min(50, t - last) / 1000) * 9);
      last = t;
      let d = 0;
      ['x', 'y', 'z'].forEach((a) => {
        cam[a] += (to[a] - cam[a]) * k;
        d += Math.abs(to[a] - cam[a]) * (a === 'z' ? 900 : 1);
      });
      if (d < 0.4) Object.assign(cam, to);
      paint();
      if (d >= 0.4) id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
  };
  /* the room between the bar on top and the dock */
  const room = () => {
    const small = view.clientWidth <= 760;
    const side = small ? 16 : 40;
    const t = (small ? 60 : 68) + TAG;
    const b = view.clientHeight - dock.getBoundingClientRect().top + 22;
    return {
      x: side, y: t, w: view.clientWidth - side * 2, h: view.clientHeight - t - b,
    };
  };
  /* the frames in as many columns as make them largest. A whole page is too tall to fit: its
     frames stand in one row, fitted by their width, and the board scrolls */
  const arrange = () => {
    const { frames } = board;
    const r = room();
    const tall = place.kind === 'page';
    let best = null;
    for (let c = 1; c <= frames.length; c += 1) {
      const lines = [];
      frames.forEach((f, i) => {
        const l = Math.floor(i / c);
        lines[l] = Math.max(lines[l] || 0, f.h);
      });
      const wide = (r.w - GAP * (c - 1)) / (c * W);
      const high = (r.h - (TAG + 20) * (lines.length - 1)) / lines.reduce((a, b) => a + b, 0);
      const z = Math.min(tall ? 0.5 : 1, tall ? wide : Math.min(wide, high));
      if (!best || (tall ? c === frames.length : z > best.z * 1.02)) {
        best = { z: Math.max(z, 0.05), c, lines };
      }
    }
    const { z, c, lines } = best;
    let y = 0;
    lines.forEach((h, l) => {
      frames.slice(l * c, l * c + c).forEach((f, i) => {
        f.x = i * (W + GAP / z);
        f.y = y;
        f.el.style.transform = `translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px)`;
      });
      y += h + (TAG + 20) / z;
    });
    const bw = Math.min(c, frames.length) * (W + GAP / z) - GAP / z;
    const bh = y - (TAG + 20) / z;
    return {
      z,
      x: r.x + (r.w - bw * z) / 2,
      y: tall ? r.y : r.y + Math.max(0, (r.h - bh * z) / 2),
    };
  };
  const fit = (fast) => {
    to = arrange();
    go(fast);
  };
  const near = (f) => {
    const r = room();
    const z = Math.min(1, r.w / W, place.kind === 'page' ? 1 : r.h / f.h);
    const y = place.kind === 'page' ? r.y : r.y + (r.h - f.h * z) / 2;
    to = { z, x: r.x + (r.w - W * z) / 2 - f.x * z, y: y - f.y * z };
    go();
  };
  const zoomAt = (k, x, y) => {
    const z = clamp(to.z * k, 0.04, 1.5);
    const q = z / to.z;
    to = { z, x: x - (x - to.x) * q, y: y - (y - to.y) * q };
  };

  /* ------------------------------------------------------------------------------- the frames */
  const say = (text) => { $('.cv-say', root).textContent = text; };
  const wish = () => {
    const list = picked?.look
      ? next(picked.look)
      : ['Show me three directions', ...(WISHES[place.kind] || ['Dark, with a serif title', 'Calmer, with more air'])];
    const grey = list.find((w) => picked?.look || !board.asked.includes(w));
    $('input', dock).placeholder = grey || 'Ask for a variant';
    $('.lv-take', dock).hidden = !grey;
  };
  const pick = (f) => {
    picked = f;
    board.frames.forEach((g) => {
      g.el.classList.toggle('on', g === f);
      g.hit.setAttribute('aria-pressed', g === f);
    });
    $('.lv-pill', dock).innerHTML = `${f.n ? `<i>${f.n}</i>` : ''}<span class="lv-up">${esc(place.name)}</span><b>${esc(f.name)}</b>`;
    const use = $('.cv-use', dock);
    use.hidden = !!f.on;
    use.setAttribute('aria-label', `Put ${f.name} on the page`);
    wish();
  };
  const marks = () => {
    const now = cfg.worn(place);
    board.frames.forEach((f) => {
      f.on = now !== undefined && alike(f.look, now);
      $('small', f.el).textContent = [f.from?.n ? `from ${f.from.n}` : '', f.on ? 'on the page' : ''].filter(Boolean).join(' · ');
    });
  };
  /* f: { name, look, did, from, n }; its copy is made here, so it shows the page as it is now */
  const draw = (f) => {
    const page = el('div', 'cv-page');
    page.inert = true;
    page.setAttribute('aria-hidden', 'true');
    page.style.width = `${W}px`;
    const els = place.els();
    const copies = els.map(copy);
    const main = el('main', 'cv-main', copies.filter((n) => !n.matches('footer')));
    page.append(main, ...copies.filter((n) => n.matches('footer')));
    if (f.look) wear(copies, f.look);
    const tag = el('div', 'cv-tag lv-head');
    tag.innerHTML = `<span class="lv-pill">${f.n ? `<i>${f.n}</i>` : ''}<b>${esc(f.name)}</b><small></small></span>${f.look ? `<button type="button" class="cv-drop" aria-label="Remove ${esc(f.name)}">${ICONS.close}</button>` : ''}`;
    const hit = el('button', 'cv-hit');
    hit.type = 'button';
    hit.setAttribute('aria-label', `${f.name}${f.did ? `. ${f.did}` : ''}`);
    f.el = el('div', 'cv-frame', page, hit, tag);
    f.hit = hit;
    world.append(f.el);
    f.h = page.offsetHeight;
    hit.onclick = () => {
      if (hit.dragged) return;
      pick(f);
      if (f.did) say(f.did);
    };
    hit.ondblclick = () => near(f);
    const drop = $('.cv-drop', tag);
    if (drop) {
      drop.onclick = () => {
        board.frames = board.frames.filter((g) => g !== f);
        board.frames.forEach((g) => { if (g.from === f) g.from = null; });
        f.el.remove();
        pick(f.from && board.frames.includes(f.from) ? f.from : board.frames[0]);
        marks();
        fit();
        picked.hit.focus({ preventScroll: true });
      };
    }
    return f;
  };
  const add = async (list, from) => {
    const fresh = list.map((d) => {
      board.n += 1;
      const f = draw({ ...d, from: from?.look ? from : null, n: board.n });
      board.frames.push(f);
      f.el.classList.add('draws');
      return f;
    });
    marks();
    fit();
    await wait(260);
    /* one after the other, as they are drawn */
    for (let i = 0; i < fresh.length; i += 1) {
      const f = fresh[i];
      say(`Drawing ${f.name}…`);
      f.el.classList.add('drawn');
      // eslint-disable-next-line no-await-in-loop
      await wait(fresh.length > 1 ? 420 : 760);
    }
    await wait(500);
    fresh.forEach((f) => f.el.classList.remove('draws', 'drawn'));
  };

  const ask = async (v) => {
    const used = board.frames.filter((f) => f.look);
    const low = v.toLowerCase();
    board.asked.push(v);
    const by = (n) => used.find((f) => f.n === +n);
    let from = picked || board.frames[0];
    /* two of them made into one */
    const two = low.match(/\b(?:mix|combine|cross|merge|blend)\b\D*(\d+)\D+(\d+)/);
    if (two) {
      const [a, b] = [by(two[1]), by(two[2])];
      if (!a || !b) return say('Name two variants by their numbers, as in “mix 1 and 3”.');
      const f = crossed(a, b, place.kind);
      $('input', dock).value = '';
      await add([f], a);
      pick(board.frames[board.frames.length - 1]);
      return say(f.did);
    }
    /* “like 2, but darker” */
    const like = low.match(/\b(?:like|from|as|to|number|variant)\s+#?(\d)\b(?!\s*col)/);
    if (like && by(like[1])) from = by(like[1]);
    const text = like && by(like[1]) ? low.replace(like[0], ' ') : v;
    const r = readLook(text, { from: from.look || {}, kind: place.kind, used });
    if (r.no) {
      if (r.twin) pick(r.twin);
      return say(r.no);
    }
    if (used.length + r.looks.length > 9) return say('Nine variants are as many as this board holds. Remove one to make room.');
    $('input', dock).value = '';
    await add(r.looks, r.looks.length > 1 ? null : from);
    pick(board.frames[board.frames.length - r.looks.length]);
    return say([
      r.looks.length > 1 ? `${r.looks.length} directions: ${r.looks.map((l) => l.name).join(', ')}. Pick one and go on from it.` : r.looks[0].did,
      r.note,
    ].filter(Boolean).join(' '));
  };

  /* --------------------------------------------------------------------------- in, out, across */
  /* where the place is on the page: the camera starts there and lands there */
  const spot = () => {
    const [first] = place.els();
    const r = first.getBoundingClientRect();
    return { x: r.left, y: r.top };
  };
  const put = (p) => {
    place = p;
    if (!boards.has(p.key)) {
      boards.set(p.key, {
        frames: [{ name: 'Original', look: null }], n: 0, asked: [],
      });
    }
    board = boards.get(p.key);
    world.textContent = '';
    W = document.documentElement.clientWidth;
    board.frames.forEach(draw);
    marks();
    pick(board.frames.find((f) => f.on) || board.frames[0]);
    $('select', root).value = p.key;
  };
  const hello = () => say(board.frames.length > 1
    ? 'Pick a variant to go on from it, or put it on the page.'
    : `${place.name} is on its canvas. Ask for a variant: it is drawn beside it, and the page stays as it is.`);

  const gone = () => {
    root.remove();
    root = null;
    document.documentElement.classList.remove('locked');
    cfg.closed?.();
    back?.focus?.({ preventScroll: true });
  };
  async function leave(f) {
    if (!root || root.classList.contains('leaves')) return;
    root.classList.add('leaves');
    const [first] = place.els();
    if (f) cfg.use(place, f);
    /* the page behind shows the place, and the frame lands on it */
    const at = f || board.frames.find((g) => g.on) || board.frames[0];
    const { top, bottom } = first.getBoundingClientRect();
    if (top > window.innerHeight * 0.6 || bottom < window.innerHeight * 0.4) {
      window.scrollBy({ top: top - (place.kind === 'page' ? 0 : cfg.top()), behavior: 'instant' });
    }
    at.el.classList.add('lands');
    const s = spot();
    to = { z: 1, x: s.x - at.x, y: s.y - at.y };
    go();
    await wait(LAND);
    root.classList.add('gone');
    await wait(240);
    gone();
  }

  /* ------------------------------------------------------------------------------- the board */
  const build = () => {
    root = el('div', 'cv');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Canvas');
    root.innerHTML = `<div class="cv-view"><div class="cv-world"></div></div>
<div class="cv-bar"><button type="button" class="cv-back">${ICONS.back}<span>Back to the page</span></button><label class="cv-at"><span class="vh">On the canvas</span><select>${cfg.places.map((p) => `<option value="${p.key}">${esc(p.name)}</option>`).join('')}</select></label>
<div class="cv-zoom"><button type="button" aria-label="Zoom out">−</button><output></output><button type="button" aria-label="Zoom in">+</button><button type="button" class="cv-fit">Fit</button></div></div>
<div class="cv-dock"><p class="cv-say" role="status"></p><div class="lv-head on-night"><span class="lv-pill"></span><div class="lv-under">${prompt('', 'Ask for a variant. The right arrow takes the suggestion')}</div><button type="button" class="lv-out cv-use">Use this</button></div></div>`;
    $('.cv-use', root).onclick = () => leave(picked);
    document.body.append(root);
    view = $('.cv-view', root);
    world = $('.cv-world', root);
    dock = $('.cv-dock', root);
    takes($('form', dock));
    /* the page below hears nothing of this */
    ['click', 'dblclick', 'pointerover', 'pointermove', 'pointerdown', 'focusout'].forEach((k) => root.addEventListener(k, (e) => e.stopPropagation()));
    $('.cv-back', root).onclick = () => leave();
    $('select', root).onchange = (e) => {
      put(cfg.places.find((p) => p.key === e.target.value));
      fit(true);
      hello();
    };
    const [minus, plus, whole] = $$('.cv-zoom button', root);
    const mid = (k) => {
      zoomAt(k, view.clientWidth / 2, view.clientHeight / 2);
      go();
    };
    minus.onclick = () => mid(1 / 1.35);
    plus.onclick = () => mid(1.35);
    whole.onclick = () => fit();
    $('form', dock).onsubmit = async (e) => {
      e.preventDefault();
      const v = $('input', dock).value.trim();
      if (!v || dock.classList.contains('busy')) return;
      dock.classList.add('busy');
      try {
        await ask(v);
      } finally {
        dock.classList.remove('busy');
        if (root) wish();
      }
    };
    root.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        e.preventDefault();
        leave();
      } else if (e.key === 'Tab') {
        const all = $$('button, select, input', root).filter((n) => !n.closest('[inert]') && n.checkVisibility({ visibilityProperty: true }));
        const end = e.shiftKey ? all[0] : all[all.length - 1];
        if (document.activeElement === end) {
          e.preventDefault();
          (e.shiftKey ? all[all.length - 1] : all[0]).focus();
        }
      }
    });
    /* the wheel moves the board; with ctrl or cmd (a pinch) it zooms */
    view.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.008), e.clientX, e.clientY);
      else to = { ...to, x: to.x - e.deltaX, y: to.y - e.deltaY };
      go();
    }, { passive: false });
    /* one finger moves it, two zoom */
    const held = new Map();
    let start = null;
    const grip = () => {
      const [a, b] = [...held.values()];
      start = {
        x: b ? (a.x + b.x) / 2 : a.x,
        y: b ? (a.y + b.y) / 2 : a.y,
        d: b && Math.hypot(a.x - b.x, a.y - b.y),
        at: { ...to },
        moved: start?.moved || 0,
      };
    };
    view.addEventListener('pointerdown', (e) => {
      if (e.button || e.target.closest('.cv-tag')) return;
      if (!held.size) start = null;
      held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      $$('.cv-hit', world).forEach((h) => { h.dragged = false; });
      grip();
    });
    view.addEventListener('pointermove', (e) => {
      if (!held.has(e.pointerId)) return;
      held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...held.values()];
      const [x, y] = b ? [(a.x + b.x) / 2, (a.y + b.y) / 2] : [a.x, a.y];
      start.moved = Math.max(start.moved, Math.hypot(x - start.x, y - start.y));
      if (start.moved < 5 && !b) return;
      if (!view.hasPointerCapture(e.pointerId)) view.setPointerCapture(e.pointerId);
      root.classList.add('drags');
      $$('.cv-hit', world).forEach((h) => { h.dragged = true; });
      to = { ...start.at };
      if (b) zoomAt(Math.hypot(a.x - b.x, a.y - b.y) / start.d, start.x, start.y);
      to.x += x - start.x;
      to.y += y - start.y;
      go(true);
    });
    const up = (e) => {
      if (!held.delete(e.pointerId)) return;
      if (held.size) grip();
      else root.classList.remove('drags');
    };
    view.addEventListener('pointerup', up);
    view.addEventListener('pointercancel', up);
    let w = 0;
    new ResizeObserver(() => {
      if (!root || root.classList.contains('leaves')) return;
      const now = document.documentElement.clientWidth;
      /* another width is another page: the copies are drawn again */
      if (w && now !== w && now !== W) {
        put(place);
        fit(true);
      } else if (w) fit(true);
      w = now;
    }).observe(view);
  };

  return {
    open: async (key, from) => {
      if (root) return;
      back = from || document.activeElement;
      const p = cfg.places.find((q) => q.key === key);
      build();
      put(p);
      document.documentElement.classList.add('locked');
      /* the frame lies where the place is, then the camera goes back */
      const [f] = [board.frames.find((g) => g.on) || board.frames[0]];
      arrange();
      const s = spot();
      to = { z: 1, x: s.x - f.x, y: s.y - f.y };
      go(true);
      hello();
      root.getBoundingClientRect();
      root.classList.add('up');
      fit();
      if (window.matchMedia('(pointer: fine)').matches) $('input', dock).focus({ preventScroll: true });
    },
    close: () => leave(),
    isOpen: () => !!root,
  };
}
