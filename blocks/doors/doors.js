/**
 * doors — "Two ways in.": the cream band with one whole-card link per route.
 * Contract: design/components/doors.json (rules and authoring rows: doors.md).
 */
import { ICONS, el, html } from '../../scripts/stardust.js';

const wrap = (node, cls) => (node ? el('div', cls, node) : null);
const slot = (tag, cls, node) => el(tag, cls, node);

function ab(migrate, a, b) {
  if (migrate) {
    const page = (lbl) => {
      const pg = html('<span class="ab-pg pg-same"><i class="s-title"></i><span class="s-tiles"><i></i><i></i><i></i></span></span>');
      pg.append(slot('b', null, lbl));
      return pg;
    };
    return el(
      'div',
      'ab ab-migrate',
      el('span', 'ab-col', page(a), html('<span class="base base-old" aria-hidden="true"><i></i><i></i><i></i></span>')),
      html(ICONS.arrow),
      el('span', 'ab-col', page(b), html('<span class="base base-edge" aria-hidden="true"><i></i><i></i><i></i><i></i></span>')),
    );
  }
  const old = html('<span class="ab-pg pg-old"><i class="o-nav"></i><span class="o-body"><i class="o-side"></i><span class="o-txt"><i></i><i></i><i></i><i></i></span></span></span>');
  old.append(slot('b', null, a));
  const neu = html('<span class="ab-pg pg-new"><i class="n-title"></i><i class="n-sub"></i><span class="n-cards"><i></i><i></i></span></span>');
  neu.append(slot('b', null, b));
  return el('div', 'ab ab-redesign', old, html(ICONS.arrow), neu);
}

function door(cell, k) {
  const name = cell.querySelector('h3');
  const ps = [...cell.querySelectorAll(':scope > p')];
  const action = ps.find((p) => p.querySelector('a'));
  const flow = ps.find((p) => p.querySelector('code'));
  const rest = ps.filter((p) => p !== action && p !== flow);
  const sub = rest.shift();
  const [a, b] = rest.splice(rest.findIndex((p) => p.textContent.trim().length === 1), 2);
  const label = rest.find((p) => !p.querySelector('code'));
  const cmd = ps.find((p) => p !== flow && p.querySelector('code'));
  const note = rest.find((p) => p !== label && !p.querySelector('code'));
  const link = action.querySelector('a');
  const card = el('a', `plan${k ? ' plan-2' : ''}`);
  card.href = link.href;
  link.replaceWith(...link.childNodes); // EW6: the action's paragraph survives inside the card link
  const migrate = /#migrate$/.test(card.href);
  card.append(
    wrap(name, 'plan-name'),
    wrap(sub, 'plan-sub'),
    wrap(flow, 'plan-flow'),
    ab(migrate, a, b),
    label || cmd || note ? el('div', 'plan-extra', wrap(label, 'label'), wrap(cmd, 'cmd'), wrap(note, 'note')) : null,
    el('div', 'plan-action', el('span', 'btn-like', action)),
  );
  return card;
}

async function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    section.classList.add('sec', 'ways', 'band-light');
    section.id = 'ways';
  }
  const headWrap = block.parentElement?.previousElementSibling;
  const head = el('div', 'sec-head');
  if (headWrap?.classList.contains('default-content-wrapper')) {
    const h2 = headWrap.querySelector('h2');
    const lede = headWrap.querySelector('p');
    head.append(wrap(h2, 'h2'), wrap(lede, 'lede'));
    headWrap.remove();
  }
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const plans = el('div', 'plans', cells.map(door));
  block.replaceChildren(el('div', 'container', head, plans));
}

/* Stardust Live: version "Stardust look test" (2026-12-12): changes made on the decorated block, replayed after it is decorated */
const SL_OPS = [
  {
    "op": "script",
    "script": 0
  }
];

/* the version's behaviours, run once after the first block of the name is decorated */
const SL_SCRIPTS = [
function (block, PATCH_ID) {
  var __id = PATCH_ID; window.__smPatches = window.__smPatches || {}; window.__smPatches[__id] = window.__smPatches[__id] || {};
  (function () { document.querySelectorAll('.doors.stacked-test').forEach(function (b) { b.dataset.slLook = 'stacked-test'; }); })()
},
];
function slApply(block, ops, name) {
  const q = (s) => [...block.querySelectorAll(s)];
  const frag = (html) => { const t = document.createElement('template'); t.innerHTML = String(html || '').trim(); return t.content; };
  const place = (ref, pos, nodes) => {
    if (pos === 'afterbegin') ref.prepend(...nodes);
    else if (pos === 'beforebegin') ref.before(...nodes);
    else if (pos === 'afterend') ref.after(...nodes);
    else ref.append(...nodes);
  };
  const nth = () => [...document.querySelectorAll(`main .${name}`)].indexOf(block);
  ops.forEach((o) => {
    if (o.only && !block.matches(o.only)) return;
    if (o.nth != null && nth() !== o.nth) return;
    try {
      if (o.op === 'attr') q(o.target).forEach((el) => { Object.entries(o.set || {}).forEach(([k, v]) => el.setAttribute(k, v)); (o.remove || []).forEach((k) => el.removeAttribute(k)); });
      else if (o.op === 'content') q(o.target).slice(0, 1).forEach((el) => {
        if (o.index != null) { const tn = el.childNodes[o.index]; if (!tn || tn.nodeType !== 3) return; if (o.html != null) { tn.after(frag(o.html)); tn.nodeValue = ''; } else tn.nodeValue = o.text ?? ''; return; }
        if (o.viewBox) el.setAttribute('viewBox', o.viewBox); el.innerHTML = o.html ?? '';
      });
      else if (o.op === 'insert') q(o.parent || o.target).slice(0, 1).forEach((p) => place(p, o.position, [...frag(o.html).childNodes]));
      else if (o.op === 'move') { const ref = q(o.parent)[0]; if (ref) place(ref, o.position, q(o.target)); }
      else if (o.op === 'click') q(o.target).slice(0, 1).forEach((el) => el.click());
      else if (o.op === 'wrap') { const els = q(o.target); if (!els.length) return; const w = frag(o.html || '<div></div>').firstElementChild; els[0].before(w); const inner = (o.into && w.querySelector(o.into)) || w; inner.append(...els); }
      else if (o.op === 'script') { const k = name + ':' + o.script; window.__slRan = window.__slRan || {}; if (!window.__slRan[k]) { window.__slRan[k] = 1; window.__slStop = window.__slStop || {}; SL_SCRIPTS[o.script](block, 'sl-' + name + '-' + o.script); } }
    } catch (e) { /* a change that no longer fits the block is skipped */ }
  });
}
export default async function decorateWithChanges(block) {
  await decorate(block);
  slApply(block, SL_OPS, "doors");
}
