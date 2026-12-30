/* What can be selected, shown for a moment: a soft frame comes and goes on each part in view, like
   a wave that starts at the switch. Parts further down have theirs when they first come into
   view, until the visitor selects one: from then on it is understood. */
import { el, still } from './dom.js';

const LASTS = 2100;
const SPREAD = 0.75; /* ms of delay for each px from where the wave starts */
const TOP = 72; /* the header lies over what is above */

export default function glow({
  list, name, night, skip,
}) {
  const layer = el('div', 'lv-glow');
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  let seen = new WeakSet();
  let from = null;
  let sight = null;

  const one = (n, delay, named) => {
    const r = n.getBoundingClientRect();
    const o = layer.getBoundingClientRect();
    const f = el('i', night(n) ? 'on-night' : '');
    Object.assign(f.style, {
      left: `${r.left - o.left}px`, top: `${r.top - o.top}px`, width: `${r.width}px`, height: `${r.height}px`,
    });
    if (named) {
      const tag = el('span');
      tag.textContent = name(n);
      f.append(tag);
    }
    layer.append(f);
    const show = f.animate([
      { opacity: 0, transform: still ? 'none' : 'scale(1.012)' },
      { opacity: 1, transform: 'none', offset: 0.22 },
      { opacity: 1, transform: 'none', offset: 0.5 },
      { opacity: 0, transform: 'none' },
    ], {
      duration: LASTS, delay, easing: 'ease-in-out', fill: 'backwards',
    });
    show.onfinish = () => f.remove();
    show.oncancel = show.onfinish;
  };

  const wave = (parts) => {
    const fresh = parts.filter((n) => {
      if (seen.has(n) || skip(n)) return false;
      const r = n.getBoundingClientRect();
      return r.width > 8 && r.height > 8 && r.bottom > TOP + 8
        && n.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    });
    fresh.forEach((n) => {
      seen.add(n);
      const r = n.getBoundingClientRect();
      const far = from && !still
        ? Math.hypot(r.left + r.width / 2 - from.x, Math.max(0, r.top - from.y)) : 0;
      /* a part in a part has its frame, not its name: names would lie on each other */
      one(n, Math.min(900, far * SPREAD), !fresh.some((m) => m !== n && m.contains(n)));
    });
  };

  const stop = () => {
    sight?.disconnect();
    sight = null;
    [...layer.children].forEach((f) => f.getAnimations().forEach((a) => {
      /* what is showing goes at once, but not with a jump */
      if (a.currentTime < a.effect.getComputedTiming().delay) a.cancel();
      else a.updatePlaybackRate(3);
    }));
  };

  return {
    stop,
    /* once: only what is in view now */
    start(button, once) {
      stop();
      seen = new WeakSet();
      const b = button.getBoundingClientRect();
      /* behind the closed menu the switch has no place: the wave comes from the top */
      from = b.width ? { x: b.left + b.width / 2, y: b.bottom } : { x: window.innerWidth, y: 0 };
      sight = new IntersectionObserver((all) => {
        wave(all.filter((e) => e.isIntersecting).map((e) => e.target));
        /* after the first wave the parts come in with the scroll: no delay from the switch */
        from = null;
        if (once) sight?.disconnect();
      }, { rootMargin: `-${TOP}px 0px -8% 0px`, threshold: 0.15 });
      list().forEach((n) => sight.observe(n));
    },
  };
}
