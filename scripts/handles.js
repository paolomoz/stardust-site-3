/* Handles on the selected part, for Stardust Live on a page: bars on the sides are the padding, the
   bar below is the margin, the dot in the corner is the radius, the corners are the size, the two
   tiles are the colours. A grid of cards has its gutters and its columns, a card in it takes
   columns from its corners. A drag is one change, in the list with the others. The arrow keys move
   a handle by one, with Shift by ten. */
import {
  $, $$, el as node, clamp,
} from './dom.js';
import { hexOf } from './ask.js';
import {
  columns, columnsOf, filled, isGrid, itemsOf, most, resized, spanOf, wordsOf,
} from './ask-blocks.js';

const style = (e) => getComputedStyle(e);
const px = (e, k) => parseFloat(style(e)[k]) || 0;

/* the margin below a block and the one above the next collapse into one: what is seen is the
   larger, and a smaller one needs a negative value */
const after = (e) => {
  const next = e.nextElementSibling;
  return next && style(e.parentElement).display === 'block' ? px(next, 'marginTop') : 0;
};

/* how much padding fits on each side when the box grows around its words */
const roomFor = (e) => {
  const words = e.getBoundingClientRect().width - px(e, 'paddingLeft') - px(e, 'paddingRight');
  const o = e.parentElement;
  return Math.floor((o.clientWidth - px(o, 'paddingLeft') - px(o, 'paddingRight') - words) / 2);
};

const KINDS = {
  sides: {
    name: 'Padding', say: 'Side padding', prop: 'padding-inline', at: ['e', 'w'], max: 160, get: (e) => px(e, 'paddingLeft'),
  },
  ends: {
    name: 'Padding', say: 'Padding above and below', prop: 'padding-block', at: ['s', 'n'], max: 120, get: (e) => px(e, 'paddingTop'),
  },
  gap: {
    name: 'Margin',
    say: 'Margin below',
    prop: 'margin-bottom',
    at: ['below'],
    max: 200,
    get: (e) => {
      const m = px(e, 'marginBottom');
      return m < 0 ? after(e) + m : Math.max(m, after(e));
    },
    put: (e) => {
      const n = after(e);
      return (v) => `${v < n ? v - n : v}px`;
    },
  },
  round: {
    name: 'Radius', say: 'Radius', prop: 'border-radius', at: ['in'], max: 80, get: (e) => px(e, 'borderTopRightRadius'),
  },
  size: {
    name: 'Size', say: 'Size', prop: '--fs', at: ['se', 'ne', 'sw', 'nw'], unit: '', min: 0.6, max: 1.6, step: 0.01, get: (e) => parseFloat(style(e).getPropertyValue('--fs')) || 1, tell: (e) => Math.round(px(e, 'fontSize')),
  },
  /* an element without a scale of its own (--fs) */
  type: {
    name: 'Size', say: 'Size', prop: 'font-size', at: ['se', 'ne', 'sw', 'nw'], min: 10, max: 200, get: (e) => px(e, 'fontSize'),
  },
  gutter: {
    name: 'Gap', say: 'Gap', prop: 'gap', at: ['gx', 'gy'], max: 80, get: (e) => px(e, 'columnGap'),
  },
  span: {
    name: 'Columns', say: 'Card size', prop: 'grid-column', at: ['se', 'ne', 'sw', 'nw'], min: 1, max: 6, get: (e) => spanOf(e), tell: (e) => `${spanOf(e)} × ${e.offsetHeight}`,
  },
};

const USUAL = ['sides', 'ends', 'gap', 'round', 'size', 'ink', 'fill'];
const has = (p, k) => (p.grips || USUAL).includes(k === 'type' ? 'size' : k)
  && (k !== 'size' || !p.auto) && (k !== 'type' || !!p.auto);
/* the corners and the fill of a grid are those of its cards */
const face = (e, p) => itemsOf(e, p)[0] || e;

const INKS = ['white', 'beige', 'gold', 'brick', 'sage', 'morning', 'electric', 'box', 'navy'];
const PAINTS = {
  ink: { name: 'Text', say: 'Text colour', prop: 'color' },
  fill: { name: 'Fill', say: 'Fill', prop: 'background-color' },
};

