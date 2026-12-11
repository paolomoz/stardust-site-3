/**
 * step — one chapter step: name + command, tagline, body, product mock, list, GitHub link.
 * Contract: design/components/step.json (rules and authoring rows: step.md).
 */
import {
  ICONS, MOCKS, el, html,
} from '../../scripts/stardust.js';

const wrap = (node, cls) => (node ? el('div', cls, node) : null);

export default async function decorate(block) {
  const rows = [...block.children].map((r) => r.firstElementChild);
  const name = block.querySelector('h3');
  const title = block.querySelector('h4');
  const cmd = [...block.querySelectorAll('p')].find((p) => p.querySelector('code') && !p.closest('ul'));
  const body = rows[3]?.querySelector('p');
  const mockLines = [...(rows[4]?.querySelectorAll(':scope > p') || [])];
  const list = block.querySelector('ul');
  const cta = block.querySelector('a.button, p a');
  const key = (name?.textContent || '').trim().toLowerCase();

  const copy = el(
    'div',
    'step-copy',
    el('div', 'step-head', wrap(name, 'step-name'), wrap(cmd, 'cmd')),
    wrap(title, 'step-title'),
    wrap(body, 'lede'),
  );
  const mock = MOCKS[key] ? MOCKS[key](mockLines) : null;
  const ctaWrap = cta ? el('div', 'step-cta', cta.closest('p') || cta) : null;
  if (cta) cta.prepend(html(ICONS.github));

  const article = el('article', 'step step-v2', copy, mock, wrap(list, 'plain-list'), ctaWrap);
  block.replaceChildren(el('div', 'container', article));
}
