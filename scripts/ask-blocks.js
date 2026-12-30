/* What the prompt can do with a part that is more than a text: a card, a grid of cards, a picture,
   a section. It reads columns, gaps, corners, room, order, size, shadow and fill, without a
   model. The handles (handles.js) make their changes with the same functions. */
import { $$, clamp } from './dom.js';
import {
  hexOf, hued, inkOn, ratio, read, shade,
} from './ask.js';

const cs = (e) => getComputedStyle(e);
const num = (e, k) => parseFloat(cs(e)[k]) || 0;
const seen = (e) => e.getClientRects().length > 0;
const COUNT = {
  one: 1, single: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
};
const PLACE = {
  first: 0, second: 1, third: 2, fourth: 3, fifth: 4, sixth: 5,
};

/* ------------------------------------------------------------------------------------- the grid */

export const itemsOf = (el, p) => (p.items ? $$(p.items, el).filter(seen) : [el]);
export const wordsOf = (el, p) => $$(p.words || 'h1, h2, h3, h4', el);
export const isGrid = (el) => cs(el).display === 'grid';
export const columnsOf = (el) => cs(el).gridTemplateColumns.split(' ').length;
/* how many columns fit: a card keeps a width that its words and picture can be read at */
export const most = (el) => {
  const gap = num(el, 'columnGap');
  const least = window.innerWidth <= 640 || el.closest('footer') ? 140 : 250;
  return clamp(Math.floor((el.clientWidth + gap) / (least + gap)), columnsOf(el), 6);
};
/* how many columns a card takes, as it is laid out now */
export const spanOf = (card) => {
  const grid = card.parentElement;
  const n = columnsOf(grid);
  const gap = num(grid, 'columnGap');
  const inner = grid.clientWidth - num(grid, 'paddingLeft') - num(grid, 'paddingRight');
  const one = (inner - gap * (n - 1)) / n;
  return clamp(Math.round((card.offsetWidth + gap) / (one + gap)), 1, n);
};
const inOrder = (cards) => cards
  .map((c, i) => [c, num(c, 'order'), i])
  .sort((a, b) => a[1] - b[1] || a[2] - b[2])
  .map(([c]) => c);
/* a card whose height comes from its width keeps the height it has */
const still = (card) => (cs(card).aspectRatio === 'auto' ? {} : { 'aspect-ratio': 'auto', 'min-height': `${card.offsetHeight}px` });

/* the spans in n columns: a row that is not full gives its room to the cards in it */
const spread = (spans, n) => {
  const out = spans.map((s) => Math.min(s, n));
  let row = [];
  let used = 0;
  const close = () => {
    for (let i = row.length - 1; used < n && row.length; i = (i || row.length) - 1) {
      out[row[i]] += 1;
      used += 1;
    }
    row = [];
    used = 0;
  };
  out.forEach((s, i) => {
    if (used + s > n) close();
    row.push(i);
    used += s;
  });
  close();
  return out;
};

/* how much each card takes before the first change of columns: a whole row stays a whole row */
const natural = new WeakMap();

export const columns = (el, p, n, same) => {
  const cards = inOrder(itemsOf(el, p));
  const was = columnsOf(el);
  const spans = cards.map((c) => {
    const s = spanOf(c);
    if (!natural.has(c)) natural.set(c, s === was && was > 1 ? 99 : s);
    return same ? 1 : natural.get(c);
  });
  const to = same ? spans : spread(spans, n);
  return {
    say: 'Columns',
    said: `You set ${n} column${n > 1 ? 's' : ''}`,
    did: n === 1 ? 'The cards are in one column.' : `The cards are in ${n} columns, and every row is full.`,
    tag: `${n} column${n > 1 ? 's' : ''}`,
    lines: [['Columns', String(was), String(n)]],
    css: { 'grid-template-columns': `repeat(${n}, minmax(0, 1fr))` },
    more: cards.map((c, i) => ({ els: [c], css: { 'grid-column': `span ${to[i]}`, ...still(c) } })),
  };
};

