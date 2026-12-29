/* The drawn sentence is the headline of a drawn website, in a frame that hangs a little crooked.
   It swings when it is pushed, and it does nothing else. */
import {
  el, html, loop, still,
} from '../../scripts/dom.js';

const REST = -0.032; /* radians: never quite straight */

export default function frame({ box, drawn, plate }) {
  const art = html(`<div class="st-hang"><svg class="st-wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 50 0l50 100" vector-effect="non-scaling-stroke"/></svg><div class="st-frame"><div class="st-mat">
    <div class="st-nav" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="st-copy"><svg class="st-btn" viewBox="0 0 124 40" aria-hidden="true"><path d="M3 4.500Q60 1.500 121 3.500 123 20 120.500 37 62 39 3.500 36.500 1 20 3 4.500zM36 20.500q26-2.500 52 0"/></svg></div>
    <svg class="st-pic" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 3Q100 0 198 2.500 200 100 197.500 197 100 200 3 198 0 100 2 3zM2 3Q98 104 197.500 197M198 2.500Q104 98 3 198"/></svg>
  </div></div></div>`);
  art.querySelector('.st-copy').prepend(drawn);
  if (plate) {
    plate.className = 'st-plate';
    art.querySelector('.st-frame').append(plate);
  }
  box.prepend(el('div', 'st-wall', art, el('i', 'st-nail')));

  let a = REST;
  let v = 0;
  const turn = () => { art.style.rotate = `${a.toFixed(4)}rad`; };
  turn();
  if (still) return;
  const pivot = () => {
    const r = art.parentElement.getBoundingClientRect();
    return [r.left + r.width / 2, r.top];
  };
  let held = null;
  let seen = false;
  const angle = (e) => {
    const [x, y] = pivot();
    return Math.atan2(x - e.clientX, Math.max(40, e.clientY - y));
  };
  art.addEventListener('pointermove', (e) => {
    if (!held && e.pointerType !== 'touch') v -= Math.max(-40, Math.min(40, e.movementX)) * 0.0045;
  });
  art.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    held = { off: a - angle(e), to: a };
    art.setPointerCapture(e.pointerId);
    art.classList.add('held');
  });
  art.addEventListener('pointermove', (e) => {
    if (held) held.to = Math.max(-0.3, Math.min(0.3, held.off + angle(e)));
  });
  ['pointerup', 'pointercancel'].forEach((n) => art.addEventListener(n, () => {
    held = null;
    art.classList.remove('held');
  }));
  loop(art, (_, dt) => {
    if (!seen && art.getBoundingClientRect().top < window.innerHeight * 0.55) {
      seen = true;
      v += 0.62;
    }
    if (held) {
      const was = a;
      a += (held.to - a) * (1 - Math.exp(-dt * 18));
      v = (a - was) / dt;
    } else {
      v += (-(a - REST) * 17 - v * 1.15) * dt;
      a += v * dt;
    }
    turn();
  });
}
