/* Stardust Live on the demo shop: the page, its board, the phone width and the versions, on one
   toolbar.
   Everything in here is the demo's own interface and answers; the numbers under Usage data are
   samples and say so. */
/* eslint-disable no-use-before-define -- the parts of one session call each other */
import {
  $, $$, el, esc, ICONS, MARK,
} from '../../scripts/dom.js';
import live, { panelHtml, prompt } from '../../scripts/live.js';
import { looks, shop, shopParts } from '../../scripts/shop.js';
import board from './board.js';

/* what the visits say: the part it is about, which of its answers to run, the request, the reason
   */
const SIGNALS = [
  ['text', 0, 'Say the intro shorter', 'The cards move up on a phone'],
  ['button', 1, 'Make the button larger', 'More people press the photo than the button'],
];
const usage = `<section class="ov-sig" aria-label="Usage data"><p class="sg-h"><b>Usage data</b><span>last 7 days</span></p>
<div class="sg-n"><b>38%</b><p>of phone visits get as far as the three cards</p></div><div class="sg-bar" aria-hidden="true"><i></i></div>
${SIGNALS.map(([part, ask, say, why]) => `<label data-part="${part}" data-ask="${ask}"><input type="checkbox" checked><span><b>${say}</b>${why}</span></label>`).join('')}
<button type="button" class="sg-go">Do these</button>
<p class="sg-d">Sample page: sample numbers, written answers. In Stardust it is your page and you can ask for anything.</p></section>`;
const tool = (name, label, more = '') => `<button type="button" data-t="${name}"${more}>${ICONS[{ page: 'pointer' }[name] || name]}<span>${label}</span></button>`;

const markup = () => `<div class="ov-page"><div class="ov-shop shop" data-live>${shop(true)}</div></div>
<aside class="lv-panel ov-list" aria-label="Changes">${panelHtml('Changes', 'Click a part of the page and say what you want, or double-click a text to rewrite it.', usage)}</aside>
<div class="ov-board bd"><div class="bd-view"><div class="bd-world"><svg class="bd-lines" aria-hidden="true"></svg></div></div>
<div class="bd-head"><p>Frescopa <span>›</span> <b class="bd-at">Home</b></p><div><button type="button" data-z="out" aria-label="Zoom out">−</button><span class="bd-z"></span><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="fit">Fit</button></div></div>
<div class="bd-dock"><p class="bd-say" role="status">Ask for a direction, or open a frame.</p><div class="bd-sug">${Object.entries(looks).map(([k, l]) => `<button type="button" data-k="${k}">${l.say}</button>`).join('')}</div>${prompt('Ask for a new direction for this page', 'Ask for a direction')}</div></div>
<div class="ov-vers" id="ov-vers" role="group" aria-label="Versions"><p><b>Versions</b><span class="ov-state" role="status"></span></p><ul></ul><button type="button" class="ov-save">Save this version</button></div>
<div class="ov-bar" role="toolbar" aria-label="Stardust Live">${MARK}${tool('page', 'Page')}${tool('board', 'Board')}${tool('phone', 'Phone', ' aria-pressed="false"')}${tool('versions', 'Versions', ' aria-controls="ov-vers"')}<span class="ov-count" role="status"></span></div>`;

