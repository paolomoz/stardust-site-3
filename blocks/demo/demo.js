/**
 * demo — Stardust Live at work on a sample page, and one line under it that says what happens: a
 * light goes along it in time with what is done above. It plays by itself until somebody takes
 * over; then it answers for real and the light goes with them.
 *
 * Authoring rows, three, in this order: name of the step | one short line
 *   1. a part is selected · 2. something is asked · 3. the change is there (its line is the undo)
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
  let undo = null;
  const steps = [...block.children].map((row, i) => {
    const [name, line] = row.children;
    name.className = 'demo-name';
    line.className = 'demo-line';
    /* the last line is what takes the change back */
    if (i === 2) {
      undo = el('button', 'demo-undo', line.textContent.trim());
      undo.type = 'button';
      line.replaceChildren(undo);
    }
    return el('li', '', name, line);
  });
  if (!undo) return;
  const stage = html(`<div class="demo-stage shop" data-live>${shop(true)}</div>`);
  $$('.sh-cards, .sh-p', stage).forEach((n) => n.remove());
  const way = el('div', 'demo-way', el('i'));
  block.replaceChildren(stage, way, el('ol', 'demo-steps', steps));

  let at = -1;
  /* where the light is, in steps: 0 to 3 */
  let light = 0;
  let to = 0;
  const shine = () => way.style.setProperty('--at', (light / 3).toFixed(4));
  const step = (n) => {
    to = n + 1;
    if (still) {
      light = to;
      shine();
    }
    if (n === at) return;
    at = n;
    steps.forEach((s, i) => {
      s.classList.toggle('on', i <= n);
      s.classList.toggle('now', i === n);
    });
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
    foot: (e) => e.classList.contains('sh-b'), // above it are the words
    onselect: (p) => step(p ? 0 : -1),
    onrun: () => step(2),
  });
  const field = () => $('.lv-ask input', stage);
  undo.onclick = () => {
    session.reset();
    step(session.now() ? 0 : -1);
  };
  stage.addEventListener('input', () => {
    const n = field()?.value.length;
    step(n ? 1 : 0);
    if (n && !still) to = 1 + Math.min(0.9, n / 24);
  });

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
  let since = SEND;
  loop(stage, (_, dt) => {
    if (Math.abs(to - light) > 0.001) {
      light += (to - light) * (1 - Math.exp(-dt * 9));
      shine();
    }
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
    /* the clock of the play, on the line: a third for each step */
    if (t < TYPE) to = t / TYPE;
    else if (t < SEND) to = 1 + (t - TYPE) / (SEND - TYPE);
    else if (at < 2) {
      to = 2; // until the change is there
      since = t;
    } else to = 2 + Math.min(1, (t - since) / (NEXT - since));
  });
}
