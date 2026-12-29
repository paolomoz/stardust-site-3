/* Every element of the page as a part to change, for the page edit mode: what it is called, what
   can be asked, which handles it has. The first rule that an element matches names it. */
import { isGrid } from './ask-blocks.js';

/* the sections, as places that can be opened in a canvas: the class of the section, the name, the
   kind of thing it is for a look (looks.js) */
const PLACES = [
  ['hero-container', 'Hero', 'hero'],
  ['routes-container', 'Three routes', 'routes'],
  ['demo-container', 'Demo', 'routes'],
  ['bento-container', 'Live', 'bento'],
  ['statement-container', 'Statement', 'statement'],
  ['split', 'Migrate', 'steps'],
  ['skills-container', 'Redesign', 'skills'],
  ['seeds-container', 'Seeds', 'seeds'],
  ['compare-container', 'Comparison', 'compare'],
  ['install-container', 'Install', 'install'],
  ['footer-wrapper', 'Footer', 'footer'],
];
export const placeOf = (el) => {
  const c = el.querySelector(':scope > .skills-wrapper > .steps') ? 'split' : '';
  const p = PLACES.find(([k]) => k === c || (!c && el.classList.contains(k)));
  return p && {
    key: p[0], name: p[1], kind: p[2], el, els: () => [el],
  };
};
export const places = () => {
  const all = [...document.querySelectorAll('body > main > .section, body > footer')]
    .filter((n) => n.getClientRects().length).map(placeOf).filter(Boolean);
  const whole = {
    key: 'page', name: 'Whole page', kind: 'page', el: document.querySelector('main'), els: () => all.map((p) => p.el),
  };
  return [whole, ...all];
};

const TEXT = ['sides', 'ends', 'gap', 'round', 'size', 'ink', 'fill'];
const BOX = ['round', 'gap'];
const title = (night) => ({
  name: 'Heading', kind: 'title', edit: true, grips: TEXT, asks: ['Make it bolder', 'Make it louder', night ? 'Make it gold' : 'Try it in cobalt'],
});
const words = (name) => () => ({
  name, kind: 'text', edit: true, grips: TEXT, asks: ['Make it a little larger', 'Make it bolder'],
});
const button = () => ({
  name: 'Button', kind: 'button', edit: true, grips: TEXT, asks: ['Round its corners', 'Make it larger', 'Make it green'],
});
const demo = (name) => () => ({
  name, kind: 'picture', icon: 'box', grips: BOX, asks: ['Round its corners', 'Give it a shadow'],
});
const card = (name, more) => (night, el) => ({
  name,
  kind: 'card',
  icon: 'box',
  words: 'h3, h4, strong',
  grips: ['sides', 'ends', 'round', isGrid(el.parentElement) && 'span', 'ink', 'fill'],
  asks: isGrid(el.parentElement) ? ['Make this card wider', 'Round its corners', 'Move it first'] : ['Round its corners', 'Move it first'],
  ...more,
});
const cards = (name, items, more) => (night, el) => ({
  name,
  kind: 'cards',
  icon: 'board',
  items: `:scope > ${items}`,
  words: `:scope > ${items} :is(h3, h4, strong)`,
  grips: ['gutter', 'round', 'gap', isGrid(el) && 'cols', 'ink', 'fill'],
  asks: isGrid(el) ? ['Put them in two columns', 'More space between the cards', 'Make them all the same size'] : ['More space between the cards', 'Round their corners', 'Reverse the order'],
  ...more,
});
const section = (name) => (night, el) => ({
  name: name || placeOf(el)?.name || 'Section', kind: 'section', icon: 'page', words: ':scope > .default-content-wrapper :is(h1, h2, h3, p)', grips: ['ends', 'fill'], asks: ['Give it more air', 'Make it beige'],
});

/* a picture covers these cards: no padding and no fill to see */
const poster = { cover: true, grips: ['round', 'span', 'ink'] };

