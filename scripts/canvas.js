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
  let pad = { x: 0, y: 0 };
  let id = 0;
  let ground;
  let world;
  let view;
  let dock;

  /* ---------------------------------------------------------------------------- the scroll area */
  /* The board is a plain scroll area: the browser moves it, in both directions. Only a change of
     zoom, and the way in and out, are drawn here: cam is how far the frames still are from the
     place where they rest, and it goes to zero. */
  const paint = () => {
    const [x, y] = [pad.x + cam.x, pad.y + cam.y].map((v) => `${v.toFixed(2)}px`);
    world.style.transform = `translate(${x},${y}) scale(${cam.z.toFixed(5)})`;
    root.style.setProperty('--iz', (1 / cam.z).toFixed(4));
    root.style.setProperty('--fw', `${(W * cam.z).toFixed(1)}px`);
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
      side, t, b, w: view.clientWidth - side * 2, h: view.clientHeight - t - b,
    };
  };
  const step = (z) => W + GAP / z;
  const tallest = () => Math.max(...board.frames.map((f) => f.h));
  /* all of them in sight; a whole page is too tall for that and goes by its width */
  const whole = () => {
    const r = room();
    const n = board.frames.length;
    const page = place.kind === 'page';
    const wide = (r.w - GAP * (n - 1)) / (n * W);
    return Math.max(0.04, Math.min(page ? 0.5 : 1, wide, page ? 1 : r.h / tallest()));
  };
  /* all of them, but never too small to judge: from there on the board is wider than the window,
     and a quarter of the fourth frame says so */
  const auto = () => Math.max(whole(), W <= 760 ? 0.5 : (room().w - GAP * 2) / 3.25 / W);
  /* the frames in one row, in the middle as long as there is room for all; at(z) gives where they
     are at a zoom, rest(z, aim) puts them there, with the scroll at aim */
  const at = (z) => {
    const r = room();
    const w = (board.frames.length * step(z)) * z - GAP;
    const h = tallest() * z;
    return {
      x: r.side + Math.max(0, (r.w - w) / 2),
      y: r.t + (place.kind === 'page' ? 0 : Math.max(0, (r.h - h) / 2)),
      w: Math.max(view.clientWidth, w + r.side * 2),
      h: Math.max(view.clientHeight, h + r.t + r.b),
    };
  };
  const rest = (z, aim) => {
    const was = { x: pad.x + cam.x - view.scrollLeft, y: pad.y + cam.y - view.scrollTop };
    pad = at(z);
    board.frames.forEach((f, i) => {
      f.x = i * step(z);
      f.el.style.transform = `translateX(${f.x.toFixed(1)}px)`;
    });
    ground.style.width = `${Math.floor(pad.w)}px`;
    ground.style.height = `${Math.floor(pad.h)}px`;
    view.scrollTo({
      left: clamp(aim.x, 0, pad.w - view.clientWidth),
      top: clamp(aim.y, 0, pad.h - view.clientHeight),
      behavior: 'instant',
    });
    cam.x = was.x - pad.x + view.scrollLeft;
    cam.y = was.y - pad.y + view.scrollTop;
    to = { x: 0, y: 0, z };
  };
  /* another zoom, with the point under x, y staying where it is */
  const zoom = (z, x = view.clientWidth / 2, y = view.clientHeight / 2, fast = false) => {
    const q = (view.scrollLeft + x - pad.x) / to.z;
    const i = clamp(Math.floor(q / step(to.z)), 0, board.frames.length - 1);
    const inside = q - i * step(to.z);
    const down = (view.scrollTop + y - pad.y) / to.z;
    const p = at(z);
    root.classList.toggle('at-once', fast);
    rest(z, { x: p.x + (i * step(z) + inside) * z - x, y: p.y + down * z - y });
    go(fast);
  };
  /* where to scroll so that frames a to b are in sight, with the one before them if it can be */
  const sight = (z, a, b = a) => {
    const p = at(z);
    const { side } = room();
    const left = p.x + Math.max(0, a - 1) * step(z) * z - side;
    const right = p.x + (b * step(z) + W) * z + side - view.clientWidth;
    return { left, right };
  };
  const fit = (fast) => {
    const z = board.z || auto();
    root.classList.toggle('at-once', !!fast);
    rest(z, { x: (view.scrollLeft / to.z) * z, y: (view.scrollTop / to.z) * z });
    go(fast);
  };
  const glide = still ? 'instant' : 'smooth';
  const reveal = (a, b = a) => {
    const { left, right } = sight(to.z, a, b);
    const x = view.scrollLeft;
    const want = Math.min(left, Math.max(x, right));
    if (Math.abs(want - x) > 1) view.scrollTo({ left: want, behavior: glide });
  };
  /* one frame as large as it goes */
  const near = (f) => {
    const r = room();
    const z = Math.min(1, r.w / W, place.kind === 'page' ? 1 : r.h / f.h);
    const p = at(z);
    board.z = z;
    root.classList.remove('at-once');
    const left = p.x + board.frames.indexOf(f) * step(z) * z;
    rest(z, { x: left - (view.clientWidth - W * z) / 2, y: 0 });
    go();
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
    const { length } = board.frames;
    reveal(length - fresh.length, length - 1);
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
      if (r.twin) {
        pick(r.twin);
        reveal(board.frames.indexOf(r.twin));
      }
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
    view.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    W = document.documentElement.clientWidth;
    board.frames.forEach(draw);
    marks();
    pick(board.frames.find((f) => f === picked || (!board.frames.includes(picked) && f.on))
      || board.frames[0]);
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
    const one = f || board.frames.find((g) => g.on) || board.frames[0];
    const { top, bottom } = first.getBoundingClientRect();
    if (top > window.innerHeight * 0.6 || bottom < window.innerHeight * 0.4) {
      window.scrollBy({ top: top - (place.kind === 'page' ? 0 : cfg.top()), behavior: 'instant' });
    }
    one.el.classList.add('lands');
    const s = spot();
    to = {
      z: 1, x: s.x - one.x - pad.x + view.scrollLeft, y: s.y - pad.y + view.scrollTop,
    };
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
    root.innerHTML = `<div class="cv-view"><div class="cv-ground"><div class="cv-world"></div></div></div>
<div class="cv-bar"><button type="button" class="cv-back">${ICONS.back}<span>Back to the page</span></button><label class="cv-at"><span class="vh">On the canvas</span><select>${cfg.places.map((p) => `<option value="${p.key}">${esc(p.name)}</option>`).join('')}</select></label>
<div class="cv-zoom"><button type="button" aria-label="Zoom out">−</button><output></output><button type="button" aria-label="Zoom in">+</button><button type="button" class="cv-fit">Fit</button></div></div>
<div class="cv-dock"><p class="cv-say" role="status"></p><div class="lv-head on-night"><span class="lv-pill"></span><div class="lv-under">${prompt('', 'Ask for a variant. The right arrow takes the suggestion')}</div><button type="button" class="lv-out cv-use">Use this</button></div></div>`;
    $('.cv-use', root).onclick = () => leave(picked);
    document.body.append(root);
    view = $('.cv-view', root);
    ground = $('.cv-ground', root);
    world = $('.cv-world', root);
    dock = $('.cv-dock', root);
    takes($('form', dock));
    /* the page below hears nothing of this */
    ['click', 'dblclick', 'pointerover', 'pointermove', 'pointerdown', 'focusout'].forEach((k) => root.addEventListener(k, (e) => e.stopPropagation()));
    $('.cv-back', root).onclick = () => leave();
    $('select', root).onchange = (e) => {
      put(cfg.places.find((p) => p.key === e.target.value));
      fit(true);
      reveal(board.frames.indexOf(picked));
      hello();
    };
    const [minus, plus, every] = $$('.cv-zoom button', root);
    const mid = (k) => {
      board.z = clamp(to.z * k, 0.04, 1.5);
      zoom(board.z);
    };
    minus.onclick = () => mid(1 / 1.35);
    plus.onclick = () => mid(1.35);
    every.onclick = () => {
      board.z = whole();
      fit();
    };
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
    /* a pinch on the trackpad (the wheel with ctrl) zooms the board; the rest is scrolling */
    view.addEventListener('wheel', (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      board.z = clamp(to.z * Math.exp(-e.deltaY * 0.008), 0.04, 1.5);
      zoom(board.z, e.clientX, e.clientY, true);
    }, { passive: false });
    /* over the bars too */
    root.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && !view.contains(e.target)) view.scrollBy(e.deltaX, e.deltaY);
    }, { passive: true });
    /* another width is another page: the copies are drawn again */
    let size = '';
    new ResizeObserver(() => {
      if (!root || root.classList.contains('leaves')) return;
      const now = `${root.offsetWidth} ${root.offsetHeight}`;
      if (size && now !== size) {
        board.z = 0;
        if (document.documentElement.clientWidth !== W) put(place);
        fit(true);
        reveal(board.frames.indexOf(picked));
      }
      size = now;
    }).observe(root);
  };

  return {
    open: async (key, from) => {
      if (root) return;
      back = from || document.activeElement;
      const p = cfg.places.find((q) => q.key === key);
      build();
      put(p);
      document.documentElement.classList.add('locked');
      /* the frame lies where the place is, then it goes to its own on the board */
      const f = board.frames.find((g) => g.on) || board.frames[0];
      const z = board.z || auto();
      const n = board.frames.indexOf(f);
      root.classList.add('at-once');
      rest(z, { x: sight(z, n).right, y: 0 });
      const s = spot();
      Object.assign(cam, { z: 1, x: s.x - f.x - pad.x + view.scrollLeft, y: s.y - pad.y });
      paint();
      hello();
      root.getBoundingClientRect();
      root.classList.add('up');
      go();
      if (window.matchMedia('(pointer: fine)').matches) $('input', dock).focus({ preventScroll: true });
    },
    close: () => leave(),
    isOpen: () => !!root,
  };
}
