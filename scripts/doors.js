/* The ways out to the canvas while the page is edited: one button on each section, at its top right
   corner, and one for the whole page beside the switch. A section shows its own when the pointer
   is on it; on touch they are all there. */
import { el } from './dom.js';
import { isGold } from './page-parts.js';

const door = (words, name, act) => {
  const b = el('button', 'cv-door', el('i'), words);
  b.type = 'button';
  b.setAttribute('aria-label', `Open ${name} in its canvas`);
  b.onclick = () => act(b);
  return b;
};

export default function doors({ places, step }) {
  const layer = el('div', 'cv-doors');
  const whole = door('Canvas', 'the whole page', (b) => step('page', b));
  whole.classList.add('whole');
  let slots = [];
  const lay = () => {
    const y = document.body.getBoundingClientRect().top;
    slots.forEach(({ p, slot }) => {
      const r = p.el.getBoundingClientRect();
      slot.style.top = `${r.top - y}px`;
      slot.style.height = `${r.height}px`;
      slot.classList.toggle('on-gold', isGold(p.el));
    });
  };
  const watch = new ResizeObserver(lay);
  const point = (e) => {
    const n = e.target.closest?.('main > .section, footer, .cv-slot');
    if (n || !e.target.closest?.('.lv-layer')) {
      slots.forEach(({ p, slot }) => {
        slot.classList.toggle('on', p.el === n || slot === n);
        slot.classList.toggle('on-gold', isGold(p.el));
      });
    }
  };
  return {
    show(button) {
      slots = places().filter((p) => p.key !== 'page').map((p) => ({
        p, slot: el('div', 'cv-slot', door('Open in canvas', p.name, (b) => step(p.key, b))),
      }));
      layer.replaceChildren(...slots.map((s) => s.slot));
      document.body.append(layer);
      button.after(whole);
      slots.forEach(({ p }) => watch.observe(p.el));
      lay();
      document.addEventListener('pointerover', point);
    },
    hide() {
      watch.disconnect();
      document.removeEventListener('pointerover', point);
      layer.remove();
      whole.remove();
    },
  };
}
