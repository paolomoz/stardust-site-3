/**
 * install — "Install it. Docs included.": a dark card with the copy-install action, a dark card
 * with a terminal session, and a quote.
 * Contract: design/components/install.json (rules and authoring rows: install.md).
 */
import { el, slot, softBreaks } from '../../scripts/stardust.js';
import { quoteCard } from '../quote/quote.js';

export default async function decorate(block) {
  const section = block.closest('.section');
  if (section) {
    section.classList.add('anchor-section', 'install-sec');
    section.id = 'install';
  }
  const rows = [...block.children].map((r) => r.firstElementChild);
  const h2 = softBreaks(block.querySelector('h2'));
  const lede = rows[1]?.querySelector('p');
  const [cta, readme] = [...(rows[2]?.querySelectorAll(':scope > p') || [])];
  const quote = rows[3]?.querySelector('p');
  const who = rows[4]?.querySelector('p');
  const title = rows[5]?.querySelector('p');
  const lines = [...(rows[6]?.querySelectorAll(':scope > p') || [])];

  // the session: a prompt line shares its row with the command that follows it
  const session = el('ul', 't-lines');
  let row = null;
  lines.forEach((p) => {
    const isCmd = !!p.querySelector('code');
    const isPrompt = !isCmd && /›\s*$/.test(p.textContent);
    let cls = 't-out';
    if (isCmd) cls = 't-cmd';
    else if (isPrompt) cls = 't-prompt';
    const cell = el('span', cls, p);
    if (isCmd && row) {
      row.append(' ', cell);
      row = null;
      return;
    }
    const li = el('li', null, cell);
    session.append(li);
    row = isPrompt ? li : null;
  });

  const commands = lines.map((p) => p.textContent.trim()).filter((t) => t.startsWith('/plugin'));
  const copy = cta?.querySelector('a');
  if (copy) {
    copy.setAttribute('role', 'button');
    const txt = el('span', null, ...copy.childNodes);
    copy.append(txt);
    copy.addEventListener('click', async (e) => {
      e.preventDefault();
      if (txt.textContent !== 'Copied') {
        const old = [...txt.childNodes];
        txt.replaceChildren('Copied');
        setTimeout(() => txt.replaceChildren(...old), 1600);
      }
      try { await navigator.clipboard.writeText(commands.join('\n')); } catch { /* ignore */ }
    });
  }

  const card = (cls, ...parts) => el('li', null, el('div', `card-recommendation${cls}`, ...parts));
  block.replaceChildren(el('div', 'blk', el(
    'div',
    'inner',
    el(
      'ul',
      'list-recommendation',
      card(
        '',
        el(
          'div',
          'card-recommendation__content',
          slot(h2, 'heading-5 card-recommendation__title'),
          slot(lede, 'card-recommendation__text'),
          slot(cta, 'card-recommendation__cta'),
        ),
        slot(readme, 'card-recommendation__footer'),
      ),
      card(' card-recommendation--session', el('div', 'card-recommendation__content', slot(title, 'card-recommendation__eyebrow'), session)),
    ),
    quote ? quoteCard(quote, who) : null,
  )));
}