const gapTo = (el, to) => {
  const was = Math.round(num(el, 'columnGap'));
  return {
    did: `The gap is ${to > was ? 'wider' : 'narrower'}.`,
    tag: to > was ? 'wider gap' : 'narrower gap',
    lines: [['Gap', `${was}px`, `${to}px`]],
    css: { gap: `${to}px` },
    tune: [{
      label: 'Gap', prop: 'gap', unit: 'px', min: 0, max: 80, step: 1, val: to,
    }],
  };
};

/* a card in its grid: v columns wide, h high */
export const resized = (card, v, h) => {
  const n = columnsOf(card.parentElement);
  return {
    css: { 'aspect-ratio': 'auto' },
    tune: [{
      label: 'Columns', prop: 'grid-column', min: 1, max: Math.max(2, n), step: 1, val: v, put: (x) => `span ${Math.min(x, n)}`,
    }, {
      label: 'Height', prop: 'min-height', unit: 'px', min: 200, max: 1000, step: 10, val: h,
    }],
    more: [{ els: [card.parentElement], css: { 'grid-auto-flow': 'dense' } }],
  };
};

const ordered = (list) => list.map((c, i) => ({ els: [c], css: { order: i } }));

/* ------------------------------------------------------------------------------------ surfaces */

/* a fill: words that would not read on it change too, and a text gets some room around it */
export const filled = (el, p, colour) => {
  const cards = itemsOf(el, p);
  const none = colour === 'transparent';
  const text = !p.items && !p.words;
  const css = { 'background-color': colour };
  const more = [];
  const lines = [['Fill', hexOf(cs(cards[0]).backgroundColor) || 'none', none ? 'none' : colour.toUpperCase()]];
  if (none) return { els: cards, css, lines };
  if (text && !num(el, 'paddingTop') && !num(el, 'paddingLeft')) {
    const f = num(el, 'fontSize');
    const [y, x] = [Math.round(clamp(f * 0.16, 8, 20)), Math.round(clamp(f * 0.3, 14, 32))];
    Object.assign(css, { 'padding-block': `${y}px`, 'padding-inline': `${x}px` });
    const o = el.parentElement;
    const free = o.clientWidth - num(o, 'paddingLeft') - num(o, 'paddingRight') - el.offsetWidth;
    if (free >= x * 2) css['box-sizing'] = 'content-box';
    lines.push(['Padding', '0', `${y}px ${x}px`]);
  }
  const words = text ? [el] : wordsOf(el, p).flatMap((w) => [w, ...$$('em, a:not(.button)', w)]);
  const dim = words.filter((w) => ratio(cs(w).color, colour) < 4.5);
  if (dim.length) {
    const ink = inkOn(colour);
    lines.push(['Text', hexOf(cs(dim[0]).color), ink]);
    more.push({ els: dim, css: { color: ink } });
  }
  /* the shader of a card would lie over the fill */
  const light = cards.flatMap((c) => [...c.children].filter((n) => n.matches('.sig')));
  if (light.length) more.push({ els: light, css: { opacity: '0' } });
  return {
    els: cards, css, lines, more,
  };
};

