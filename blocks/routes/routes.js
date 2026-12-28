/**
 * routes — one place, a tab for each way to use Stardust: the overlay at work on a demo page, or
 * the diagram of the skills
 * for that route, with one line under it.
 *
 * Authoring rows, one for each tab: name | <p> the line, its explanation in <em>.
 *   A tab called Redesign or Migrate shows its route in the diagram; any other name shows the
 *   overlay.
 * @ew-exempt <p> cell 1: the names become the tab buttons
 * Contract: design/components/routes.json
 */
import { el, tabs } from '../../scripts/dom.js';
import { loadLiveStyles } from '../../scripts/live.js';
import { loadShopStyles } from '../../scripts/shop.js';
import diagram from './diagram.js';
import overlay from './overlay.js';

const DRAWN = ['redesign', 'migrate'];
const DIAGRAM = 'Redesign and migrate carry a whole site through the skills to static HTML and AEM Edge Delivery.';

export default async function decorate(block) {
  await Promise.all([loadLiveStyles(), loadShopStyles()]);
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'tablist');
  seg.setAttribute('aria-label', 'Route');
  const live = el('div', 'stage-panel');
  const drawn = el('div', 'stage-panel');
  live.id = 'route-live';
  drawn.id = 'route-drawn';
  const lines = el('div', 'route-lines');
  lines.setAttribute('aria-live', 'polite');
  const routes = [...block.children].map((row, i) => {
    const [name, line] = row.children;
    const label = name.textContent.trim();
    const tab = el('button', '', label);
    tab.type = 'button';
    tab.id = `route-tab-${i}`;
    tab.setAttribute('role', 'tab');
    const route = DRAWN.includes(label.toLowerCase()) ? label.toLowerCase() : '';
    tab.setAttribute('aria-controls', route ? drawn.id : live.id);
    seg.append(tab);
    line.className = 'route-line two';
    lines.append(line);
    return route;
  });
  [live, drawn].forEach((p) => p.setAttribute('role', 'tabpanel'));
  live.setAttribute('aria-label', 'Stardust Live on a demo page');
  drawn.setAttribute('aria-label', 'How the skills connect');
  const board = el('div', 'diagram');
  board.dataset.label = DIAGRAM;
  drawn.append(board);
  block.replaceChildren(seg, el('div', 'stage', live, drawn), lines);
  const plan = diagram(board, DRAWN[0]);
  overlay(live);
  tabs(seg, (at) => {
    if (routes[at]) plan.set(routes[at]);
    [live, drawn].forEach((p) => {
      const on = (p === drawn) === !!routes[at];
      p.classList.toggle('on', on);
      p.inert = !on;
    });
    [...lines.children].forEach((l, i) => l.classList.toggle('on', i === at));
  })(0);
}