/* sel: the frame; now(): the selected { el, p }; hand(p, step, done): show a step, and list it */
export default function handles({
  sel, root, now, hand,
}) {
  const box = node('div', 'lv-grips');
  const pad = node('i', 'lv-zone pad');
  const gap = node('i', 'lv-zone gap');
  box.append(pad, gap);
  const grips = [];
  let busy = null;

  const steps = (k, e, v) => {
    const {
      name, say, prop, unit = 'px', min = 0, max, step = 1, put,
    } = KINDS[k];
    return {
      say,
      said: `You changed the ${say.toLowerCase()}`,
      css: {},
      tune: [{
        label: name, prop, unit, min, max, step, val: v, put: put && put(e),
      }],
    };
  };
  const was = (k, e, v) => (KINDS[k].tell ? `It was ${KINDS[k].tell(e)}${k === 'size' ? 'px' : ''}.` : `It was ${Math.round(v)}px.`);

  const begin = (k) => {
    const { el, p } = now();
    /* its own step knows the value, also while the page is still moving to it */
    const own = p.steps[p.steps.length - 1];
    const it = k === 'round' ? face(el, p) : el;
    const v = own?.say === KINDS[k].say ? own.tune[0].val : KINDS[k].get(it);
    const s = { ...steps(k, it, v), did: 'By hand, on the page.', note: was(k, it, v) };
    if (k === 'round') s.els = itemsOf(el, p);
    if (k === 'span') Object.assign(s, resized(el, v, el.offsetHeight));
    /* the box grows, its words do not wrap again; where it is full, they do */
    const free = roomFor(el);
    if (k === 'sides' && free >= 16) {
      s.css['box-sizing'] = 'content-box';
      s.tune[0].max = Math.min(KINDS[k].max, free);
    }
    /* round corners show on a surface only */
    if (k === 'round' && !p.items && ['title', 'text'].includes(p.kind || 'text') && !hexOf(style(el).backgroundColor)) {
      const soft = el.closest('.hero,.night,.dusk') ? '--color-box' : '--color-tint';
      Object.assign(s, filled(el, p, style(el).getPropertyValue(soft).trim()));
      s.note = 'With a fill, so that the corners show.';
    }
    return {
      el, p, v, s,
    };
  };
  const set = (g, v, done, h) => {
    const t = g.s.tune[0];
    if (h) g.s.tune[1].val = clamp(Math.round(h / 10) * 10, g.s.tune[1].min, g.s.tune[1].max);
    t.val = clamp(Math.round(v / t.step) * t.step, t.min, t.max);
    g.s = hand(g.p, g.s, done);
  };

  const drag = (b, k, at) => (e) => {
    if (e.button) return;
    e.preventDefault();
    e.stopPropagation();
    b.focus({ preventScroll: true, focusVisible: false });
    b.setPointerCapture(e.pointerId);
    const { el } = now();
    const r = el.getBoundingClientRect();
    const o = el.parentElement.getBoundingClientRect();
    const centred = r.width < o.width - 2 && Math.abs((r.left - o.left) - (o.right - r.right)) < 3;
    let g = null;
    const move = (m) => {
      const dx = m.clientX - e.clientX;
      const dy = m.clientY - e.clientY;
      if (!g) {
        if (Math.hypot(dx, dy) < 3) return;
        g = begin(k);
        busy = b;
        b.classList.add('on');
        box.classList.add('busy');
        root.classList.add('lv-hand');
      }
      /* the edge stays under the pointer: a side that moves alone takes both paddings */
      const out = at.includes('w') ? -dx : dx;
      if (k === 'span') {
        const gap2 = px(el.parentElement, 'columnGap');
        const one = (r.width + gap2) / g.v;
        const down = at.startsWith('n') ? -dy : dy;
        set(g, (r.width + gap2 + out) / one, false, Math.abs(down) > 6 ? r.height + down : 0);
        return;
      }
      const by = {
        sides: at === 'e' && !centred ? out / 2 : out,
        ends: at === 's' ? dy / 2 : -dy,
        gap: dy,
        round: (dy - dx) / 2,
        size: (g.v * out * (centred ? 2 : 1)) / r.width,
        type: (g.v * out * (centred ? 2 : 1)) / r.width,
        gutter: at === 'gx' ? dx : dy,
      }[k];
      set(g, g.v + by);
    };
    const up = () => {
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerup', up);
      b.removeEventListener('pointercancel', up);
      busy = null;
      b.classList.remove('on');
      box.classList.remove('busy');
      root.classList.remove('lv-hand');
      if (g) hand(g.p, g.s, true);
    };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
  };

  Object.entries(KINDS).forEach(([k, kind]) => kind.at.forEach((at, i) => {
    const b = node('button', `lv-grip ${k}${/^[ns][ew]$/.test(at) ? ' corner' : ''} at-${at}`);
    b.type = 'button';
    b.innerHTML = '<span class="lv-tag"></span>';
    /* one of the handles of a property is enough for the keyboard and for a screen reader */
    if (i) {
      b.tabIndex = -1;
      b.setAttribute('aria-hidden', 'true');
    } else {
      b.setAttribute('role', 'slider');
      b.setAttribute('aria-label', kind.say);
      b.setAttribute('aria-valuemin', kind.min || 0);
      b.setAttribute('aria-valuemax', kind.max);
    }
    b.addEventListener('pointerdown', drag(b, k, at));
    b.addEventListener('keydown', (e) => {
      const d = {
        ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1,
      }[e.key];
      if (!d) return;
      e.preventDefault();
      const g = begin(k);
      set(g, g.v + d * (e.shiftKey ? 10 : 1) * (kind.step || 1), true);
    });
    grips.push([b, k]);
    box.append(b);
  }));

  /* the colours */
  const picker = node('div', 'lv-pick');
  picker.hidden = true;
  const close = (back) => {
    if (picker.hidden) return;
    picker.hidden = true;
    const b = $('.lv-paint[aria-expanded="true"]', box);
    if (!b) return;
    b.setAttribute('aria-expanded', 'false');
    if (back) b.focus({ preventScroll: true });
  };
  /* where a colour is read, and where it goes */
  const painted = (k, el, p) => {
    if (k === 'fill') return [face(el, p)];
    return p.words ? wordsOf(el, p) : [el];
  };
  const colourOf = (k, el, p) => {
    const [one = el] = painted(k, el, p);
    return hexOf(style(one)[k === 'ink' ? 'color' : 'backgroundColor']);
  };
  const paint = (k, colour, done) => {
    const { el, p } = now();
    const { name, say, prop } = PAINTS[k];
    const step = k === 'fill' ? filled(el, p, colour) : {
      els: painted(k, el, p),
      css: { [prop]: colour },
      lines: [[name, colourOf(k, el, p) || 'none', colour.toUpperCase()]],
    };
    hand(p, {
      say, said: `You picked the ${say.toLowerCase()}`, did: 'From the colours of the page.', ...step,
    }, done);
  };
  const open = (k, b) => {
    const again = b.getAttribute('aria-expanded') === 'true';
    close();
    if (again) return;
    const { el, p } = now();
    const value = colourOf(k, el, p);
    const inks = INKS.map((n) => [n, style(el).getPropertyValue(`--color-${n}`).trim()]);
    picker.setAttribute('aria-label', PAINTS[k].say);
    picker.innerHTML = `<b>${PAINTS[k].name}</b>${k === 'fill' ? '<button type="button" class="none" data-c="transparent" aria-label="No fill" title="No fill"></button>' : ''}${inks.map(([n, c]) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${n}" title="${n}"></button>`).join('')}<label title="Any colour"><span class="vh">Any colour</span><input type="color" value="${(value || '#ffffff').toLowerCase()}"></label><output>${value || 'none'}</output>`;
    const mark = (v) => {
      $('output', picker).textContent = v || 'none';
      $$('button', picker).forEach((n) => n.setAttribute('aria-pressed', (n.dataset.c === 'transparent' ? '' : n.dataset.c.toUpperCase()) === v));
    };
    mark(value);
    $$('button', picker).forEach((n) => {
      n.onclick = () => {
        paint(k, n.dataset.c, true);
        mark(n.dataset.c === 'transparent' ? '' : n.dataset.c.toUpperCase());
      };
    });
    const any = $('input', picker);
    any.oninput = () => {
      paint(k, any.value);
      mark(any.value.toUpperCase());
    };
    any.onchange = () => paint(k, any.value, true);
    picker.hidden = false;
    picker.style.transform = '';
    const left = picker.getBoundingClientRect().left - root.getBoundingClientRect().left;
    if (left < 8) picker.style.transform = `translateX(${Math.ceil(8 - left)}px)`;
    b.setAttribute('aria-expanded', 'true');
    if (b.matches(':focus-visible')) $('button', picker).focus({ preventScroll: true });
  };
  const paints = node('div', 'lv-paints');
  Object.entries(PAINTS).forEach(([k, { say }]) => {
    const b = node('button', `lv-paint ${k}`);
    b.type = 'button';
    b.title = say;
    b.setAttribute('aria-label', say);
    b.setAttribute('aria-expanded', 'false');
    b.onclick = () => open(k, b);
    paints.append(b);
  });
  /* the columns of a grid: one less, one more */
  const cols = node('div', 'lv-cols');
  cols.innerHTML = '<button type="button" aria-label="One column less">−</button><output></output><button type="button" aria-label="One column more">+</button>';
  $$('button', cols).forEach((b, i) => {
    b.onclick = () => {
      const { el, p } = now();
      const n = clamp(columnsOf(el) + (i ? 1 : -1), 1, most(el));
      if (n !== columnsOf(el)) hand(p, columns(el, p, n), true);
    };
  });
  const gutters = node('div', 'lv-gutters');
  box.prepend(gutters);
  /* the space between the cards: a band in each gap, a handle on the first of each direction */
  const layGutters = (el, p) => {
    const o = el.getBoundingClientRect();
    const rs = itemsOf(el, p).map((c) => c.getBoundingClientRect())
      .sort((a, b) => a.top - b.top || a.left - b.left);
    const bands = [];
    rs.forEach((a) => {
      const [right] = rs
        .filter((b) => b.left >= a.right - 1 && b.top < a.bottom - 4 && b.bottom > a.top + 4)
        .sort((b, c) => b.left - c.left);
      if (right) {
        const top = Math.max(a.top, right.top);
        const high = Math.min(a.bottom, right.bottom) - top;
        bands.push(['gx', a.right, top, right.left - a.right, high]);
      }
      const under = rs.find(
        (b) => b.top >= a.bottom - 1 && b.left < a.right - 4 && b.right > a.left + 4,
      );
      if (under) bands.push(['gy', a.left, a.bottom, a.width, under.top - a.bottom]);
    });
    gutters.replaceChildren(...bands.map(([, x, y, w, h]) => {
      const i = node('i', 'lv-band');
      i.style.cssText = `left:${x - o.left}px;top:${y - o.top}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`;
      return i;
    }));
    ['gx', 'gy'].forEach((k) => {
      const b = grips.find(([n]) => n.classList.contains(`at-${k}`))[0];
      const band = bands.find((n) => n[0] === k);
      b.hidden = !band;
      if (!band) return;
      const [, x, y, w, h] = band;
      b.style.left = `${x - o.left + w / 2}px`;
      b.style.top = `${y - o.top + h / 2}px`;
    });
  };
  box.append(paints, cols, picker);
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || picker.hidden) return;
    e.stopPropagation();
    close(true);
  });
  root.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.lv-pick,.lv-paint')) close();
  }, true);
  sel.append(box);

  let last = null;
  return () => {
    const { el, p } = now();
    if (el !== last) {
      close();
      grips.forEach(([b, k]) => { b.hidden = !has(p, k); });
      Object.keys(PAINTS).forEach((k) => { $(`.${k}`, paints).hidden = !has(p, k); });
      cols.hidden = !has(p, 'cols') || !isGrid(el);
      gutters.replaceChildren();
    }
    last = el;
    const s = style(el);
    pad.style.borderWidth = `${s.paddingTop} ${s.paddingRight} ${s.paddingBottom} ${s.paddingLeft}`;
    if (has(p, 'gap')) {
      const below = KINDS.gap.get(el);
      gap.style.height = `${below}px`;
      box.style.setProperty('--gap', `${below}px`);
    }
    if (has(p, 'gutter')) layGutters(el, p);
    if (!cols.hidden) {
      const n = columnsOf(el);
      const [less, more] = $$('button', cols);
      less.disabled = n < 2;
      more.disabled = n >= most(el);
      $('output', cols).textContent = `${n} column${n > 1 ? 's' : ''}`;
    }
    const fill = colourOf('fill', el, p);
    $('.ink', paints).style.setProperty('--c', colourOf('ink', el, p));
    $('.fill', paints).style.setProperty('--c', fill || 'transparent');
    $('.fill', paints).classList.toggle('none', !fill);
    grips.forEach(([b, k]) => {
      if (b.hidden) return;
      const kind = KINDS[k];
      const it = k === 'round' ? face(el, p) : el;
      const v = kind.get(it);
      const text = `${kind.name} ${kind.tell ? kind.tell(it) : Math.round(v)}`;
      if (b.dataset.v === text) return;
      b.dataset.v = text;
      b.firstElementChild.textContent = text;
      if (b.hasAttribute('role')) {
        b.setAttribute('aria-valuenow', Math.round(v * 100) / 100);
        b.setAttribute('aria-valuetext', text);
      }
    });
    box.classList.toggle('busy', !!busy);
  };
}