const box = (low, el, p) => {
  const has = (r) => r.test(low);
  const cards = itemsOf(el, p);
  const [one] = cards;
  const it = p.items ? 'The cards have' : 'It has';
  const less = has(/\b(less|not so|too|without|no|remove|fewer)\b/);
  const exact = low.match(/(\d{1,3})\s*(?:px|pixels)?\b/);
  if (has(/\b(corners?|round|rounded|rounder|roundness|radius|square|squared|sharp|sharper|pill)\b/)) {
    const was = Math.round(num(one, 'borderTopLeftRadius'));
    let to = Math.min(40, Math.max(18, was * 2));
    if (has(/\b(square|squared|sharp|sharper)\b/) || less) to = 0;
    if (has(/\bpill\b/)) to = 99;
    if (exact) to = +exact[1];
    if (to === was) return { no: `The corners are already ${was}px.` };
    return {
      els: cards,
      did: `${it} ${to ? `${to > was ? 'rounder' : 'sharper'} corners` : 'square corners'}.`,
      tag: to > was ? 'round corners' : 'sharp corners',
      lines: [['Radius', `${was}px`, `${to}px`]],
      css: {},
      tune: [{
        label: 'Radius', prop: 'border-radius', unit: 'px', min: 0, max: Math.max(80, to), step: 1, val: to,
      }],
    };
  }
  if (has(/\bshadows?\b|\blift(ed)?\b/)) {
    return {
      els: cards,
      did: less ? `${it} no shadow.` : `${it} a soft shadow.`,
      tag: less ? 'no shadow' : 'shadow',
      css: { 'box-shadow': less ? 'none' : '0 24px 48px -20px rgb(18 27 46 / 45%)' },
    };
  }
  if (has(/\b(border|borders|outline|outlined|frame)\b/)) {
    const hue = hued(low);
    const c = hue ? shade(hue, el) : '#5A729A';
    return {
      els: cards,
      did: less ? `${it} no border.` : `${it} a border.`,
      tag: less ? 'no border' : 'border',
      css: less ? { 'border-color': 'transparent' } : { border: `2px solid ${c}` },
    };
  }
  if (has(/\b(hide|remove|delete|take (it|this) (out|away))\b/) && !has(/\b(words?|title|text)\b/)) {
    return {
      els: [el], did: 'It is hidden. Undo brings it back.', tag: 'hidden', css: { display: 'none' },
    };
  }
  if (p.kind === 'picture') {
    const f = [
      [/\b(black and white|gr[ae]y ?scale|monochrome|no colou?rs?)\b/, 'grayscale(1)', 'in black and white'],
      [/\b(warm|warmer)\b/, 'sepia(.35) saturate(1.25)', 'warmer'],
      [/\b(dark|darker)\b/, 'brightness(.75)', 'darker'],
      [/\b(bright|brighter|lighter)\b/, 'brightness(1.2)', 'brighter'],
      [/\b(soft|softer|blur|blurred)\b/, 'blur(3px)', 'softer'],
    ].find(([r]) => has(r));
    if (f) {
      return {
        els: cards, did: `It is ${f[2]}.`, tag: f[2], css: { filter: f[1] },
      };
    }
  }
  if (has(/\b(padding|air|airy|airier|room|breathe|breathing|spacious|space|taller|compact|tight|tighter|denser)\b/)) {
    const tight = less || has(/\b(compact|tight|tighter|denser)\b/);
    const was = Math.round(num(one, 'paddingTop'));
    let to = tight ? Math.round(was * 0.6) : Math.round(Math.max(was * 1.5, was + 14));
    if (exact) to = +exact[1];
    if (to === was) return { no: 'There is no room left to take away.' };
    const side = p.kind === 'section' ? 'padding-block' : 'padding';
    return {
      els: cards,
      did: `${it} ${to > was ? 'more' : 'less'} room inside.`,
      tag: to > was ? 'more air' : 'less air',
      lines: [['Padding', `${was}px`, `${to}px`]],
      css: {},
      tune: [{
        label: 'Padding', prop: side, unit: 'px', min: 0, max: Math.max(80, to * 2), step: 1, val: to,
      }],
    };
  }
  const hue = hued(low);
  if (hue && p.kind !== 'title' && p.kind !== 'text') {
    if (p.cover) return { no: 'A picture covers it, so a fill would not show. Its words can change colour: “make the title gold”.' };
    const c = shade(hue);
    return {
      ...filled(el, p, c), did: `${p.items ? 'The cards are' : 'It is'} ${hue}, and the words read on it.`, tag: hue,
    };
  }
  return null;
};

/* ----------------------------------------------------------------------------------- one card */