export default function overlay(host) {
  const root = el('div', 'ov');
  root.dataset.mode = 'page';
  root.innerHTML = markup();
  host.append(root);
  const shopEl = $('.ov-shop', root);
  const vs = $('.ov-vers', root);
  const b = (k) => $(`[data-t=${k}]`, root);
  const list = $('ul', vs);
  let boards = null;
  const saved = [];
  let open = null;
  let edited = false;
  let L = null;
  L = live(shopEl, {
    parts: shopParts,
    panel: $('.lv-panel', root),
    onchange: () => {
      edited = true;
      draw();
    },
  });
  const sig = $('.ov-sig', root);
  const acts = $$('[data-part]', sig);
  const go = $('.sg-go', sig);
  const todo = () => acts.filter((a) => $('input', a).checked && !a.classList.contains('done'));
  const signals = () => {
    acts.forEach((a) => {
      const d = L.has(a.dataset.part, +a.dataset.ask);
      a.classList.toggle('done', d);
      $('input', a).disabled = d;
      if (d) $('input', a).checked = true;
    });
    const left = acts.filter((a) => !a.classList.contains('done')).length;
    go.disabled = !todo().length;
    const one = left === 1 && todo().length ? 'Do this' : 'Do these';
    go.textContent = left ? one : 'Done, see the changes above';
  };
  sig.addEventListener('change', signals);
  go.onclick = () => {
    todo()
      .reverse()
      .forEach((a) => L.apply(a.dataset.part, +a.dataset.ask));
    signals();
  };
  const draw = () => {
    if (!L) return;
    signals();
    const n = L.count();
    $('.ov-count', root).textContent = n
      ? `${n} ${n === 1 ? 'change' : 'changes'}`
      : 'No changes yet';
    b('versions').classList.toggle('dirty', !!n && edited);
    const s = $('.ov-save', vs);
    s.disabled = !n || !edited;
    const kept = n ? 'Saved in Stardust' : 'The page as it is live';
    $('.ov-state', vs).textContent = n && edited ? 'Not saved yet' : kept;
    list.innerHTML = `${[...saved]
      .reverse()
      .map(
        (v) => `<li><button type="button" data-v="${v.id}" aria-pressed="${open === v.id}"><b>${esc(v.name)}</b><span>${v.n} ${v.n === 1 ? 'change' : 'changes'}</span></button></li>`,
      )
      .join('')
    }<li><button type="button" data-v="0" aria-pressed="${open === null && !n}"><b>Original</b><span>the live page</span></button></li>`;
  };
  const mode = (m) => {
    root.dataset.mode = m;
    b('page').setAttribute('aria-pressed', m === 'page');
    b('board').setAttribute('aria-pressed', m === 'board');
    $('.ov-page', root).inert = m !== 'page';
    $('.ov-board', root).inert = m !== 'board';
    $('.lv-panel', root).inert = m !== 'page';
    b('phone').disabled = m !== 'page';
    if (m === 'board' && !boards) {
      boards = board($('.ov-board', root), {
        shop: shop(), looks, start: ['evening', 'editorial'], low: 56,
      });
    }
    if (m === 'page') L.follow();
  };
  const vers = (v) => {
    vs.classList.toggle('on', v);
    vs.inert = !v;
    b('versions').setAttribute('aria-expanded', v);
  };
  b('page').onclick = () => mode('page');
  b('board').onclick = () => {
    vers(false);
    mode('board');
  };
  b('phone').onclick = () => {
    const v = root.classList.toggle('narrow');
    b('phone').setAttribute('aria-pressed', v);
    L.follow();
  };
  b('versions').onclick = () => {
    if (root.dataset.mode === 'board') mode('page');
    vers(!vs.classList.contains('on'));
  };
  $('.ov-save', vs).onclick = () => {
    const v = L.take();
    v.id = saved.length + 1;
    saved.push(v);
    open = v.id;
    edited = false;
    draw();
    at(v.id);
  };
  const at = (n) => {
    const x = $(`[data-v="${n}"]`, list);
    if (x) x.focus({ preventScroll: true });
  };
  list.onclick = (e) => {
    const x = e.target.closest('[data-v]');
    if (!x) return;
    const v = saved.find((q) => q.id === +x.dataset.v);
    L.put(v);
    open = v ? v.id : null;
    edited = false;
    draw();
    at(v ? v.id : 0);
  };
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && vs.classList.contains('on')) {
      vers(false);
      b('versions').focus();
    }
  });
  root.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.ov-vers,[data-t=versions]')) vers(false);
  });
  /* it opens with two changes made, saved as the first version, and the title selected */
  [['cards', 0], ['button', 0]].forEach(([k, i]) => L.start(k, i));
  const first = L.take();
  first.id = 1;
  saved.push(first);
  open = 1;
  edited = false;
  draw();
  mode('page');
  vers(false);
  L.select('title', true);
}
