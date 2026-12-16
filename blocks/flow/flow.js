/**
 * flow — the migrate pipeline as platform rows on the Migrate line: the name by the line, its
 * caption beside it, a square where the row meets the line; the line ends at the last row.
 * Contract: design/components/flow.json (rules and authoring rows: flow.md).
 */
import { el } from '../../scripts/stardust.js';

export default async function decorate(block) {
  const stops = [...block.querySelectorAll(':scope > div > div > p')];
  const rows = stops.map((p) => {
    // the caption (the text after the <strong> name) becomes the row's second cell: its text
    // nodes are moved into a span, the paragraph stays the authored one
    const name = p.querySelector('strong');
    const rest = [...p.childNodes].filter((n) => n !== name);
    if (name && rest.length) p.append(el('span', null, rest));
    return el('div', 'flow-row', p);
  });
  block.replaceChildren(el('div', 'box-table box-table--flow', rows));
}
