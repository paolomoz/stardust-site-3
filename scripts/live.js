/* Stardust Live, acted out: select a part, ask, tune by hand, undo. No model behind it: an answer
   comes from the
   part's own list (cfg.parts) or from the plain requests that ask.js can read, and anything else
   says so. */
/* eslint-disable no-use-before-define -- the parts of one session call each other */
import {
  $, $$, esc, still, ICONS,
} from './dom.js';
import { loadCSS } from './aem.js';
import { closest, hued, read } from './ask.js';

export const NOTE = 'There is no model behind this page. It understands size, weight, colour, spacing and exact words. In Stardust you can ask for anything.';
const fmt = (v, u) => `${Math.round(v * 1000) / 1000}${u || ''}`;
/* the width of the field in the bar (.lv-head .lv-ask in live.css) */
const FIELD = 240;
let uid = 0;

/* one promise for every caller: loadCSS answers at once when the link is there, loaded or not */
let styles;
export const loadLiveStyles = () => {
  styles = styles || loadCSS(`${window.hlx.codeBasePath}/styles/live.css`);
  return styles;
};

/* one line to ask in; the label is for screen readers */
export const prompt = (placeholder, label = 'What should change') => {
  uid += 1;
  return `<form class="lv-ask"><label class="vh" for="lv-${uid}">${label}</label><input id="lv-${uid}" autocomplete="off" placeholder="${esc(placeholder)}"><button class="lv-send" aria-label="Send">${ICONS.send}</button></form>`;
};

/* the suggestion stands in the empty field in grey: the right arrow makes it the text */
export const takes = (form) => {
  const input = $('input', form);
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'lv-take';
  b.setAttribute('aria-label', 'Use the suggestion');
  b.innerHTML = ICONS.arrow;
  const take = () => {
    if (input.value || b.hidden) return false;
    input.value = input.placeholder;
    input.focus({ preventScroll: true });
    input.setSelectionRange(input.value.length, input.value.length);
    return true;
  };
  b.onclick = take;
  input.addEventListener('keydown', (e) => {
    if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if (e.key === 'ArrowRight' && take()) e.preventDefault();
    /* Enter on the suggestion takes it and sends it */
    if (e.key === 'Enter') take();
  });
  $('.lv-send', form).before(b);
};

/* the list of changes */
export const panelHtml = (title, empty, more = '') => `<header><b>${title}</b><span class="lv-n"></span><button type="button" class="lv-close" aria-label="Close">${ICONS.close}</button></header><div class="lv-list"></div><p class="lv-empty">${empty}</p>${more}`;

