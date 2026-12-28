/* The mocks in the cards: small pieces of the product, drawn from code. Each call gives a new
   one. */
import { html, ICONS } from '../../scripts/dom.js';
import { shop } from '../../scripts/shop.js';

let uid = 0;
const pill = (n, name) => `<span class="lv-pill">${n ? `<i>${n}</i>` : ''}<b>${name}</b></span>`;

const SLIDERS = [['Weight', '--w', '', 200, 800, 420], ['Size', '--s', 'px', 26, 64, 46], ['Tracking', '--t', '', -60, 60, -10]];
const FRAMES = [['', ''], ['Evening', 's-evening'], ['Editorial', 's-editorial'], ['Poster', 's-poster']];

const MOCKS = {
  ask: () => `<div class="a-ask" aria-hidden="true"><div class="shop">${shop()}</div><div class="a-sel">${pill(1, 'Heading')}</div><div class="a-say"><p>Make the title bolder</p><i>${ICONS.arrow}</i></div></div>`,
  tune: (id) => `<div class="a-tune"><p class="a-word">Good morning</p><div class="lv-card open">${pill(2, 'Heading')}${SLIDERS.map(([l, v, u, a, b, x], i) => `<label class="lv-tune" for="tune-${id}-${i}"><span>${l}</span><input id="tune-${id}-${i}" type="range" data-v="${v}" data-u="${u}" min="${a}" max="${b}" value="${x}"><output></output></label>`).join('')}</div></div>`,
  board: () => `<div class="a-board" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M138 150C205 150 195 47 260 47M138 150H260M138 150C205 150 195 254 260 254"/></svg>${FRAMES.map(([name, look], i) => `<div class="a-f a-f${i}${i === 2 ? ' on' : ''}">${i ? pill(i, name) : ''}<div class="shop ${look}">${shop()}</div></div>`).join('')}</div>`,
  infuse: () => '<div class="a-inf"><div class="a-ref"><i></i><i></i><i></i><span>Saved from another site</span></div><div class="a-own"><div><b>Single origin</b><span>Three farms, one harvest.</span></div><div><b>Machines</b></div><div><b>Cups</b></div></div><p class="a-took"><b>Took</b> stacked depth, hover lift</p><p class="a-took"><b>Kept</b> your type, colours, corners</p></div>',
  figma: () => '<div class="a-fig"><div class="a-win"><p>Figma</p><span class="a-btn">Start the quiz</span><dl><dt>Radius</dt><dd>24</dd><dt>Padding</dt><dd>14 / 30</dd></dl></div><i class="a-wire"></i><div class="a-win"><p>Your page</p><span class="a-btn">Start the quiz</span><em>Changed 1 s ago</em></div></div>',
  save: () => `<div class="a-save"><div class="a-ver"><p><b>Versions</b><span>2 parts not saved</span></p><ul><li class="on"><b>Warmer hero, tighter title</b><span>3 changes · now</span></li><li><b>Evening page</b><span>5 changes · yesterday</span></li><li><b>Original</b><span>the live page</span></li></ul></div><div class="a-git"><p><b>Save to the site</b></p><dl><dt>Page</dt><dd>drafts/stardust/home</dd><dt>Code</dt><dd>sl-block-hero</dd><dt>Then</dt><dd>a pull request</dd></dl><span class="a-ok">${ICONS.check} Saved</span></div></div>`,
};

export default function art(name) {
  uid += 1;
  return html(MOCKS[name](uid));
}
