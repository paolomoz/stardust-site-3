/**
 * flow — the migrate pipeline: stops joined by drawn arrows.
 * Contract: design/components/flow.json (rules and authoring rows: flow.md).
 */
import { ICONS, el, html } from '../../scripts/stardust.js';

export default async function decorate(block) {
  const stops = [...block.querySelectorAll(':scope > div > div > p')];
  const ol = el('ol', 'flow');
  stops.forEach((p, k) => {
    const li = el('li', null, p);
    if (k < stops.length - 1) li.append(html(`<i class="flow-arrow" aria-hidden="true">${ICONS.arrow}</i>`));
    ol.append(li);
  });
  block.replaceChildren(el('div', 'container', ol));
}