export default function live(root, cfg) {
  const parts = {};
  const { panel } = cfg;
  const list = $('.lv-list', panel);
  const layer = document.createElement('div');
  layer.className = 'lv-layer';
  root.append(layer);
  layer.innerHTML = '<div class="lv-hov" hidden><span class="lv-pill"></span></div><div class="lv-sel" hidden><span class="lv-pill"></span><div class="lv-under"></div></div>';
  const hov = $('.lv-hov', layer);
  const sel = $('.lv-sel', layer);
  const under = $('.lv-under', layer);
  /* cfg.bar: name and prompt are one bar over the frame, so nothing on the page makes room for it.
     One suggestion stands in the empty field in grey: the right arrow makes it the text. */
  let head = null;
  if (cfg.bar) {
    head = document.createElement('div');
    head.className = 'lv-head';
    head.append($('.lv-pill', sel), under);
    sel.append(head);
    /* the name of a part under the pointer is the first cell of that bar, in the same place */
    const tag = document.createElement('div');
    tag.className = 'lv-head lv-name';
    tag.append($('.lv-pill', hov));
    hov.append(tag);
    new ResizeObserver(() => cur && place(sel, cur.el, true)).observe(head);
  }
  const mine = (el) => (el && (el.closest('[data-live]') || document.body) === root ? el : null);
  const nested = root.hasAttribute('data-live') || root === document.body;
  const find = (t) => {
    if (cfg.find) return cfg.find(t);
    const el = t.closest && t.closest('[data-lp]');
    return el && nested ? mine(el) : el;
  };
  let cur = null;
  let grips = null;
  let made = 0;
  let n = 0;
  let editing = null;
  let chase = 0;
  /* what the changes have set, so that it can be taken back */
  const marks = new Map();
  let clock = 0;
  /* the parts of the page: every [data-lp] the list knows. Sections that load later are adopted
     later */
  const adopt = (scope = root) => {
    [...(scope.matches?.('[data-lp]') ? [scope] : []), ...$$('[data-lp]', scope)]
      .filter((el) => !nested || mine(el))
      .forEach((el) => {
        const k = el.dataset.lp;
        if (!cfg.parts[k] || parts[k]?.els.includes(el)) return;
        if (!parts[k]) {
          parts[k] = {
            k, els: [], steps: [], ...cfg.parts[k],
          };
        }
        parts[k].els.push(el);
        el.classList.add('lv-part');
      });
  };
  adopt();
  /* the part an element is; any element can become one when it is first selected (cfg.part) */
  const partOf = (el, own) => {
    const p = parts[el.dataset.lp] || cfg.part?.(el);
    if (!own || !p || p.els) return p;
    made += 1;
    const k = `part-${made}`;
    el.dataset.lp = k;
    el.classList.add('lv-part');
    parts[k] = {
      ...p, k, els: [el], steps: [],
    };
    return parts[k];
  };
  const place = (box, el, tab) => {
    const r = el.getBoundingClientRect();
    const o = root.getBoundingClientRect();
    const x = r.left - o.left + root.scrollLeft;
    const y = r.top - o.top + root.scrollTop;
    box.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    box.style.width = `${r.width.toFixed(1)}px`;
    box.style.height = `${r.height.toFixed(1)}px`;
    box.classList.toggle('below', y < 30);
    box.classList.toggle('flush', x < 10);
    box.classList.toggle('foot', !!cfg.foot?.(el)); // its bar goes under it
    if (tab && head) {
      const bar = $('.lv-head', box);
      /* the width with the field open, also while it opens or before it is there */
      const cell = $('.lv-pill', bar).offsetWidth;
      const w = window.innerWidth > 760
        ? cell + FIELD + ($('.lv-out', bar)?.offsetWidth || 0) : head.offsetWidth;
      const left = Math.max(8 - x, Math.min(-10, o.width - 8 - x - w));
      bar.style.left = `${left.toFixed(1)}px`;
      bar.style.setProperty('--h', `${r.height.toFixed(1)}px`);
      /* the bar of a part that is taller than the view stays in the view */
      const top = cfg.top?.() || 0;
      const tall = r.height > 420;
      const inside = (tall && r.top < top + 50) || (y < 60 && !!cfg.top);
      box.classList.toggle('tall', tall);
      box.classList.toggle('inside', inside);
      const stick = inside ? Math.max(0, Math.min(r.height - 90, top - r.top)) : 0;
      box.style.setProperty('--stick', `${stick.toFixed(1)}px`);
      if (grips && cur && box === sel) grips();
    } else if (tab) {
      const w = Math.min(380, o.width - 16);
      under.style.width = `${w}px`;
      const cx = cfg.center ? (r.width - w) / 2 : 0;
      under.style.left = `${Math.max(8 - x, Math.min(cx, o.width - 8 - x - w))}px`;
      const free = o.height - (y + r.height);
      const h = under.offsetHeight;
      under.classList.toggle('up', !cfg.tall && free < h + 14 && y > h + 40);
      under.classList.toggle('in', !cfg.tall && free < h + 14 && y <= h + 40);
    }
  };
  const pill = (p, num) => `${num ? `<i>${num}</i>` : ''}${p.path ? `<span class="lv-path">${esc(p.path)} ›</span>` : ''}${ICONS[p.icon || 'text']}<b>${esc(p.name)}</b>`;
  const follow = () => {
    chase = performance.now() + 900;
    const f = () => {
      if (cur) place(sel, cur.el, true);
      if (performance.now() < chase) requestAnimationFrame(f);
    };
    f();
  };
  const targets = (p, s) => (s && s.on ? p.els.flatMap((e) => $$(s.on, e)) : p.els);
  /* all changes again, in the order they were made; hide leaves out those of one part */
  const puts = [];
  const show = (p, hide) => {
    while (puts.length) puts.pop()();
    marks.forEach((props, x) => props.forEach((k) => x.style.removeProperty(k)));
    marks.clear();
    const set = (t, k, v) => {
      t.style.setProperty(k, v);
      if (!marks.has(t)) marks.set(t, new Set());
      marks.get(t).add(k);
    };
    const all = Object.values(parts)
      .filter((q) => !hide || q !== p)
      .flatMap((q) => q.steps.map((s) => [q, s]));
    all.forEach(([, s]) => {
      if (!s.t) {
        clock += 1;
        s.t = clock;
      }
    });
    all.sort((a, b) => a[1].t - b[1].t).forEach(([q, s]) => {
      if (s.put) puts.push(s.put());
      (s.els || targets(q, s)).forEach((t) => {
        Object.entries(s.css || {}).forEach(([k, v]) => set(t, k, v));
        (s.tune || []).forEach((u) => set(t, u.prop, u.put ? u.put(u.val) : fmt(u.val, u.unit)));
      });
      (s.more || []).forEach((m) => m.els.forEach((t) => {
        Object.entries(m.css).forEach(([k, v]) => set(t, k, v));
      }));
    });
    follow();
    if (cfg.onchange) cfg.onchange(count());
  };
  const count = () => Object.values(parts).reduce((a, p) => a + p.steps.length, 0);
  const card = (p) => {
    if (!p.steps.length) {
      if (p.card) p.card.remove();
      p.card = null;
      p.num = 0;
      empty();
      return;
    }
    if (!p.card) {
      n += 1;
      p.num = n;
      p.card = document.createElement('article');
      p.card.className = 'lv-card';
      list.prepend(p.card);
      p.card.addEventListener('click', (e) => {
        if (!e.target.closest('button,input')) select(p.els[0], true);
      });
    }
    p.card.innerHTML = `<div class="lv-top"><span class="lv-pill">${pill({ ...p, path: '' }, p.num)}</span><button type="button" data-a="cmp" aria-pressed="false">Compare</button><button type="button" data-a="undo">Undo</button></div>${p.steps.map((s) => `<p class="lv-say">${esc(s.said || s.say)}</p>${s.wait ? `<p class="lv-work">${ICONS.spin} Working…</p>` : `<p class="lv-did"><b>${esc(s.did)}</b>${s.note ? ` ${esc(s.note)}` : ''}</p>${(s.lines || []).map(([a, b, c]) => `<p class="lv-line">${esc(a)} <span>${esc(b)}</span> → <b>${esc(c)}</b></p>`).join('')}`}`).join('')}${(() => {
      const s = p.steps[p.steps.length - 1];
      return !s.wait && s.tune
        ? s.tune
          .map(
            (u, i) => `<label class="lv-tune"><span>${esc(u.label)}</span><input type="range" data-i="${i}" min="${u.min}" max="${u.max}" step="${u.step}" value="${u.val}" style="--p:${((u.val - u.min) / (u.max - u.min)) * 100}%"><output>${fmt(u.val, u.unit)}</output></label>`,
          )
          .join('')
        : '';
    })()}`;
    $$('input', p.card).forEach((r) => r.addEventListener('input', () => {
      const u = p.steps[p.steps.length - 1].tune[+r.dataset.i];
      u.val = +r.value;
      r.style.setProperty('--p', `${((u.val - u.min) / (u.max - u.min)) * 100}%`);
      r.nextElementSibling.textContent = fmt(u.val, u.unit);
      root.classList.add('lv-hand');
      show(p);
    }));
    $$('input', p.card).forEach((r) => r.addEventListener('change', () => root.classList.remove('lv-hand')));
    $('[data-a=undo]', p.card).onclick = () => {
      const s = p.steps.pop();
      if (s && s.back) s.back();
      show(p);
      const had = p.card;
      card(p);
      if (cur && cur.p === p) pillNow();
      if (!p.card && had) sel.focus?.();
    };
    $('[data-a=cmp]', p.card).onclick = (e) => {
      const b = e.currentTarget;
      const v = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', v);
      b.textContent = v ? 'Show the change' : 'Compare';
      show(p, v);
    };
    p.card.classList.toggle('open', !!cur && cur.p === p);
    empty();
    list.scrollTop = 0;
  };
  const empty = () => {
    if (!count()) n = 0;
    panel.classList.toggle('has', count() > 0);
    const c = $('.lv-n', panel);
    if (c) c.textContent = count() || '';
  };
  /* the name of a part and of what is around it, the same under the pointer and when selected */
  const called = (box, el, p) => {
    $('.lv-pill', box).innerHTML = pill(p, p.num);
    if (!head) return;
    box.classList.toggle('on-gold', !!cfg.gold?.(el));
    $('.lv-head', box).classList.toggle('on-night', cfg.night ? cfg.night(el) : !!el.closest('.hero,.night,.dusk'));
    const up = cfg.up?.(el);
    if (!up) return;
    const b = document.createElement(box === sel ? 'button' : 'span');
    b.className = 'lv-up';
    b.textContent = partOf(up).name;
    if (box === sel) {
      b.type = 'button';
      b.setAttribute('aria-label', `Select the ${b.textContent.toLowerCase()} around it`);
      b.onclick = () => select(up);
    }
    $('.lv-pill b', box).before(b);
  };
  /* the field comes out of the name */
  const unfold = () => {
    if (still || !head) return;
    sel.classList.remove('opens');
    sel.getBoundingClientRect();
    sel.classList.add('opens');
  };
  const pillNow = () => {
    if (!cur) return;
    const { p } = cur;
    called(sel, cur.el, p);
    if (!head) return;
    /* a door to somewhere else, at the end of the bar */
    $('.lv-out', head)?.remove();
    const out = cfg.out?.(cur.el);
    if (out) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lv-out';
      b.textContent = out.say;
      b.setAttribute('aria-label', out.label);
      b.onclick = () => out.act(b);
      head.append(b);
    }
    /* the first suggestion that is not on yet */
    const next = p.asks.find((a) => !p.steps.some((s) => s.say === a.say || s.said === a.say));
    $('input', under).placeholder = next ? next.say : 'Ask for a change';
    $('.lv-take', under).hidden = !next;
  };
  const run = (p, i, said) => {
    const a = typeof i === 'object' ? i : p.asks[i];
    const s = {
      ...a, said, css: null, tune: null, wait: true,
    };
    p.steps = p.steps.filter((x) => x.say !== a.say);
    p.steps.push(s);
    card(p);
    pillNow();
    panel.classList.add('open');
    setTimeout(
      () => {
        if (!p.steps.includes(s)) return;
        s.wait = false;
        s.css = a.css;
        s.tune = a.tune && a.tune.map((u) => ({ ...u }));
        if (a.do) {
          s.redo = () => a.do(p.els[0]);
          s.back = s.redo();
        }
        show(p);
        card(p);
        if (cfg.onrun) cfg.onrun(p, a);
        /* it may have moved out of the view */
        if (cfg.top && cur && cur.p === p) {
          const { top, bottom } = cur.el.getBoundingClientRect();
          if (bottom > 0 && (top > window.innerHeight * 0.7 || bottom < cfg.top() + 80)) {
            window.scrollBy({ top: top - cfg.top() - 70, behavior: still ? 'instant' : 'smooth' });
          }
        }
        /* it is hidden: go to what is around it */
        if (cfg.up && cur && cur.p === p && !cur.el.getClientRects().length) {
          const up = cfg.up(cur.el);
          if (up) select(up, true);
          else drop();
        }
      },
      still ? 0 : 850,
    );
  };
  /* a change made on the page itself (handles.js). The same handle again goes on with its step */
  const hand = (p, step, done) => {
    let s = p.steps[p.steps.length - 1];
    if (s !== step) {
      if (s && s.say === step.say) {
        const {
          note, lines, t, more,
        } = s;
        Object.assign(s, step, { css: { ...s.css, ...step.css }, note, t });
        /* what an earlier colour did to the words holds until the new one says otherwise */
        const same = (a, b) => a.els[0] === b.els[0]
          && Object.keys(a.css)[0] === Object.keys(b.css)[0];
        const kept = (more || []).filter((m) => !(step.more || []).some((m2) => same(m, m2)));
        s.more = [...kept, ...(step.more || [])];
        if (lines && step.lines) {
          s.lines = lines.map(([k, from, to]) => {
            const line = step.lines.find((l) => l[0] === k);
            return [k, from, line ? line[2] : to];
          });
        }
      } else {
        s = step;
        p.steps.push(s);
      }
    }
    show(p);
    if (done) {
      card(p);
      pillNow();
      panel.classList.add('open');
    }
    return s;
  };
  if (cfg.handles) {
    grips = cfg.handles({
      sel, root, now: () => cur, hand,
    });
  }
  const refuse = (box, text) => {
    let t = $('.lv-no', box);
    if (!t) {
      t = document.createElement('p');
      t.className = 'lv-no';
      t.setAttribute('role', 'status');
      box.append(t);
    }
    t.innerHTML = `${esc(text)}${$('#install') && /model/.test(text) ? ' <a href="#install">Get Stardust</a>' : ''}`;
  };
  /* a text answers plain requests first (smaller, thinner, red…); a block goes to its own
     suggestions */
  const typed = (p, el, v) => {
    if (p.auto) return cfg.read(p, el, v) || { no: NOTE };
    const a = known(p, el, v);
    return (a.no && cfg.read?.(p, el, v)) || a;
  };
  const known = (p, el, v) => {
    const near = closest(v, p.asks);
    const exact = near >= 0 && p.asks[near].say.toLowerCase() === v.toLowerCase();
    const text = (p.icon || 'text') === 'text';
    if (exact || (!text && near >= 0)) return near;
    const a = text || p.kind === 'button' ? read(v, el, p) : null;
    const hue = near >= 0
      && a
      && a.css
      && Object.keys(a.css).join() === 'color'
      && p.asks[near].css
      && p.asks[near].css.color
      && hued(v)
        === hued(`${p.asks[near].say} ${p.asks[near].also || ''}`.replace(/\blight\b/g, ''))
      && !/\b(whole|entire|all)\b/i.test(v);
    if (hue) return near;
    if (a && !a.no) return a;
    return near >= 0 ? near : a || { no: NOTE };
  };
  const watch = new ResizeObserver(() => cur && place(sel, cur.el, true));
  const select = (el, quiet) => {
    if (cfg.can && !cfg.can(el)) return;
    const p = partOf(el, true);
    if (editing) keep(true);
    if (cur?.el !== el) unfold();
    cur = { el, p };
    sel.hidden = false;
    hov.hidden = true;
    if (p.steps.length) panel.classList.add('open');
    Object.values(parts).forEach((q) => q.card && q.card.classList.toggle('open', q === p));
    $('.lv-no', head || under)?.remove();
    const ask = `Ask for a change to this ${p.kind || 'part'}`;
    under.innerHTML = head
      ? prompt('', `${ask}. The right arrow takes the suggestion`)
      : `${prompt(ask)}<div class="lv-sug">${p.asks.map((a, i) => `<button type="button" data-i="${i}">${esc(a.say)}</button>`).join('')}</div>`;
    if (head) takes(under);
    pillNow();
    $$('.lv-sug button', under).forEach((b) => {
      b.onclick = () => run(p, +b.dataset.i);
    });
    const f = $('form', under);
    f.onsubmit = (e) => {
      e.preventDefault();
      const v = $('input', f).value.trim();
      if (!v) return;
      const a = typed(p, el, v);
      if (a.no) refuse(head || under, a.no);
      else {
        const no = $('.lv-no', head || under);
        if (no) no.remove();
        $('input', f).value = '';
        run(p, a, v);
      }
    };
    watch.disconnect();
    watch.observe(el);
    place(sel, el, true);
    if (cfg.onselect) cfg.onselect(p);
    follow();
    if (!quiet) $('input', f).focus({ preventScroll: true });
  };
  const drop = () => {
    cur = null;
    if (cfg.onselect) cfg.onselect(null);
    sel.hidden = true;
    Object.values(parts).forEach((q) => q.card && q.card.classList.remove('open'));
  };
  const keep = (yes) => {
    const { el, was, p } = editing;
    editing = null;
    el.removeAttribute('contenteditable');
    const now = el.textContent.trim();
    if (!yes || !now) {
      el.innerHTML = was;
      return;
    }
    const words = el.innerHTML;
    if (words === was) return;
    const text = new DOMParser().parseFromString(was, 'text/html').body.textContent;
    p.steps.push({
      say: 'You changed the words',
      said: 'You changed the words',
      did: 'On the page, in its own font.',
      tag: 'new words',
      lines: [['Words', text.slice(0, 26), now.slice(0, 40)]],
      redo: () => {
        const w = el.innerHTML;
        el.innerHTML = words;
        return () => {
          el.innerHTML = w;
        };
      },
      back: () => {
        el.innerHTML = was;
      },
    });
    card(p);
    pillNow();
    show(p);
  };
  const rewrite = (e) => {
    const el = find(e.target);
    if (!el || !partOf(el)?.edit) return;
    e.preventDefault();
    select(el, true);
    editing = { el, was: el.innerHTML, p: parts[el.dataset.lp] };
    el.contentEditable = 'plaintext-only';
    if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
    el.focus();
    const r = document.createRange();
    r.selectNodeContents(el);
    const g = getSelection();
    g.removeAllRanges();
    g.addRange(r);
    follow();
  };
  root.addEventListener('dblclick', rewrite);
  root.addEventListener('keydown', (e) => {
    if (editing) {
      if (e.key === 'Enter') {
        e.preventDefault();
        keep(true);
      }
      if (e.key === 'Escape') {
        keep(false);
      }
      follow();
      e.stopPropagation();
    } else if (e.key === 'Escape' && cur) {
      const b = cur.el;
      drop();
      if (b.tabIndex >= 0) b.focus();
    } else if (
      (e.key === 'Enter' || e.key === ' ')
      && (cfg.find ? find(e.target) === e.target : e.target.matches('[data-lp]') && find(e.target))
    ) {
      e.preventDefault();
      select(e.target);
    }
  });
  root.addEventListener('focusout', (e) => {
    if (editing && e.target === editing.el) keep(true);
  });
  /* a part can grow under the pointer: its frame goes with it */
  let pointed = null;
  const grows = new ResizeObserver(() => !hov.hidden && pointed && place(hov, pointed, !!head));
  let stale = false;
  const over = (e) => {
    if (e.pointerType === 'touch') return;
    stale = false;
    const el = find(e.target);
    if (!el || e.target.closest('.lv-layer') || (cur && cur.el === el) || editing) {
      hov.hidden = true;
      return;
    }
    const p = partOf(el);
    if (!p) return;
    hov.hidden = false;
    called(hov, el, p);
    place(hov, el, !!head);
    if (pointed === el) return;
    pointed = el;
    grows.disconnect();
    grows.observe(el);
  };
  root.addEventListener('pointerover', over);
  /* after a scroll the pointer can be on a part without having entered it */
  root.addEventListener('pointermove', (e) => stale && over(e));
  root.addEventListener('pointerleave', () => {
    hov.hidden = true;
  });
  root.addEventListener('click', (e) => {
    if (e.target.closest('.lv-layer') || editing) return;
    const el = find(e.target);
    if (!el) {
      if (cur && !e.target.closest('a,button,input,label,.lv-panel')) drop();
      return;
    }
    if (
      e.target.closest('a,button,input')
      && !el.matches('a,button')
      && !el.contains(e.target.closest('.shop'))
    ) return;
    e.preventDefault();
    if (cur && cur.el === el && e.detail > 1) return;
    select(el, e.pointerType === 'touch');
  });
  new ResizeObserver(() => {
    if (cur) place(sel, cur.el, true);
  }).observe(root);
  if (document.fonts) document.fonts.ready.then(() => cur && place(sel, cur.el, true));
  const cross = $('.lv-close', panel);
  if (cross) cross.onclick = () => panel.classList.remove('open');
  empty();
  /* a change that is already there when the page opens: no waiting */
  const start = (k, i) => {
    const p = parts[k];
    const a = p.asks[i];
    const s = { ...a, tune: a.tune && a.tune.map((u) => ({ ...u })) };
    if (a.do) {
      s.redo = () => a.do(p.els[0]);
      s.back = s.redo();
    }
    p.steps.push(s);
    show(p);
    card(p);
  };
  if (cfg.top) {
    window.addEventListener('scroll', () => {
      hov.hidden = true;
      stale = true;
      if (cur) place(sel, cur.el, true);
    }, { passive: true });
  }
  const api = {
    start,
    pick: (el, q) => select(el, q),
    /* a change made elsewhere: put() makes it and gives the way back */
    add: (el, step) => {
      const p = partOf(el, true);
      p.steps.push(step);
      show(p);
      card(p);
      pillNow();
      panel.classList.add('open');
    },
    rewrite,
    drop,
    now: () => cur?.el,
    writing: () => editing?.el,
    apply: (k, i) => run(parts[k], i),
    has: (k, i) => parts[k].steps.some((s) => s.say === parts[k].asks[i].say),
    select: (k, q) => select(parts[k].els[0], q),
    adopt,
    follow,
    count,
    reset: () => {
      Object.values(parts).forEach((p) => {
        while (p.steps.length) {
          const s = p.steps.pop();
          if (s.back) s.back();
        }
        show(p);
        card(p);
      });
      pillNow();
    },
    /* a version: which changes are on, with where their sliders stood; named from what they did */
    take: () => {
      const t = [];
      const s = {};
      Object.values(parts).forEach((p) => {
        s[p.k] = p.steps
          .filter((x) => !x.wait)
          .map((x) => ({ ...x, tune: x.tune && x.tune.map((u) => ({ ...u })) }));
        s[p.k].forEach((x) => x.tag && t.push(x.tag));
      });
      const w = [...new Set(t)].slice(0, 2).join(', ');
      return { name: w ? w[0].toUpperCase() + w.slice(1) : 'Original', n: t.length, s };
    },
    put: (v) => {
      api.reset();
      Object.values(parts).forEach((p) => {
        p.steps = ((v && v.s[p.k]) || []).map((x) => ({
          ...x,
          tune: x.tune && x.tune.map((u) => ({ ...u })),
        }));
        p.steps.forEach((x) => {
          if (x.redo) x.back = x.redo();
        });
        if (p.steps.length) {
          show(p);
          card(p);
        }
      });
      pillNow();
    },
  };
  return api;
}
