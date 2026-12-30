/**
 * install — one tab for each way to install: its buttons under the heading, its terminal beside it.
 *
 * Authoring rows, one for each tab: name | buttons, one <p> each | terminal lines, one <p> each.
 *   Terminal lines: <ol> steps to take, <code> a command, plain text what comes back,
 *   <strong> a good result, <em> a line to notice,
 *   <strong><code> what you say to it. The first line is what "Copy install" copies; commands on
 *   one line are split by <br>.
 * The heading above the block is default content of the same section.
 * Contract: design/components/install.json
 */
import {
  $, el, tabs,
} from '../../scripts/dom.js';
import copyInstall from '../../scripts/copy-install.js';

export default function decorate(block) {
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'tablist');
  seg.setAttribute('aria-label', 'What to install');
  const buttons = el('div', 'install-buttons');
  const terms = el('div', 'install-terms');
  [...block.children].forEach((row, i) => {
    const [name, links, lines] = row.children;
    const label = name.textContent.trim();
    const tab = el('button', '', label);
    tab.type = 'button';
    tab.id = `install-tab-${i}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `install-panel-${i}`);
    seg.append(tab);
    name.className = 'term-name';
    lines.className = 'term-lines';
    const term = el('div', 'term', name, lines);
    term.id = `install-panel-${i}`;
    term.setAttribute('role', 'tabpanel');
    term.setAttribute('aria-labelledby', tab.id);
    term.tabIndex = 0;
    terms.append(term);
    links.className = 'actions';
    buttons.append(links);
    copyInstall(links, term);
  });
  block.replaceChildren(el('div', 'install-ways', seg, buttons), terms);
  const section = block.closest('.section');
  /* links to #install land on the heading: the section starts with the sky */
  const target = section && ($(':scope > .default-content-wrapper :is(h1, h2)', section) || section);
  if (target && !$('#install')) target.id = 'install';
  tabs(seg, (at) => [buttons, terms].forEach((set) => [...set.children].forEach((n, i) => {
    n.classList.toggle('on', i === at);
    n.inert = i !== at;
  })))(0);
}
