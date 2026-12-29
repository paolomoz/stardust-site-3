/* Stardust Live runs on this very page. The title and the text under it can be changed at once, and
   the title is selected when the page opens. The switch in the header makes every part of the page
   one to change (page-parts.js): texts, buttons, cards, the grid around them, sections. What was
   changed is listed in a small panel with one way back. */
import {
  $, $$, el,
} from './dom.js';
import doors from './doors.js';
import glow from './glow.js';
import handles from './handles.js';
import live, { loadLiveStyles, panelHtml } from './live.js';
import readPart from './ask-blocks.js';
import {
  LIST, describe, isGold, isNight, parentOf, partAt, places, shown,
} from './page-parts.js';

const heading = (path, weight, more) => ({
  name: 'Heading',
  path,
  kind: 'title',
  icon: 'text',
  edit: true,
  asks: [
    {
      say: 'Make it bolder',
      also: 'heavier weight strong',
      did: 'The title is heavier, in the same size.',
      lines: [['Weight', String(weight), '640']],
      css: { 'font-weight': 640 },
      tune: [{
        label: 'Weight', prop: 'font-weight', min: 200, max: 900, step: 10, val: 640,
      }, {
        label: 'Scale', prop: '--fs', min: 0.7, max: 1.25, step: 0.01, val: 1,
      }],
    },
    {
      say: 'Say it louder',
      also: 'bigger larger size huge',
      did: 'A quarter larger, and tighter to match.',
      lines: [['Scale', '1', '1.25']],
      css: { '--fs': 1.25, 'letter-spacing': '-.03em' },
      tune: [{
        label: 'Scale', prop: '--fs', min: 0.7, max: 1.5, step: 0.01, val: 1.25,
      }],
    },
    more || {
      say: 'Try it in cobalt', also: 'blue colour color electric', did: 'The title is electric blue. Contrast stays above 7 to 1.', lines: [['Colour', '#121B2E', '#1E489D']], css: { color: '#1E489D' },
    },
  ],
});

/* the word in <em> is the one that can carry the light */
const carry = (h1) => {
  const word = $('em', h1)?.textContent.trim().replace(/\W+$/, '');
  return word && {
    say: `Let “${word}” carry the light`, also: 'gold colour color yellow', on: 'em', did: `“${word}” is gold now. The rest stays white.`, lines: [['Colour', '#F5F5F5', '#E7A52D']], css: { color: '#E7A52D' },
  };
};

const PARTS = {
  lede: {
    name: 'Text',
    path: 'Hero',
    icon: 'text',
    edit: true,
    asks: [{
      say: 'Make it easier to read',
      also: 'bigger larger size',
      did: 'Larger, on shorter lines.',
      lines: [['Scale', '1', '1.18']],
      css: { '--fs': 1.18, 'max-width': '27em' },
      tune: [{
        label: 'Scale', prop: '--fs', min: 0.8, max: 1.4, step: 0.01, val: 1.18,
      }, {
        label: 'Line height', prop: 'line-height', min: 1.1, max: 1.9, step: 0.01, val: 1.4,
      }],
    }],
  },
  say: { ...heading('', 300), name: 'Statement', edit: false },
};

/* the switch in the header is dressed as a selected part: the frame, the corner tiles, and a tile
   that moves. Until it is used, a pointer comes by now and then, tries it, and leaves */
const switcher = (flip) => {
  const b = el('button', 'edit-switch');
  b.type = 'button';
  b.setAttribute('role', 'switch');
  b.setAttribute('aria-checked', 'false');
  b.innerHTML = '<span><b>Edit</b><span class="es-this"> this</span> page</span><i aria-hidden="true"></i><svg class="es-hand" viewBox="0 0 16 16" aria-hidden="true"><path d="m2 2 11.500 4.700-5 1.800-1.800 5z"/></svg>';
  let tried = false;
  const invite = () => {
    if (tried || !b.checkVisibility() || b.matches(':hover, :focus-visible')) return;
    b.classList.remove('invite');
    /* read the size: the act starts again */
    b.getBoundingClientRect();
    b.classList.add('invite');
  };
  b.onanimationend = (e) => { if (e.animationName === 'es-hand') b.classList.remove('invite'); };
  b.onpointerenter = () => b.classList.remove('invite');
  [2600, 12000].forEach((t) => setTimeout(() => window.scrollY < 60 && invite(), t));
  b.onclick = () => {
    tried = true;
    b.classList.remove('invite');
    document.body.classList.add('tried');
    flip();
  };
  /* wide: beside the buttons; narrow: under the chapters, behind the menu */
  const narrow = window.matchMedia('(width <= 860px)');
  const lay = () => {
    const to = narrow.matches ? $('.header nav') : $('.header .tools');
    if (!to) return false;
    if (narrow.matches) to.append(b);
    else to.prepend(b);
    return true;
  };
  narrow.addEventListener('change', lay);
  $('header').addEventListener('click', (e) => {
    if (narrow.matches && e.target.closest('.menu')) setTimeout(invite, 350);
  });
  if (!lay()) {
    const wait = new MutationObserver(() => lay() && wait.disconnect());
    wait.observe($('header'), { childList: true, subtree: true });
  }
  return b;
};

