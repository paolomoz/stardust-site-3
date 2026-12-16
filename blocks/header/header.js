/**
 * header — the sticky bar from the authored /nav document: mark, in-page links, GitHub, install;
 * under 768px a menu button and a panel with the same four links.
 * Contract: design/components/header.json (rules and authoring rows: header.md).
 * @ew-exempt <p> nav wrappers — the anchors move into the chrome bar
 *   (chrome; the link labels stay editable)
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import {
  ICONS, el, html, fillTwinNav,
} from '../../scripts/stardust.js';

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  const sections = fragment ? [...fragment.querySelectorAll(':scope > .section')] : [];
  const [brandSec, linksSec, toolsSec] = sections;

  const brand = brandSec?.querySelector('a');
  if (brand) {
    brand.className = 'header-main__logo';
    brand.replaceChildren(html(ICONS.markColor), el('span', null, ...brand.childNodes));
  }
  const list = linksSec?.querySelector('ul') || el('ul');
  list.className = 'nav-header-main__list';
  [...list.children].forEach((li) => {
    li.className = 'nav-header-main__item';
    li.querySelector('a')?.classList.add('nav-header-main__link');
  });
  const nav = el('nav', 'nav-header-main', list);
  nav.setAttribute('aria-label', 'Main');
  const [gh, install] = [...(toolsSec?.querySelectorAll('a') || [])];
  if (gh) gh.className = 'header-main__link';
  if (install) install.className = 'button button--small';

  // the mobile panel lists the same links: presentational copies, shown instead of the bar's
  const panel = el('nav', 'nav-panel', el('ul', null, [...list.querySelectorAll('a'), gh, install].filter(Boolean).map((a) => {
    const c = el('a', null, a.textContent.trim());
    c.href = a.getAttribute('href');
    return el('li', null, c);
  })));
  panel.id = 'nav-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Mobile');

  const burger = el('button', 'header-main__hamburger', html(ICONS.menu));
  burger.type = 'button';
  burger.setAttribute('aria-controls', 'nav-panel');
  const set = (open) => {
    panel.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  set(false);
  burger.addEventListener('click', () => set(panel.hidden));
  panel.addEventListener('click', (ev) => { if (ev.target.closest('a')) set(false); });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !panel.hidden) { set(false); burger.focus(); }
  });

  block.replaceChildren(
    el(
      'div',
      'inner',
      el(
        'div',
        'header-main__container',
        burger,
        brand,
        nav,
        el('div', 'header-main__right', el('div', 'header-main__user', gh), el('div', 'header-main__bts', install)),
      ),
    ),
    panel,
  );
  fillTwinNav();
}