const card = (low, el) => {
  const has = (r) => r.test(low);
  const grid = el.parentElement;
  const cards = inOrder([...grid.children].filter((c) => !c.matches('dialog') && seen(c)));
  const at = cards.indexOf(el);
  const place = low.match(/\b(first|start|beginning|front|last|end|earlier|before|left|later|after|right|up|down|back)\b/);
  if (has(/\b(move|put|place|bring|send|swap|make it (the )?(first|last))\b/) && (place || has(/\bswap\b/))) {
    const w = place ? place[1] : 'later';
    let to = at + 1;
    if (/first|start|beginning|front/.test(w)) to = 0;
    else if (/last|end|back/.test(w)) to = cards.length - 1;
    else if (/earlier|before|left|up/.test(w)) to = at - 1;
    to = clamp(to, 0, cards.length - 1);
    if (to === at) return { no: `It is already ${at ? 'the last' : 'the first'} one.` };
    const list = cards.filter((c) => c !== el);
    list.splice(to, 0, el);
    return {
      els: [el],
      did: 'It has a new place. The others move up.',
      tag: 'new order',
      lines: [['Place', String(at + 1), String(to + 1)]],
      css: {},
      more: ordered(list),
    };
  }
  const wide = has(/\b(wide|wider|widest|broader|bigger|larger|big|large|full width|whole row|whole width|half)\b/);
  const slim = has(/\b(narrow|narrower|slim|slimmer|smaller|small)\b/);
  const cols = low.match(/\b(\d|one|two|three|four|five|six)[ -]col/);
  if (wide || slim || cols) {
    if (!isGrid(grid)) return { no: 'This row shares its width by itself: the card you point at takes the most.' };
    const n = columnsOf(grid);
    const was = spanOf(el);
    let to = was + (wide ? 1 : -1);
    if (has(/\b(full|whole)\b/)) to = n;
    if (has(/\bhalf\b/)) to = Math.max(1, Math.round(n / 2));
    if (cols) to = COUNT[cols[1]] || +cols[1];
    to = clamp(to, 1, n);
    if (to === was) return { no: `It already takes ${was === n ? 'the whole row' : 'one column, the least there is'}.` };
    return {
      els: [el],
      ...resized(el, to, el.offsetHeight),
      did: `It takes ${to === n ? 'the whole row' : `${to} column${to > 1 ? 's' : ''}`}. The others close the gaps.`,
      tag: to > was ? 'wider' : 'narrower',
      lines: [['Columns', String(was), String(to)]],
    };
  }
  const tall = has(/\b(tall|taller|higher)\b/);
  if (tall || has(/\b(short|shorter|lower|flatter)\b/)) {
    const was = el.offsetHeight;
    const to = Math.round((was * (tall ? 1.25 : 0.75)) / 10) * 10;
    return {
      els: [el],
      did: `It is ${tall ? 'taller' : 'shorter'}, as far as its row lets it.`,
      tag: tall ? 'taller' : 'shorter',
      lines: [['Height', `${was}px`, `${to}px`]],
      css: { 'aspect-ratio': 'auto' },
      tune: [{
        label: 'Height', prop: 'min-height', unit: 'px', min: 200, max: 1000, step: 10, val: to,
      }],
    };
  }
  return null;
};

/* the title of a card, or the titles of all: read as a text */
const words = (raw, el, p) => {
  const all = wordsOf(el, p).filter(seen);
  if (!all.length) return null;
  const a = read(raw, all[0], { kind: all.length > 1 ? 'titles' : 'title', asks: [] });
  if (!a || a.no) return a;
  if (a.do) {
    if (all.length > 1) return { no: 'New words go into one text at a time. Select the one to change.' };
    return { ...a, do: () => a.do(all[0]) };
  }
  return { ...a, did: a.did.replace(/^The titles is/, 'The titles are'), els: all };
};

