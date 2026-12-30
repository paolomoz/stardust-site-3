/* Variants of a section or of the page, without a model. A look is a set of design decisions: the
   ground, the type, the layout, the columns, corners, air. A plain request changes some of them
   (readLook), so requests add up and a variant can start from another one. A look becomes CSS for
   whatever section carries its id in data-look (wear), in the canvas and on the page alike. */
import {
  inkOn, hued, ratio, shade,
} from './ask.js';

/* -------------------------------------------------------------------------------------- colour */

const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
};
const NAVY = '#121B2E';
const GOLD = '#E7A52D';
const COBALT = '#1E489D';
const GROUND = {
  night: NAVY,
  white: '#FFFFFF',
  tint: '#E8EBF1',
  beige: '#F0EBE2',
  gold: GOLD,
  cobalt: COBALT,
  sage: '#DCE5DA',
  clay: '#F5E1DC',
};
const spread = (c) => Math.max(...rgb(c)) - Math.min(...rgb(c));

/* everything that stands on a ground, from the ground */
const palette = (bg) => {
  const ink = inkOn(bg);
  const dark = ink !== NAVY;
  const loud = !dark && spread(bg) > 70;
  let soft = mix(ink, bg, dark ? 0.26 : 0.4);
  for (let k = dark ? 0.2 : 0.35; k > 0 && ratio(soft, bg) < 4.7; k -= 0.05) soft = mix(ink, bg, k);
  /* the button: gold on the dark, cobalt on the pale, navy on what is loud */
  const onDark = [[GOLD, NAVY], ['#FFFFFF', NAVY]];
  const onPale = [[COBALT, '#FFFFFF'], [NAVY, '#FFFFFF']];
  const [act, on] = (dark ? onDark : onPale.slice(+loud)).find(([a]) => ratio(a, bg) > 2.6);
  return {
    bg,
    ink,
    dark,
    loud,
    soft,
    act,
    on,
    line: mix(bg, ink, dark ? 0.2 : 0.14),
    well: mix(bg, ink, 0.07),
    box: dark ? mix(bg, '#FFFFFF', 0.055) : mix(bg, '#FFFFFF', loud ? 0.28 : 0.6),
    spot: bg === GOLD ? NAVY : GOLD,
  };
};
/* on a page the ground needs a rhythm: a loud one takes turns with white, a quiet one with its
   neighbour */
const second = (bg) => {
  const p = palette(bg);
  if (p.loud) return '#FFFFFF';
  if (p.dark) return spread(bg) > 90 ? NAVY : mix(bg, '#FFFFFF', 0.045);
  return bg === '#FFFFFF' ? '#F4F6FA' : mix(bg, '#FFFFFF', 0.55);
};

/* ------------------------------------------------------------------------------------ the CSS */

const FACE = {
  sans: 'var(--font-sans)',
  serif: 'Newsreader, Georgia, "Times New Roman", serif',
  mono: 'var(--font-mono)',
};
/* the demos on the page have a design of their own: a look goes around them */
const OUT = ':not(:is(.ov, .demo-stage, .bc-art, .term, .diagram) *)';
const HEADS = `:is(h1, h2, h3, blockquote, .route-line p, .seed-note, .statement-words, .skill-words strong, .seed-label, .default-content-wrapper p)${OUT}`;
const SIDES = 'max(32px, (100% - var(--max-width)) / 2 + var(--spacing-gutter))';

