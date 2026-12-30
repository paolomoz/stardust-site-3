/**
 * header — the bar over the night: the mark, links to the chapters, GitHub and how to get Stardust.
 * On narrow screens the chapter links move behind a menu button.
 *
 * Authoring: the /nav document (or the page's nav metadata), three sections:
 *   brand link | <ul> of links | buttons
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import {
  $, $$, el, html, ICONS, MARK,
} from '../../scripts/dom.js';

export default async function decorate(block) {
  const meta = getMetadata('nav');
  const fragment = await loadFragment(meta ? new URL(meta, window.location).pathname : '/nav');
  if (!fragment) return;
  const parts = $$(':scope > .section', fragment).filter((s) => s.children.length);
  const [brand, links, tools] = parts.map((s) => $('.default-content-wrapper', s) || s);
  brand.className = 'brand';
  $('a', brand)?.prepend(html(MARK));
  tools.className = 'tools';
  const nav = el('nav', '', $('ul', links));
  nav.id = 'chapters';
  nav.setAttribute('aria-label', 'Main');

  const menu = el('button', 'menu', html(ICONS.menu), html(ICONS.close));
  menu.type = 'button';
  menu.setAttribute('aria-controls', nav.id);
  const set = (open) => {
    block.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  set(false);
  menu.addEventListener('click', () => set(!block.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !block.classList.contains('open')) return;
    set(false);
    menu.focus();
  });
  block.replaceChildren(el('div', 'bar', brand, nav, tools, menu));
}
