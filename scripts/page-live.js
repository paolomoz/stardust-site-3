/* Stardust Live runs on this very page: the headline is selected when it opens, and any heading and
   the statement can be changed. The cards are not a part to change: a click opens them. What was
   changed is listed in a small panel with one way back. */
import {
  $, $$, el,
} from './dom.js';
import { loadCSS } from './aem.js';
import {
  dress, outline, switcher, typeOnce,
} from './ask-options.js';
import live, { loadLiveStyles, panelHtml } from './live.js';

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

export default async function pageLive(hero) {
  await Promise.all([loadLiveStyles(), loadCSS(`${window.hlx.codeBasePath}/styles/ask-options.css`)]);
  const h1 = $('h1', hero);
  const parts = { ...PARTS, h1: heading('Hero', 250, carry(h1)) };
  const reach = (scope) => $$('[data-lp]', scope).forEach((n) => {
    if (!n.closest('[data-live]')) n.tabIndex = 0;
  });
  reach(hero);
  const panel = el('aside', 'lv-panel float');
  panel.setAttribute('aria-label', 'Changes on this page');
  panel.innerHTML = panelHtml('Changes on this page', 'Select a part of the page.', '<button type="button" class="lv-reset">Put it all back</button>');
  document.body.append(panel);
  document.body.classList.add('editable');
  const page = live(document.body, {
    parts,
    panel,
    tab: true,
    dress,
    outline,
    onchange: (n) => { if (!n) panel.classList.remove('open'); },
  });
  $('.lv-reset', panel).onclick = () => page.reset();
  const open = () => {
    page.select('h1', true);
    typeOnce($('.lv-head input'), parts.h1.asks[0].say);
  };
  if (window.scrollY < window.innerHeight) open();
  switcher(open);

  /* the chapters below, as soon as they are there */
  const rest = () => {
    $$('main > .section:is(.dawn, .chapter, .split) > .default-content-wrapper h2').forEach((h) => {
      const name = h.textContent.trim();
      parts[h.id] = heading(name, 250);
      h.dataset.lp = h.id;
    });
    reach($('main'));
    page.adopt();
  };
  if (window.sectionsLoaded) rest();
  else window.addEventListener('sections:loaded', rest, { once: true });
}