const ground = (S, g) => `
${S} { background: ${g.bg}; color: ${g.ink}; }
${S} .hero { background: ${g.bg}; color: ${g.ink}; }
${S} .hero-sky { mix-blend-mode: ${g.dark ? 'lighten' : 'multiply'}; border-color: ${g.line}; ${g.loud ? 'display: none;' : ''} }
${S} .hero-word { color: ${g.ink}; opacity: ${g.dark ? 0.07 : 0.06}; ${g.loud ? 'display: none;' : ''} }
${g.loud ? `${S} .hero { min-height: 0; padding-bottom: 140px; }` : ''}
${S} :is(h2, h3, .two, .seed-note, .default-content-wrapper p) em${OUT} { color: ${g.soft}; }
${S} .hero [data-lp="lede"], ${S} figcaption, ${S} .compare-lines { color: ${g.soft}; }
${S} .demo-name { color: ${g.ink}; }
.simple ${S} > .default-content-wrapper p, ${S} .demo-line { color: ${g.soft}; }
${S} .demo-undo { color: ${g.ink}; border-color: ${g.soft}; }
${S} .compare-lines a { color: ${ratio(g.act, g.bg) > 4.5 ? g.act : g.ink}; }
${S} .drawn { color: ${g.bg}; -webkit-text-stroke-color: ${g.soft}; }
${S} .works i { background: ${g.spot}; }
${S} .seg { background: ${g.well}; }
${S} .seg button { color: ${g.soft}; }
${S} .seg :is([aria-selected="true"], [aria-pressed="true"]):is(button, :hover) { background: ${g.act}; color: ${g.on}; }
${S} :is(.square, .bc-x)${OUT} { background: ${g.well}; color: ${g.ink}; }
${S} .button.primary { background: ${g.act}; color: ${g.on}; }
${S} .button.secondary { background: transparent; border-color: ${g.soft}; color: ${g.ink}; }
${S} .bc { background: ${g.box}; border-color: ${g.line}; }
${S} .bc > .sig { ${g.dark ? 'filter: invert(1) hue-rotate(180deg); mix-blend-mode: screen; opacity: 0.5;' : 'mix-blend-mode: multiply;'} }
${S} .bc-art { color: ${NAVY}; }
${S} .a-one { --thumb: ${g.ink}; --spot: ${g.spot}; color: ${g.ink}; }
${S} .flow { --act: ${ratio(g.act, g.bg) > 4.5 ? g.act : g.ink}; --rail: ${g.line}; --spot: ${g.spot}; }
${S} .one-btn { color: ${g.soft}; }
${S} .a-board svg { stroke: ${g.soft}; }
${S} :is(.ov, .term) { color: #F5F5F5; }
${g.dark ? '' : `${S} .diagram { padding: 28px; border-radius: 10px; background: ${NAVY}; color: #F5F5F5; }`}
${S}.footer-wrapper { border-color: ${g.line}; color: ${g.soft}; }
${S} .footer :is(strong, .brand a) { color: ${g.ink}; }`;

/* a section that opens with a sky and has none any more starts like the others */
const noSky = (S) => `
${S} > .sky { display: none; }
${S}:is(.dawn, .dusk) { padding-top: var(--spacing-section); }
${S}.dawn > .default-content-wrapper { padding-top: 0; }`;

const type = (S, l) => {
  const out = [];
  const w = l.weight || (l.face === 'serif' && 400) || (l.face === 'mono' && 450);
  if (l.face) out.push(`font-family: ${FACE[l.face]};`);
  if (w) out.push(`font-weight: ${w};`);
  if (l.face === 'mono') out.push('letter-spacing: -0.05em;');
  else if (l.face === 'serif') out.push('letter-spacing: -0.02em;');
  else if (w >= 700) out.push('letter-spacing: -0.032em;');
  const k = (l.scale || 1) * (l.face === 'mono' ? 0.8 : 1);
  return `
${out.length ? `${S} ${HEADS} { ${out.join(' ')} }` : ''}
${k !== 1 ? `${S} :is(h1, .default-content-wrapper :is(h1, h2, h3), .statement-words) { --fs: ${+k.toFixed(3)}; }` : ''}
${w < 300 ? `${S} :is(h3, blockquote, .route-line p, .seed-note, .skill-words strong, .seed-label, .default-content-wrapper p)${OUT}, ${S}.install-container h2 { font-weight: 330; }` : ''}
${w >= 700 ? `${S} :is(h1, .default-content-wrapper h2, .statement-words) { line-height: 1.02; }` : ''}
${l.caps ? `${S} :is(h1, .default-content-wrapper :is(h2, h3), .statement-words, .skill-words strong) { text-transform: uppercase; }` : ''}`;
};

const align = (S, to) => {
  const auto = { left: '0 auto 0 0', center: '0 auto', right: '0 0 0 auto' }[to];
  const flex = { left: 'start', center: 'center', right: 'end' }[to];
  const [mr, ml] = [to === 'left' ? '0' : 'auto', to === 'right' ? '0' : 'auto'];
  return `
${S} .hero-in { text-align: ${to}; }
${S} .hero-in :is(h1, [data-lp="lede"]) { margin-left: ${mr}; margin-right: ${ml}; }
${S} .actions { justify-content: ${flex}; }
${S}:not(.split, .install-container) > .default-content-wrapper { display: flex; flex-direction: column; align-items: ${flex}; gap: 18px; text-align: ${to}; }
${S} > .default-content-wrapper :is(h2, h3, p) { justify-self: ${flex}; padding-bottom: 0; }
${S} .statement-words { width: min(${to === 'center' ? 13 : 8.7}em, 100%); margin: ${auto}; text-align: ${to}; }
${S} .routes > .seg { display: flex; width: fit-content; margin-left: ${mr}; margin-right: ${ml}; }
${S} .route-line { justify-self: ${flex}; text-align: ${to}; }
${S} .compare-head { justify-content: ${flex}; }
${S} .seed-notes { justify-items: ${flex}; text-align: ${to}; }
${to === 'center' ? `
${S} .bc > h3 { max-width: none; padding-inline: 44px; text-align: center; }
${S} .skill-words { text-align: center; }
${S}.split { display: flex; flex-direction: column; align-items: stretch; text-align: center; }
${S}.split > .default-content-wrapper { justify-items: center; }
${S}.split > .quote-wrapper { order: 2; align-self: center; }
${S}.split .quote figure { margin-inline: auto; }
${S}.split > .skills-wrapper { min-height: 0; }
${S}.split .skills.steps { height: 560px; }
${S}.install-container { grid-template-columns: minmax(0, 720px); justify-content: center; text-align: center; }
${S}.install-container > .default-content-wrapper h2 { margin-inline: auto; }
${S} .install .install-terms { grid-column: 1; grid-row: auto; margin-top: 32px; text-align: left; }` : ''}`;
};

/* the heading beside what it is about */
const split = (S, l) => `
@media (width >= 861px) {
${S}:is(.bento-container, .skills-container, .seeds-container):not(.split) { display: grid; grid-template-columns: ${l.flip ? 'minmax(0, 2.1fr) minmax(0, 1fr)' : 'minmax(0, 1fr) minmax(0, 2.1fr)'}; gap: 0 56px; padding-inline: ${SIDES}; }
${S}:is(.bento-container, .skills-container, .seeds-container):not(.split) > .sky { grid-column: 1 / -1; width: auto; margin-inline: calc(50% - 50vw); }
${S}:is(.bento-container, .skills-container, .seeds-container):not(.split) > div:not(.sky) { width: auto; min-width: 0; margin: 0; padding-inline: 0; }
${S}:is(.bento-container, .skills-container, .seeds-container):not(.split) > .default-content-wrapper { display: flex; flex-direction: column; align-items: start; justify-content: start; gap: 20px; ${l.flip ? 'order: 2;' : ''} }
${S}:is(.dawn, .chapter):not(.split) > .default-content-wrapper h2 { --fs: ${+(0.62 * (l.scale || 1) * (l.face === 'mono' ? 0.8 : 1)).toFixed(3)}; }
${S}:is(.dawn, .chapter):not(.split) > .default-content-wrapper p { justify-self: start; font-size: 21px; }
${S} > :is(.flow-wrapper, .skills-wrapper) { grid-column: ${l.flip ? 1 : 2}; }
${S}:has(.flow) > .default-content-wrapper { grid-column: ${l.flip ? 2 : 1}; grid-row: 1 / span 2; }
${S} .flow-line { --w: 104px; margin-bottom: 48px; }
${S} :is(.bento, .skills:not(.steps) .skill-row) { margin-top: 0; }
${S} .statement-words { --fs: ${+(0.82 * (l.scale || 1)).toFixed(3)}; display: grid; grid-template-columns: 1fr 1fr; gap: 72px; width: 100%; text-align: left; }
${S} .statement-words .works { margin-top: 0; }
}`;

const columns = (S, n, cards) => {
  /* a card that took two columns goes on doing so; the last one closes its row */
  const wide = n > 1 ? 2 : 1;
  const left = (wide + 4) % n;
  return `
@media (width >= ${n > 2 ? 861 : 1}px) {
${S} .bento { grid-template-columns: repeat(${n}, minmax(0, 1fr)); }
${S} .bento .wide { grid-column: span ${wide}; }
${n === 2 ? `${S} .bento.simple .wide { grid-column: span 1; }` : ''}
${S} .bento .row { grid-column: ${left ? `span ${n - left}` : '1 / -1'}; min-height: ${n > 1 && left ? 560 : 470}px; }
${cards ? '' : `${S} .skills:not(.steps) .skill-row { grid-template-columns: repeat(${n}, minmax(0, 1fr)); }`}
${!cards && n === 2 ? `${S} .skills:not(.steps) .skill:last-child { grid-column: 1 / -1; aspect-ratio: 2.1; }` : ''}
${!cards && n < 3 ? `${S} .skills:not(.steps) .skill { aspect-ratio: ${n === 1 ? 2.6 : 1.15}; }` : ''}
}`;
};

/* one card to a row, its words beside its picture, the sides taking turns */
const rows = (S) => `
@media (width >= 641px) {
${S} .bento { grid-template-columns: minmax(0, 1fr); }
${S} .bento .bc { grid-column: 1 / -1; flex-direction: row; align-items: center; gap: 48px; min-height: 420px; padding: 40px 48px; }
${S} .bento .bc:nth-of-type(even) { flex-direction: row-reverse; }
${S} .bento .bc > h3 { flex: 1; max-width: 9em; padding: 0; font-size: clamp(28px, 3vw, 44px); line-height: 1.08; text-align: left; }
${S} .bento .bc > .bc-art { flex: 1.35; min-width: 0; margin: 0; padding: 0; }
${S} .skills:not(.steps) .skill-row { grid-template-columns: minmax(0, 1fr); }
${S} .skills:not(.steps) .skill { height: 300px; aspect-ratio: auto; }
${S}.split .skills.steps { height: 760px; }
${S} .skills.steps .skill-row { flex-direction: column; }
${S} .skills.steps .skill img { left: 0; width: 100%; translate: none; }
${S} .skills.steps .skill-words { width: min(420px, 100cqw - 80px); }
}`;

const flip = (S, l) => `
${S} .hero-sky { transform: scaleY(-1); border: 0; }
${S} .hero-word { align-items: start; padding-top: 104px; }
${S} .hero-in { padding-top: clamp(300px, 56svh, 560px); padding-bottom: 72px; }
${S} .statement-words { display: flex; flex-direction: column-reverse; }
${S} .statement-words .works { margin: 0 0 0.34em; }
${l.split ? '' : `
${S}:is(.bento-container, .seeds-container, .skills-container, .routes-container, .compare-container):not(.split) { display: flex; flex-direction: column; }
${S}:not(.split, .install-container) > .sky { order: -2; flex: none; }
${S}:not(.split, .install-container) > div:not(.default-content-wrapper, .sky) { order: -1; }
${S}:not(.split, .install-container) > .default-content-wrapper { margin-top: 56px; margin-bottom: 0; }
${S}.compare-container { padding-block: 0 var(--spacing-section); }
${S} :is(.bento, .skills:not(.steps) .skill-row) { margin-top: 0; }`}
@media (width >= 1101px) {
${S}.split { grid-template-columns: minmax(0, 1.24fr) minmax(0, 1fr); }
${S}.split > .skills-wrapper { grid-area: 1 / 1 / span 2; }
}
@media (width >= 981px) {
${S}.install-container { grid-template-columns: 1.15fr 1fr; }
${S}.install-container > .default-content-wrapper, ${S} .install .install-ways { grid-column: 2; }
${S} .install .install-terms { grid-column: 1; }
}`;

const corners = (S, c) => `
${S} :is(.bc, .bc-hit, .skill, .skill-hit, .seed, .seed-hit, .ov) { border-radius: ${c}px; }
${S} .term { border-radius: 0 ${c}px ${c}px; }
${S} .term-name { border-radius: ${Math.min(c, 14)}px ${Math.min(c, 14)}px 0 0; }
${S} :is(.button, .square, .bc-x, .skill > i, .seg, .seg button)${OUT} { border-radius: ${Math.min(c, 24)}px; }`;

const air = (S, k) => `
${S}:not(.hero-container, .compare-container, .footer-wrapper) { padding-block: calc(var(--spacing-section) * ${k}); }
${S}.compare-container { padding-top: calc(var(--spacing-section) * ${k}); }
${S} .hero-in [data-lp="lede"] { margin-block: ${Math.round(48 * k)}px ${Math.round(32 * k)}px; }
${S} :is(.bento, .skill-row) { gap: ${Math.round(16 * k * k)}px; }
${S} .footer .columns { padding-block: ${Math.round(56 * k)}px; }`;

const lines = (S, l, g) => (l.lines === 'none' ? `
${S} .bc { border-color: transparent; background: transparent; }
${S} .bc > .sig { display: none; }` : `
${S} .bc { border: 1.5px solid ${g ? g.ink : 'currentcolor'}; background: ${g ? g.bg : 'transparent'}; }
${S} .bc > .sig { display: none; }
${S} :is(.skill, .seed, .seg) { box-shadow: 0 0 0 1.5px ${g ? g.ink : 'currentcolor'}; }`);

const css = (id, l) => {
  const S = `[data-look="${id}"][data-look][data-look][data-look]`;
  const g = l.ground && palette(l.ground);
  const g2 = l.ground && palette(second(l.ground));
  const quiet = l.calm || (g && l.ground);
  return [
    g && ground(S, g),
    g && ground(`${S}[data-turn="2"]`, g2),
    quiet && noSky(S),
    l.calm && `${S} :is(.hero-sky, .hero-word, .bc > .sig) { display: none; }
${S} .hero { min-height: 0; padding-bottom: 140px; }
${g ? '' : `${S}.dusk { background: ${NAVY}; }`}`,
    type(S, l),
    l.air && air(S, l.air),
    l.align && align(S, l.align),
    (l.cols || (l.split && !l.rows)) && columns(S, l.cols || 2, !l.cols),
    l.rows && rows(S),
    l.split && split(S, l),
    l.flip && flip(S, l),
    l.lines && lines(S, l, g),
    l.lines && g && lines(`${S}[data-turn="2"]`, l, g2),
    l.corners !== undefined && corners(S, l.corners),
  ].filter(Boolean).join('\n');
};

/* ------------------------------------------------------------------------------------- wearing */

const known = new Map();
const byId = new Map();
const keyOf = (look) => look && JSON.stringify(Object.entries(look)
  .filter(([k, v]) => v !== undefined && k !== 'groundName').sort());
/* the id of a look: its CSS is written the first time */
const idOf = (look) => {
  const key = keyOf(look);
  if (!known.has(key)) {
    const id = `look-${known.size + 1}`;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css(id, look));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    known.set(key, id);
    byId.set(id, look);
  }
  return known.get(key);
};
/* the serif is the one of the demo shop: with its page part, or loaded here */
const serif = (look) => {
  if (look.face !== 'serif' || document.fonts.check('20px Newsreader')) return;
  if ([...document.fonts].some((f) => f.family.includes('Newsreader'))) return;
  const url = `url("${window.hlx.codeBasePath}/fonts/newsreader.woff2")`;
  const f = new FontFace('Newsreader', url, { weight: '200 800' });
  document.fonts.add(f);
  f.load().catch(() => {});
};
const OURS = ['look', 'turn', 'night', 'gold'];
/* the light over the hero is painted for the night; a pale ground gives it the colours of a day */
const light = (n) => {
  const tone = n.dataset.night === '0' ? 'first' : '';
  n.querySelectorAll('.hero-sky canvas').forEach((c) => c.retone?.(tone));
};
/* put a look on sections (of the page: more than one); null takes it off. Gives the way back */
export const wear = (sections, look) => {
  const id = look && idOf(look);
  if (look) serif(look);
  const was = sections.map((n) => OURS.map((k) => n.dataset[k]));
  const put = (n, vals) => OURS.forEach((k, i) => {
    if (vals[i] === undefined) delete n.dataset[k];
    else n.dataset[k] = vals[i];
  });
  sections.forEach((n, i) => {
    const turn = i % 2 ? '2' : undefined;
    const bg = look?.ground && (turn ? second(look.ground) : look.ground);
    const night = bg && String(+palette(bg).dark);
    /* what is drawn in gold over the page needs another colour here */
    const gold = bg && ratio(bg, GOLD) < 1.5 && spread(bg) > 70 ? '' : undefined;
    put(n, look ? [id, turn, night || undefined, gold] : []);
    light(n);
  });
  return () => sections.forEach((n, i) => {
    put(n, was[i]);
    light(n);
  });
};

export const alike = (a, b) => (keyOf(a) || '') === (keyOf(b) || '');
/* the look sections have now: null when they have none, undefined when they do not agree */
export const worn = (sections) => {
  const ids = new Set(sections.map((n) => n.dataset.look || ''));
  if (ids.size > 1) return undefined;
  return byId.get([...ids][0]) || null;
};

/* ------------------------------------------------------------------------------------- reading */

/* what a section can do; the page does all of it, each section what it can */
const CAN = {
  cols: ['bento', 'skills'],
  rows: ['bento', 'skills', 'steps'],
  split: ['bento', 'skills', 'seeds', 'statement'],
  align: ['hero', 'routes', 'bento', 'statement', 'skills', 'seeds', 'compare', 'steps', 'install'],
  flip: ['hero', 'routes', 'bento', 'statement', 'skills', 'seeds', 'compare', 'steps', 'install'],
  lines: ['bento', 'skills', 'seeds'],
  calm: ['hero', 'bento', 'install'],
};
const LACKS = {
  cols: 'It has no columns to change', rows: 'It has no cards to put in rows', split: 'Its heading stays where it is', align: 'Its words stay where they are', flip: 'It has one part, so nothing to turn round', lines: 'It has no cards to outline', calm: 'It has no light to put out',
};
const can = (axis, kind) => kind === 'page' || !CAN[axis] || CAN[axis].includes(kind);

/* whole directions: what a designer would put side by side */
const MOODS = {
  Editorial: {
    ground: GROUND.beige, face: 'serif', weight: 400, corners: 0, split: true, air: 1.1,
  },
  Poster: {
    ground: GROUND.gold, weight: 850, scale: 1.12, corners: 0, align: 'left', lines: 'ink',
  },
  Midnight: {
    ground: GROUND.night, weight: 200, scale: 1.08, corners: 22, rows: true,
  },
  Blueprint: {
    ground: GROUND.cobalt, face: 'mono', weight: 450, corners: 0, cols: 2, lines: 'ink',
  },
  Calm: {
    ground: GROUND.white, weight: 300, scale: 0.84, align: 'center', air: 1.35, calm: true, corners: 6,
  },
  Soft: {
    ground: GROUND.clay, weight: 650, scale: 0.94, corners: 28, align: 'center', cols: 2,
  },
  Broadsheet: {
    ground: GROUND.white, face: 'serif', weight: 700, scale: 1.12, corners: 0, flip: true, lines: 'ink',
  },
};
const SAID = [
  [/\b(editorial|magazine|elegant|elegance|luxury|luxurious|literary|refined|classic|bookish)\b/, 'Editorial'],
  [/\b(poster|bolder|bold|loud|louder|brutal|brutalist|punchy|striking|strong|stronger|impact|dramatic)\b/, 'Poster'],
  [/\b(midnight|cinematic|futuristic)\b/, 'Midnight'],
  [/\b(blueprint|technical|engineered|engineering|developer|terminal|code|geeky|nerdy)\b/, 'Blueprint'],
  [/\b(calm|calmer|minimal|minimalist|minimalistic|quiet|quieter|clean|cleaner|simple|simpler|zen|sober)\b/, 'Calm'],
  [/\b(soft|softer|friendly|friendlier|playful|fun|cute|warm-hearted|approachable)\b/, 'Soft'],
  [/\b(broadsheet|newspaper|journal|news)\b/, 'Broadsheet'],
];
const NUM = {
  one: 1,
  single: 1,
  two: 2,
  couple: 2,
  three: 3,
  few: 3,
  some: 3,
  four: 4,
  several: 4,
  five: 5,
  six: 6,
};
const WHAT = '(?:variants?|variations?|directions?|options?|versions?|ideas?|alternatives?|looks?|designs?|takes?|proposals?)';
const IDLE = new Set('a an the and or but with without in on of for to it its this that make made show give me us please want would like some more less very really bit little one same but as at by from into all section page variant variants version versions direction directions option options look looks feel style styled design redesign new another different other try let see can could you i we my our be is are should have has put use using turn set go give title titles heading headings headline type font fonts text words card cards grid layout background ground colour color colours colors side beside next keep kept idea ideas alternative take start based number no not too much whole everything them they their'.split(' '));

/* the words for each decision, as a sentence says them */
const TELL = {
  ground: (v, l) => l.groundName || Object.keys(GROUND).find((k) => GROUND[k] === v) || 'coloured',
  face: (v) => ({ serif: 'serif type', mono: 'monospaced type', sans: 'the sans' })[v],
  weight: (v) => (v >= 600 ? 'heavy type' : (v <= 280 && 'thin type') || ''),
  scale: (v) => (v > 1 ? 'larger titles' : 'smaller titles'),
  caps: () => 'capitals',
  align: (v) => (v === 'center' ? 'centred' : `aligned ${v}`),
  split: (v) => (v ? 'the heading beside the content' : 'the heading above'),
  cols: (v) => `${v} column${v > 1 ? 's' : ''}`,
  rows: (v) => (v ? 'one card to a row' : 'cards in a grid'),
  flip: (v) => (v ? 'turned round' : 'the usual order'),
  corners: (v) => (v ? 'round corners' : 'square corners'),
  air: (v) => (v > 1 ? 'more air' : 'less air'),
  lines: (v) => (v === 'none' ? 'no boxes' : 'outlined cards'),
  calm: (v) => (v ? 'no moving light' : 'the light back on'),
};
const AXES = Object.keys(TELL);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const tell = (look, from, kind) => {
  const said = AXES.filter((k) => look[k] !== undefined && look[k] !== from[k] && can(k, kind))
    .map((k) => (k === 'ground' ? `a ${TELL[k](look[k], look)} ground` : TELL[k](look[k])))
    .filter(Boolean);
  if (!said.length) return '';
  const list = said.length > 1 ? `${said.slice(0, -1).join(', ')} and ${said[said.length - 1]}` : said[0];
  return `${cap(list)}.`;
};
const naming = (look, from) => {
  const said = AXES.filter((k) => look[k] !== undefined && look[k] !== from[k])
    .map((k) => TELL[k](look[k], look).replace(/^the /, '').replace(/ (type|cards)$/, ''))
    .filter(Boolean);
  return cap(said.slice(0, 2).join(', '));
};
const tidy = (look, kind) => Object.fromEntries(
  Object.entries(look)
    .filter(([k, v]) => v !== undefined && (k === 'groundName' || can(k, kind))),
);
/* one name for what a section has now, so that a direction with the same ground comes later */
const NOW = {
  hero: 'night', routes: 'night', install: 'night', footer: 'night', seeds: 'tint',
};

const directions = (n, wish, kind, used) => {
  const key = (l) => JSON.stringify(Object.entries(tidy(l, kind)).sort());
  const seen = new Set(used.map((u) => key(u.look)));
  const at = GROUND[NOW[kind] || (kind === 'page' ? 'sage' : 'white')];
  const all = Object.entries(MOODS)
    .map(([name, m]) => ({ name, look: tidy({ ...m, ...wish }, kind) }))
    .filter((d) => !seen.has(key(d.look)))
    /* the ones that look like it does now go last */
    .sort((a, b) => (MOODS[a.name].ground === at) - (MOODS[b.name].ground === at));
  return all.slice(0, n);
};

/* a request in plain words. from: the look it starts from; used: the variants that are there */
export function readLook(said, { from = {}, kind, used = [] }) {
  let low = ` ${said.toLowerCase().replace(/[’]/g, "'")} `;
  const has = (r) => {
    if (!r.test(low)) return false;
    low = low.replace(r, ' ');
    return true;
  };
  if (/["“”]/.test(said)) return { no: 'The canvas changes the design. For new words, go back to the page and double-click a text.' };

  const many = low.match(new RegExp(`\\b(one|two|three|four|five|six|\\d|couple|few|some|several)\\b(?![\\s-]*(?:col|row))(?:\\s+(?!col|row)[\\w-]+){0,3}?\\s+${WHAT}\\b`));
  let n = many ? NUM[many[1]] || +many[1] : 0;
  if (many) low = low.replace(new RegExp(`\\b${many[1]}\\b`), ' ');
  else if (/\b(variants|variations|directions|options|alternatives|ideas|versions)\b/.test(low)) n = 3;
  else if (has(/\b(surprise me|something (else|different|new)|anything|go wild|another (one|variant|version|direction|idea|option)|a (new|different) (one|variant|version|direction))\b/) || /^\s*(a |one )?(variant|version|direction)\s*$/.test(low)) n = 1;
  n = Math.min(n, 6);

  const l = {};
  let mood = '';
  const no = has(/\b(no|without|remove|drop) (the )?(shader|animation|motion|moving light|light|tiles|pattern|background)s?\b/);
  if (no) l.calm = true;
  if (has(/\b(no|without|remove) (the )?(borders?|boxes|lines|outlines?)\b/)) l.lines = 'none';
  /* the weight of the type before the moods: “a bold title” is not a poster */
  if (has(/\b(bold|bolder|heavy|heavier|strong|black)(?= (sans |serif |mono |large |big )?(titles?|headings?|headlines?|type|text|words|letters|font))/)) l.weight = 800;
  if (has(/\b(thin|thinner|light|lighter|slim)(?= (sans |serif |mono |large |big )?(titles?|headings?|headlines?|type|text|words|letters|font))/) || has(/\b(thin|thinner)\b/)) l.weight = 220;
  if (has(/\bheav(y|ier)\b/)) l.weight = 800;
  SAID.forEach(([r, name]) => {
    if (!has(r) || mood) return;
    mood = name;
    Object.entries(MOODS[name]).forEach(([k, v]) => { if (l[k] === undefined) l[k] = v; });
  });
  /* the ground */
  const pale = has(/\b(pale|light|lighter|soft) (?=(blue|green|pink|purple|yellow|orange|red|brown|teal|grey|gray|gold)\b)/);
  const deep = has(/\b(dark|deep|darker) (?=(blue|green|pink|purple|yellow|orange|red|brown|teal|grey|gray)\b)/);
  const hue = hued(low.replace(/\b(dark|black weight)\b/g, ' '));
  if (hue) {
    let c = { blue: COBALT, gold: GOLD, beige: GROUND.beige }[hue] || shade(hue);
    if (pale) c = mix(c, '#FFFFFF', 0.82);
    if (deep && inkOn(c) === NAVY) c = mix(c, '#000000', 0.6);
    else if (deep) c = mix(c, NAVY, 0.45);
    l.ground = c.toUpperCase();
    l.groundName = `${pale ? 'pale ' : ''}${deep ? 'dark ' : ''}${hue}`;
    low = low.replace(/\b(gold|golden|yellow|orange|red|pink|purple|violet|blue|cobalt|electric|navy|teal|turquoise|green|brown|beige|cream|white|black|grey|gray|silver)\b/g, ' ');
  } else if (has(/\b(dark|darker|night|evening|nocturnal|dark mode)\b/)) {
    l.ground = GROUND.night;
  } else if (has(/\b(day|daylight|bright|brighter|light|lighter|light mode)\b/)) {
    l.ground = GROUND.white;
  } else if (has(/\b(warm|warmer|cosy|cozy|earthy|natural)\b/)) {
    l.ground = GROUND.beige;
  } else if (has(/\b(cool|cooler|cold|icy)\b/)) l.ground = GROUND.tint;
  if (l.ground && !hue) delete l.groundName;
  /* the type */
  if (has(/\b(sans[- ]?serif|sans|grotesque|grotesk)\b/)) l.face = 'sans';
  else if (has(/\b(serifs?|newsreader|georgia)\b/)) l.face = 'serif';
  else if (has(/\b(mono|monospace|monospaced|typewriter)\b/)) l.face = 'mono';
  const now = { ...from, ...l };
  if (has(/\b(bigger|larger|huge|large|big|giant|oversized|enormous)\b/)) l.scale = Math.min(1.4, +((now.scale || 1) * 1.2).toFixed(2));
  else if (has(/\b(smaller|small|tiny|discreet)\b/)) l.scale = Math.max(0.6, +((now.scale || 1) * 0.8).toFixed(2));
  if (has(/\b(all caps|caps|capitals|uppercase|upper case)\b/)) l.caps = true;
  /* the layout */
  const cols = low.match(/\b(\d|one|two|three|four|single)[ -]?(?:cols?|columns?)\b/);
  if (cols) {
    l.cols = Math.max(1, Math.min(4, NUM[cols[1]] || +cols[1]));
    l.rows = undefined;
    low = low.replace(cols[0], ' ');
  }
  if (has(/\b(list|stacked|stack|zig ?zag|alternating|(in|as) rows?|rows|one (card )?(per|to a|in a) row|full[- ]width cards?)\b/)) {
    l.rows = true;
    l.cols = undefined;
  }
  if (has(/\b(split|beside|side by side|next to|on the side|two halves|(title|heading|headline|words|text)s? (on|to) the (left|right)|sidebar)\b/)) {
    l.split = true;
    if (/right/.test(said.toLowerCase())) l.flip = true;
  }
  if (has(/\b(stacked heading|heading (above|on top)|title (above|on top))\b/)) l.split = false;
  if (has(/\b(centred|centered|centre|center|in the middle)\b/)) {
    l.align = 'center';
    if (l.split === undefined && from.split) l.split = false;
  } else if (has(/\b(left[- ]aligned|align(ed)? (to the )?left|on the left|to the left|left)\b/)) l.align = 'left';
  else if (has(/\b(right[- ]aligned|align(ed)? (to the )?right|on the right|to the right|right)\b/)) l.align = 'right';
  if (has(/\b(flip|flipped|upside down|mirrored?|reversed?|turned? round|other way round|(content|cards|pictures?|demo) (first|on top)|swap(ped)?)\b/)) l.flip = !from.flip;
  /* corners, air, lines */
  if (has(/\b(pill|very round)\b/)) l.corners = 40;
  else if (has(/\b(round|rounded|rounder|curved)( corners?)?\b/)) l.corners = 26;
  else if (has(/\b(square|squared|sharp|sharper|hard)( corners?| edges?)?\b/)) l.corners = 0;
  if (has(/\b(more (air|space|room|white ?space)|airy|airier|spacious|breathe|breathing|roomy|roomier|generous|open)\b/)) l.air = Math.min(2, +((now.air || 1) * 1.4).toFixed(2));
  else if (has(/\b(less (air|space|room|white ?space)|compact|dense|denser|tight|tighter|condensed)\b/)) l.air = Math.max(0.35, +((now.air || 1) * 0.6).toFixed(2));
  if (has(/\b(outlined?|outlines|bordered|borders?|lines|line art|wireframe)\b/)) l.lines = 'ink';
  if (has(/\bcorners?\b/) && l.corners === undefined) l.corners = 26;

  const left = [...new Set((low.match(/[a-z]{3,}/g) || []).filter((w) => !IDLE.has(w) && !new RegExp(`^${WHAT}$`).test(w)))].slice(0, 2);
  const note = left.length ? `“${left.join(' ')}” needs a model, so I left that out.` : '';
  const asked = Object.keys(l).filter((k) => k !== 'groundName' && l[k] !== undefined);

  /* what the request adds to the direction it names */
  const own = Object.fromEntries(Object.entries(l)
    .filter(([k, v]) => !mood || MOODS[mood][k] !== v));
  const misses = Object.keys(own).filter((k) => asked.includes(k) && !can(k, kind));

  if (n) {
    const list = directions(n, own, kind, used);
    if (!list.length) return { no: 'Those are all the directions I have. Pick one and ask for a change to it.' };
    return {
      note,
      looks: list.map((d) => ({ ...d, did: tell(d.look, {}, kind) })),
    };
  }
  if (!asked.length || (misses.length === asked.length)) {
    if (misses.length) return { no: `${LACKS[misses[0]]}. Try its ground, its type or its air.` };
    return { no: 'There is no model behind this page. For a variant it understands a ground (“dark”, “beige”), type (“serif”, “bold”), a layout (“two columns”, “centred”, “beside”), corners, air, and whole directions (“editorial”, “like a poster”).' };
  }
  const plain = GROUND[NOW[kind] || 'white'];
  if (!mood && asked.length === 1 && l.ground && kind !== 'page' && l.ground === (from.ground || plain)) {
    return { no: `Its ground is already ${TELL.ground(l.ground, l)}. Add something to it, as in “${l.groundName || TELL.ground(l.ground, l)}, with a serif title”.` };
  }
  /* a whole direction replaces what was there; single decisions add to it */
  const start = mood ? {} : from;
  const look = tidy({ ...start, ...l }, kind);
  if (l.ground && !l.groundName) delete look.groundName;
  const key = keyOf(look);
  const twin = used.find((u) => keyOf(tidy(u.look, kind)) === key);
  if (twin) return { twin, no: `That is ${twin.name}, already here.` };
  const pure = mood && Object.keys(l).every((k) => l[k] === MOODS[mood][k] || !can(k, kind) || k === 'groundName');
  const named = naming(own, start);
  let name = named || mood;
  if (mood) name = pure ? mood : `${mood}, ${named.toLowerCase().split(', ')[0] || 'again'}`;
  return {
    note: [misses.length ? `${LACKS[misses[0]]}, so that stayed.` : '', note].filter(Boolean).join(' '),
    looks: [{ name, look, did: tell(look, start, kind) }],
  };
}

/* the ground of one with the type of the other */
export const crossed = (a, b, kind) => {
  const look = tidy({ ...b.look, ground: a.look.ground, groundName: a.look.groundName }, kind);
  ['split', 'cols', 'rows', 'flip', 'align', 'lines'].forEach((k) => { look[k] = a.look[k]; });
  return {
    name: `${a.name} × ${b.name}`, look: tidy(look, kind), did: `The ground and layout of ${a.name}, the type and corners of ${b.name}.`,
  };
};
