/**
 * doors — "Two ways in." as a fork: one old page (A), two hairlines, one whole-row link per route.
 * Contract: design/components/doors.json (rules and authoring rows: doors.md).
 * @ew-exempt <p> the "A" letter of every door after the first — metadata: the old page is drawn
 *   once for both routes, with the first door's letter
 */
import {
  el, html, oldPage, newPage,
} from '../../scripts/stardust.js';

const wrap = (node, cls) => (node ? el('div', cls, node) : null);

function drawing(cls, ...parts) {
  const ab = el('div', `ab ${cls}`, ...parts);
  ab.setAttribute('aria-hidden', 'true');
  return ab;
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
  const route = el('a', `route${k ? ' plan-2' : ''}`);
  route.href = link.href;
  link.replaceWith(...link.childNodes); // EW6: the action's paragraph survives inside the row link
  const migrate = /#migrate$/.test(route.href);
  route.append(
    drawing(migrate ? 'ab-migrate' : 'ab-redesign', newPage(migrate, b)),
    el(
      'div',
      'route-body',
      wrap(name, 'plan-name'),
      wrap(sub, 'plan-sub'),
      wrap(flow, 'plan-flow'),
      label || cmd || note ? el('div', 'plan-extra', wrap(label, 'label'), wrap(cmd, 'cmd'), wrap(note, 'note')) : null,
    ),
    el('div', 'plan-action', el('span', 'btn-like', action)),
  );
  return { route, a };
}

export default async function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    section.classList.add('sec', 'ways', 'band-light', 'fork');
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
  const doors = [...block.querySelectorAll(':scope > div > div')].map(door);
  // the old page is drawn once, with the first door's "A" (the other doors' are not displayed)
  const src = drawing('fork-src', oldPage(doors[0]?.a));
  const lines = html('<svg class="fork-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C 52 50, 44 25, 100 25"/><path d="M0 50 C 52 50, 44 75, 100 75"/></svg>');
  const fig = el('div', 'fork-fig', src, lines, el('div', 'fork-routes', doors.map((d) => d.route)));
  block.replaceChildren(el('div', 'container', head, fig));

  // the two fork lines wipe in once, when the section enters (html.motion-ok: scripts.js)
  const scope = section || block;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en], io) => {
      if (!en.isIntersecting) return;
      scope.classList.add('is-in');
      io.disconnect();
    }, { threshold: 0.3 }).observe(scope);
  } else scope.classList.add('is-in');
}