export default async function pageLive(hero) {
  await loadLiveStyles();
  const h1 = $('h1', hero);
  const parts = { ...PARTS, h1: heading('Hero', 250, carry(h1)) };
  const open = ['h1', 'lede'];
  let editing = false;
  /* out to the canvas: a section or the whole page, and its variants (canvas.js) */
  let board = null;
  let page = null;
  const step = async (key, from) => {
    const [{ default: canvas }, looks] = await Promise.all([import('./canvas.js'), import('./looks.js')]);
    board = board || await canvas({
      get places() { return places(); },
      top: () => $('header').offsetHeight,
      worn: (p) => looks.worn(p.els()),
      use: (p, v) => page.add(p.kind === 'hero' ? $('.hero') : p.el, {
        say: `Variant ${v.name}`,
        said: v.look ? `Use the variant “${v.name}”` : 'Go back to the original',
        did: v.look ? v.did || 'It is on the page.' : 'The look it came with is on the page.',
        lines: [],
        css: {},
        put: () => looks.wear(p.els(), v.look),
      }),
    });
    page.drop();
    board.open(key, from);
  };
  const isOpen = (n) => open.includes(n.dataset.lp) && !n.closest('[data-live]');
  $$('[data-lp]', hero).forEach((n) => { n.tabIndex = 0; });
  const panel = el('aside', 'lv-panel float');
  panel.setAttribute('aria-label', 'Changes on this page');
  panel.innerHTML = panelHtml('Changes on this page', 'Select any part of the page: a title, a card, the grid around it. Links and tabs wait until you switch editing off.', '<button type="button" class="lv-reset">Put it all back</button>');
  document.body.append(panel);
  document.body.classList.add('editable');
  page = live(document.body, {
    parts,
    panel,
    bar: true,
    handles,
    part: describe,
    can: (n) => editing || isOpen(n),
    find: (t) => {
      if (editing) return partAt(t);
      const n = t.closest?.('[data-lp]');
      return n && isOpen(n) ? n : null;
    },
    up: (n) => (editing ? parentOf(n) : null),
    read: readPart,
    out: (n) => {
      const p = editing && places().find((q) => q.el === n || q.el === n.closest('.hero-container, footer'));
      return p && n.matches('.section, .hero, .footer')
        ? { say: 'Canvas', label: `Open ${p.name} in its canvas`, act: (b) => step(p.key, b) } : null;
    },
    night: isNight,
    gold: isGold,
    top: () => (editing ? $('header').offsetHeight : 0),
    onchange: (n) => { if (!n && !editing) panel.classList.remove('open'); },
  });
  $('.lv-reset', panel).onclick = () => page.reset();
  $('header', panel).onclick = (e) => {
    if (!e.target.closest('.lv-close')) panel.classList.toggle('unfold');
  };
  if (window.scrollY < window.innerHeight) page.select('h1', true);

  /* the whole page: a click selects and nothing else happens. What the blocks do with the pointer
     waits */
  const reached = [];
  const ways = doors({ places, step });
  let understood = false;
  const hint = glow({
    list: shown,
    name: (n) => describe(n).name,
    night: isNight,
    skip: (n) => n === page.now(),
  });
  const button = switcher(() => {
    editing = !editing;
    button.setAttribute('aria-checked', editing);
    document.body.classList.toggle('editing', editing);
    $('.header.open .menu')?.click();
    if (editing) {
      hint.start(button, understood);
      ways.show(button);
      $$(LIST).forEach((n) => {
        if (n.tabIndex >= 0 || partAt(n) !== n) return;
        n.tabIndex = 0;
        reached.push(n);
      });
      panel.classList.add('open');
    } else {
      hint.stop();
      ways.hide();
      reached.splice(0).forEach((n) => n.removeAttribute('tabindex'));
      const now = page.now();
      if (now && !isOpen(now)) page.drop();
      if (!page.count()) panel.classList.remove('open');
    }
  });
  const hold = (e) => {
    const t = e.target;
    if (!editing || !t.closest || page.writing()?.contains(t)) return;
    const n = partAt(t);
    /* a second click on a tab or an arrow, once it is selected, does what it does */
    const again = n && n === page.now() && n.matches('.seg button, .arrows button');
    if (again) return;
    e.stopPropagation();
    if (e.type === 'click') {
      e.preventDefault();
      if (n && !(n === page.now() && e.detail > 1)) {
        understood = true;
        hint.stop();
        page.pick(n, e.pointerType === 'touch');
      }
    }
    if (e.type === 'dblclick') page.rewrite(e);
  };
  ['click', 'dblclick', 'pointerdown', 'pointerenter', 'mouseenter', 'focus', 'focusin', 'dragstart'].forEach((k) => {
    $$('main, footer').forEach((n) => n.addEventListener(k, hold, true));
  });
}
