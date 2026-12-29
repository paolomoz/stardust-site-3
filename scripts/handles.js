/* Handles on the selected part, for Stardust Live on a page: bars on the sides are the padding, the
   bar below is the margin, the dot in the corner is the radius, the corners are the size, the two
   tiles are the colours. A drag is one change, in the list with the others. The arrow keys move a
   handle by one, with Shift by ten. */
import {
  $, $$, el as node, clamp,
} from './dom.js';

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
};

const INKS = ['white', 'beige', 'gold', 'brick', 'sage', 'morning', 'electric', 'box', 'navy'];
const PAINTS = {
  ink: { name: 'Text', say: 'Text colour', prop: 'color' },
  fill: { name: 'Fill', say: 'Fill', prop: 'background-color' },
};

const hexOf = (rgb) => {
  const [r, g, b, a = 1] = (rgb.match(/[\d.]+/g) || []).map(Number);
  return a ? `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase() : '';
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
  /* a surface needs some room around the words */
  const surface = (e, colour) => {
    const css = { 'background-color': colour };
    const lines = [['Fill', hexOf(style(e).backgroundColor) || 'none', colour.toUpperCase()]];
    const f = px(e, 'fontSize');
    const room = [Math.round(clamp(f * 0.16, 8, 20)), Math.round(clamp(f * 0.3, 14, 32))];
    if (!px(e, 'paddingTop') && !px(e, 'paddingLeft')) {
      css['padding-block'] = `${room[0]}px`;
      css['padding-inline'] = `${room[1]}px`;
      if (roomFor(e) >= room[1]) css['box-sizing'] = 'content-box';
      lines.push(['Padding', '0', `${room[0]}px ${room[1]}px`]);
    }
    return { css, lines };
  };
  const was = (k, e, v) => (k === 'size' ? `It was ${KINDS.size.tell(e)}px.` : `It was ${Math.round(v)}px.`);

  const begin = (k) => {
    const { el, p } = now();
    /* its own step knows the value, also while the page is still moving to it */
    const own = p.steps[p.steps.length - 1];
    const v = own?.say === KINDS[k].say ? own.tune[0].val : KINDS[k].get(el);
    const s = { ...steps(k, el, v), did: 'By hand, on the page.', note: was(k, el, v) };
    /* the box grows, its words do not wrap again; where it is full, they do */
    const free = roomFor(el);
    if (k === 'sides' && free >= 16) {
      s.css['box-sizing'] = 'content-box';
      s.tune[0].max = Math.min(KINDS[k].max, free);
    }
    /* round corners show on a surface only */
    if (k === 'round' && !hexOf(style(el).backgroundColor)) {
      const soft = el.closest('.hero,.night,.dusk') ? '--color-box' : '--color-tint';
      Object.assign(s, surface(el, style(el).getPropertyValue(soft).trim()));
      s.note = 'With a fill, so that the corners show.';
    }
    return {
      el, p, v, s,
    };
  };
  const set = (g, v, done) => {
    const t = g.s.tune[0];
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
      const by = {
        sides: at === 'e' && !centred ? out / 2 : out,
        ends: at === 's' ? dy / 2 : -dy,
        gap: dy,
        round: (dy - dx) / 2,
        size: (g.v * out * (centred ? 2 : 1)) / r.width,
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
    const b = node('button', `lv-grip ${k} at-${at}`);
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
  const paint = (k, colour, done) => {
    const { el, p } = now();
    const { say, prop } = PAINTS[k];
    const from = hexOf(style(el)[k === 'ink' ? 'color' : 'backgroundColor']) || 'none';
    const step = k === 'fill' && colour !== 'transparent'
      ? surface(el, colour)
      : { css: { [prop]: colour }, lines: [[PAINTS[k].name, from, colour === 'transparent' ? 'none' : colour.toUpperCase()]] };
    hand(p, {
      say, said: `You picked the ${say.toLowerCase()}`, did: 'From the colours of the page.', ...step,
    }, done);
  };
  const open = (k, b) => {
    const again = b.getAttribute('aria-expanded') === 'true';
    close();
    if (again) return;
    const { el } = now();
    const value = hexOf(style(el)[k === 'ink' ? 'color' : 'backgroundColor']);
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
  box.append(paints, picker);
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || picker.hidden) return;
    e.stopPropagation();
    close(true);
  });
  root.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.lv-pick,.lv-paint')) close();
  });
  sel.append(box);

  let last = null;
  return () => {
    const { el } = now();
    if (el !== last) close();
    last = el;
    const s = style(el);
    pad.style.borderWidth = `${s.paddingTop} ${s.paddingRight} ${s.paddingBottom} ${s.paddingLeft}`;
    const below = KINDS.gap.get(el);
    gap.style.height = `${below}px`;
    box.style.setProperty('--gap', `${below}px`);
    $('.ink', paints).style.setProperty('--c', s.color);
    $('.fill', paints).style.setProperty('--c', s.backgroundColor);
    $('.fill', paints).classList.toggle('none', !hexOf(s.backgroundColor));
    grips.forEach(([b, k]) => {
      const kind = KINDS[k];
      const v = kind.get(el);
      const text = `${kind.name} ${kind.tell ? kind.tell(el) : Math.round(v)}`;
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