const RULES = [
  ['.button', button],
  ['h1, h2, h3, h4', title],
  ['.seg button, .arrows button', button],
  ['a', words('Link')],
  ['p, li, figcaption, .compare-lines > div, .term-name', words('Text')],
  ['.bento > .bc', card('Card')],
  ['.skill', (n, el) => ({ ...card('Card')(n, el), ...poster, grips: ['round', isGrid(el.parentElement) && 'span', 'ink'] })],
  ['.seed', card('Card', { cover: true, grips: ['round', 'ink'], asks: ['Round its corners'] })],
  ['.footer .column', card('Column', { asks: ['Make this column wider', 'Move it first'] })],
  ['.bento', cards('Cards', '.bc')],
  ['.skill-row', cards('Cards', '.skill', { cover: true, grips: null })],
  ['.footer .columns', cards('Columns', '.column', { asks: ['Put them in two columns', 'More space between the columns'] })],
  ['.seg', demo('Tabs')],
  ['.term', demo('Terminal')],
  ['.diagram', demo('Diagram')],
  ['.flow', demo('Workflow')],
  ['.cut', demo('Comparison')],
  ['picture, img', demo('Picture')],
  ['.seed-view', demo('Carousel')],
  ['.compare', demo('Comparison')],
  ['.footer', section('Footer')],
  ['.hero', section('Hero')],
  ['.section:not(.hero-container)', section()],
  ['main', () => ({
    name: 'Page', kind: 'page', icon: 'page', grips: [], asks: [],
  })],
];
/* these act by themselves: they are one part, whatever is in them */
const WHOLE = '.bc-art, .flow, .ov, .demo-stage, .bd, .diagram, .cut, .term';
const SKIP = '.cv, .lv-layer, .lv-panel, header, dialog, .vh';
const NIGHT = '.hero, .night, .dusk, footer';

const ruleOf = (el) => RULES.find(([s]) => el.matches(s));

/* the part under the pointer; from an element that acts by itself, that element */
export const partAt = (t) => {
  if (!t.closest || t.closest(SKIP) || !t.closest('main, footer')) return null;
  const all = t.closest('[data-lp="say"]') || t.closest(WHOLE);
  if (all) return all;
  for (let el = t; el && !el.matches('main, footer'); el = el.parentElement) {
    if (ruleOf(el) && !(el.matches('picture, img') && el.closest('.skill, .seed')) && el.getClientRects().length) return el;
  }
  return null;
};
/* a line that holds only links or buttons is not worth a stop of its own */
const bare = (n) => n.matches('p, li') && [...n.childNodes].every((c) => (c.nodeType === 1 ? c.matches('.button, a, button, :has(> .button)') : !c.textContent.trim()));
export const parentOf = (el) => {
  let up = partAt(el.parentElement);
  while (up && bare(up)) up = partAt(up.parentElement);
  return up;
};
export const isGold = (el) => !!el.closest('[data-gold]');
export const isNight = (el) => {
  const look = el.closest('[data-night]');
  return look ? look.dataset.night === '1' : !!el.closest(NIGHT);
};

export const describe = (el) => {
  const make = ruleOf(el)?.[1] || demo('Demo');
  const p = make(isNight(el), el);
  if (!p.grips) p.grips = ['gutter', 'round', 'gap', isGrid(el) && 'cols', 'ink'];
  return {
    icon: 'text', auto: true, ...p, asks: p.asks.map((say) => ({ say })),
  };
};
/* all of them, for the keyboard */
export const LIST = `:is(main, footer) :is(${RULES.map(([s]) => s).join(', ')})`;
/* the ones to show when editing starts: what is in the sections, not the sections and rows
   around it */
const AROUND = '.section, .hero, .footer, .bento, .skill-row, .columns, .compare, .seed-view, p a:not(.button), .column *';
export const shown = () => [...document.querySelectorAll(`${LIST}, .flow, .ov, .demo-stage, [data-lp="say"]`)]
  .filter((n) => !n.matches(AROUND) && !bare(n) && partAt(n) === n);
