/**
 * footer — site footer from the authored /footer document: mark, two link columns, a dotted rule
 * and the closing lines.
 * Contract: design/components/footer.json (rules and authoring rows: footer.md).
 * @ew-exempt <p> the wordmark row (the document's fifth section) — not displayed in this design
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import { ICONS, el, html } from '../../scripts/stardust.js';

export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  const secs = fragment ? [...fragment.querySelectorAll(':scope > .section')] : [];
  const [s1, s2, s3, s4] = secs.map((s) => s.querySelector('.default-content-wrapper') || s);

  const [brandP, ...lines] = s1 ? [...s1.children] : [];
  const a = brandP?.querySelector('a');
  if (a) a.replaceChildren(html(ICONS.markColor), el('span', null, ...a.childNodes));

  const menu = (sec) => {
    if (!sec) return null;
    const [head, ...rest] = [...sec.children];
    return el('div', 'footer__menu', el('div', 'footer__menu-head', head), rest);
  };
  const nav = (nodes) => el('div', 'footer__nav', nodes);

  block.replaceChildren(el(
    'div',
    'inner',
    el('div', 'footer__top', brandP ? el('div', 'footer__logo', brandP) : null, el('div', 'footer__grid', menu(s2), menu(s3))),
    el('div', 'footer__bottom', nav(lines), nav(s4 ? [...s4.children] : [])),
  ));
}
