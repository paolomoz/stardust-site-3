/**
 * demo — Stardust Live at work on the demo shop, and one line that says what happens. It plays by
 * itself until somebody takes over; then it answers for real. The step that is on is lit.
 *
 * Authoring rows, three, in this order: name of the step | one short line
 *   1. a part is selected · 2. something is asked · 3. the change is there (an Undo appears)
 * Contract: design/components/demo.json
 */
import {
  $, $$, el, html, loop, still,
} from '../../scripts/dom.js';
import live, { loadLiveStyles, panelHtml } from '../../scripts/live.js';
import { loadShopStyles, shop, shopParts } from '../../scripts/shop.js';

/* what it shows by itself: the part, which of its answers */
const PLAY = [['title', 0], ['button', 0], ['hero', 1]];
const TYPE = 1.2; /* seconds after the selection */
const SEND = 3.2;
const NEXT = 8.4;

export default async function decorate(block) {
  await Promise.all([loadLiveStyles(), loadShopStyles()]);
  const steps = [...block.children].map((row) => {
    const [name, line] = row.children;
    name.className = 'demo-name';
    line.className = 'demo-line';
    return el('li', '', name, line);
  });
  const stage = html(`<div class="demo-stage shop" data-live>${shop(true)}</div>`);
  $$('.sh-cards, .sh-p', stage).forEach((n) => n.remove());
  const undo = el('button', 'demo-undo', 'Undo');
  undo.type = 'button';
  steps[2]?.append(undo);
  block.replaceChildren(stage, el('ol', 'demo-steps', steps));

  let at = -1;
  const step = (n) => {
    if (n === at) return;
    at = n;
    steps.forEach((s, i) => s.classList.toggle('on', i <= n));
    undo.disabled = n < 2;
  };
  step(-1);

  /* the list of changes is not shown here: the page is the answer */
  const panel = html(`<aside>${panelHtml('', '')}</aside>`);
  const { title, button, hero } = shopParts;
  const session = live(stage, {
    parts: { title, button, hero },
    panel,
    bar: true,
    night: () => false,
    onselect: (p) => step(p ? 0 : -1),
    onrun: () => step(2),
  });
  const field = () => $('.lv-ask input', stage);
  undo.onclick = () => {
    session.reset();
    step(session.now() ? 0 : -1);
  };
  stage.addEventListener('input', () => step(field()?.value ? 1 : 0));

  session.select('title', true);
  if (still) return;
  let own = false;
  const takeOver = () => {
    if (own) return;
    own = true;
    if (field() && document.activeElement !== field()) field().value = '';
  };
  ['pointerdown', 'keydown', 'focusin'].forEach((e) => block.addEventListener(e, takeOver, true));
  let turn = 0;
  let t = 0;
  let sent = false;
  loop(stage, (_, dt) => {
    if (own) return;
    t += dt;
    const [part, i] = PLAY[turn];
    const { say } = shopParts[part].asks[i];
    if (t > NEXT) {
      session.reset();
      turn = (turn + 1) % PLAY.length;
      t = 0;
      sent = false;
      session.select(PLAY[turn][0], true);
    } else if (t > SEND && !sent) {
      sent = true;
      field().value = '';
      session.apply(part, i);
    } else if (t > TYPE && !sent) {
      const typed = say.slice(0, Math.round(Math.min(1, (t - TYPE) / 1.5) * say.length));
      if (field().value !== typed) field().value = typed;
      step(1);
    }
  });
}