const cards = (low, el, p) => {
  const has = (r) => r.test(low);
  const list = inOrder(itemsOf(el, p));
  /* one of them: “the second card”, “the Figma card” */
  const nth = low.match(/\b(first|second|third|fourth|fifth|sixth|last) (?:card|one|poster|column|picture)\b/);
  const named = low.match(/\bthe ([a-z]{3,}) (?:card|poster|column)\b/);
  let one = nth && (nth[1] === 'last' ? list[list.length - 1] : list[PLACE[nth[1]]]);
  if (!one && named) one = list.find((c) => c.textContent.toLowerCase().includes(named[1]));
  if (one) {
    const rest = low.replace((nth || named)[0], 'it');
    return card(rest, one) || box(rest, one, { ...p, items: null, kind: 'card' });
  }
  const ask = low.match(/\b(\d|one|two|three|four|five|six|single)[ -]?(?:cols?|columns?|across|per row|in a row|side by side)\b/);
  const step = has(/\b(more|another|extra|add an?)\b.*\bcolumns?\b/) - has(/\b(fewer|less|one less)\b.*\bcolumns?\b/);
  const stack = has(/\b(stack|stacked|under each other|below each other)\b/);
  const rows = low.match(/\b(two|three|four|\d) rows?\b/);
  const same = has(/\b(same (size|width)|equal|equally|uniform|even|regular)\b/);
  if (ask || step || stack || rows || same) {
    if (!isGrid(el)) return { no: 'These share one row by themselves: the one you point at takes the most. Their gap, corners and order can change.' };
    const was = columnsOf(el);
    let n = was;
    if (ask) n = COUNT[ask[1]] || +ask[1];
    else if (stack) n = 1;
    else if (step) n = was + step;
    else if (rows) n = Math.ceil(list.length / (COUNT[rows[1]] || +rows[1]));
    const top = most(el);
    if (n > top) return { no: `The page has room for ${top} columns at this width, not ${n}.` };
    n = Math.max(1, n);
    const flat = same || !!rows;
    if (n === was && !flat) return { no: `They are already in ${n} column${n > 1 ? 's' : ''}.` };
    const a = columns(el, p, n, flat);
    if (flat) {
      a.did = `Every card takes one of ${n} columns.`;
      a.tag = 'equal cards';
      if (n === was) a.lines = [['Cards', 'mixed', 'equal']];
    }
    return a;
  }
  if (has(/\b(reverse|reversed|backwards|other way round)\b/) || has(/\b(shuffle|mix|random)\b/)) {
    const to = [...list].reverse();
    if (!has(/\b(reverse|reversed|backwards|other way round)\b/)) {
      for (let i = to.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [to[i], to[j]] = [to[j], to[i]];
      }
    }
    return {
      did: 'The cards are in a new order.', tag: 'new order', css: {}, more: ordered(to),
    };
  }
  if (has(/\b(gaps?|gutters?|between|apart|closer|spread|spacing|space|air|airy|airier|tighter|looser)\b/) && !has(/\b(inside|padding)\b/)) {
    const was = Math.round(num(el, 'columnGap'));
    const px = low.match(/(\d{1,3})\s*(?:px|pixels)?\b/);
    const close = has(/\b(less|closer|tighter|smaller|narrower|reduce|no)\b/);
    let to = close ? Math.round(was * 0.4) : Math.max(32, was * 2);
    if (has(/\bno (gaps?|space|gutters?)\b/)) to = 0;
    if (px) to = +px[1];
    to = clamp(to, 0, 80);
    if (to === was) return { no: `The gap is already ${was}px.` };
    return gapTo(el, to);
  }
  return null;
};

const NO = {
  cards: 'There is no model behind this page. For a grid it understands columns, gaps, corners, order, equal sizes, fill, one card (“make the first card wider”) and the titles.',
  card: 'There is no model behind this page. For a card it understands wider, taller, its place, corners, room inside, fill, shadow, and its title.',
  section: 'There is no model behind this page. For a section it understands room, fill and its titles.',
  picture: 'There is no model behind this page. For this part it understands corners, shadow, border and light.',
};

/* a request in plain words, for any part */
export default function readPart(p, el, raw) {
  const low = raw.toLowerCase().replace(/[’]/g, "'");
  const about = /\b(titles?|headings?|headlines?|words?|texts?|names?|labels?|letters?|fonts?)\b/.test(low);
  let a = null;
  if (p.kind === 'title' || p.kind === 'text' || p.kind === 'button') {
    a = read(raw, el, p);
    if (!a || a.no) a = box(low, el, p) || a;
  } else {
    if (about) a = words(raw, el, p);
    if (!a && p.kind === 'cards') a = cards(low, el, p);
    if (!a && p.kind === 'card') a = card(low, el);
    if (!a) a = box(low, el, p);
    if (!a && p.kind !== 'picture') a = words(raw, el, p);
    if (!a) a = { no: NO[p.kind] || NO.picture };
  }
  if (!a || a.no) return a;
  return { ...a, say: `${raw} ${Date.now()}`, said: raw };
}
