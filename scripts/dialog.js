/* A card that opens: the dialog grows out of it and fits one screen, the mock scaled to the room
   the words leave. */
import {
  $, $$, clamp, el, still, ICONS,
} from './dom.js';
import { loadCSS } from './aem.js';

/* one promise for every caller: loadCSS answers at once when the link is there, loaded or not */
let styles;
export const loadDialogStyles = () => {
  styles = styles || loadCSS(`${window.hlx.codeBasePath}/styles/dialog.css`);
  return styles;
};

/* an opened card shows its mock whole */
function fit(box) {
  const mock = $(':scope > [class^=a-], :scope > .m', box);
  if (!mock) return;
  const pad = mock.matches('.a-board') ? 66 : 36;
  const ro = new ResizeObserver(() => {
    const h = mock.offsetHeight;
    if (!h || !box.clientHeight) return;
    const k = Math.min(1, (box.clientHeight - pad) / h, (box.clientWidth - 24) / mock.offsetWidth);
    mock.style.setProperty('--fit', k.toFixed(3));
  });
  ro.observe(box);
  ro.observe(mock);
}

/**
 * The dialog of a card.
 * @param {string} id
 * @param {object} o title (an element), body and side (elements that move in), picture, art()
 * builds the mock on first open
 */
export function dialog(id, o) {
  const close = el('button', 'square dlg-x');
  close.type = 'button';
  close.dataset.close = '';
  close.setAttribute('aria-label', 'Close');
  close.innerHTML = ICONS.close;
  const { title } = o;
  title.id = `${id}-title`;
  const mock = o.art ? el('div', 'dlg-rise') : null;
  const picture = o.picture ? el('div', 'dlg-pic dlg-rise', o.picture) : null;
  const panel = el(
    'div',
    'dlg-panel',
    close,
    el('div', 'dlg-head', el('div', '', title, o.body), el('div', '', o.side)),
    el('div', `dlg-art${mock && picture ? '' : ' one'}`, mock, picture),
  );
  const dlg = el('dialog', 'dlg', panel);
  dlg.id = id;
  dlg.setAttribute('aria-labelledby', title.id);
  if (mock) dlg.addEventListener('first', () => { mock.append(...o.art(mock)); fit(mock); }, { once: true });
  return dlg;
}

/* the button on the card opens the dialog; Escape, the cross and a click outside close it */
export function opens(button, card, dlg) {
  const panel = $('.dlg-panel', dlg);
  const from = () => {
    const c = card.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    return `inset(${Math.max(0, c.top - p.top)}px ${Math.max(0, p.right - c.right)}px ${Math.max(0, p.bottom - c.bottom)}px ${Math.max(0, c.left - p.left)}px round 8px)`;
  };
  const shift = () => {
    const c = card.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    return `translate(${(c.left + c.width / 2 - (p.left + p.width / 2)) * 0.35}px, ${clamp(c.top + c.height / 2 - (p.top + Math.min(p.height, window.innerHeight) / 2), -260, 260) * 0.35}px)`;
  };
  const open = () => {
    dlg.dispatchEvent(new Event('first'));
    dlg.showModal();
    document.documentElement.classList.add('locked');
    dlg.scrollTop = 0;
    if (still) return;
    const e = 'cubic-bezier(.165,.84,.44,1)';
    panel.animate(
      [
        { clipPath: from(), transform: shift(), opacity: 0.2 },
        { opacity: 1, offset: 0.3 },
        { clipPath: 'inset(0 0 0 0 round 10px)', transform: 'none', opacity: 1 },
      ],
      { duration: 620, easing: e },
    );
    dlg.animate([{ '--veil': 0 }, { '--veil': 1 }], { duration: 400, easing: 'ease-out' });
    $$('.dlg-rise', dlg).forEach((n, i) => n.animate(
      [
        { transform: 'translateY(34px)', opacity: 0.0 },
        { transform: 'none', opacity: 1 },
      ],
      {
        duration: 620, delay: 90 + i * 70, easing: e, fill: 'backwards',
      },
    ));
  };
  const close = () => {
    const end = () => {
      dlg.close();
      document.documentElement.classList.remove('locked');
      button.focus({ preventScroll: true });
    };
    if (still) {
      end();
      return;
    }
    const a = panel.animate(
      [
        { clipPath: 'inset(0 0 0 0 round 10px)', opacity: 1 },
        { clipPath: from(), transform: shift(), opacity: 0 },
      ],
      { duration: 300, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' },
    );
    a.onfinish = () => {
      end();
      a.cancel();
    };
  };
  button.addEventListener('click', open);
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) close();
  });
}
