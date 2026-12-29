/* The drawn sentence is made of cuttings, each word from another page. They can be moved and
   thrown; the sentence under them stays where it is. Once out of sight they go back in order. */
import {
  $$, clamp, el, esc, html, loop, still,
} from '../../scripts/dom.js';
import { loadShopStyles } from '../../scripts/shop.js';

/* how each one lies: degrees, and how far from the line, in hundredths of the type size */
const LIE = [[-4, 0], [3, 10], [-2, -6], [2.5, 4], [-6, 12], [3, -2]];

export default function cuttings(box, drawn) {
  loadShopStyles(); /* its serif */
  const words = drawn.textContent.trim().split(' ');
  drawn.replaceChildren(
    el('span', 'vh', words.join(' ')),
    ...words.map((w, i) => html(`<span class="cu cu-${(i % 6) + 1}" aria-hidden="true"><span>${esc(w)}</span></span>`)),
  );
  const bits = $$('.cu', drawn).map((n, i) => {
    const [r, y] = LIE[i % LIE.length];
    n.style.top = `${y / 100}em`;
    return {
      n, r, x: 0, y: 0, vx: 0, vy: 0, w: 0, rest: true,
    };
  });
  const put = (b) => {
    b.n.style.translate = `${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`;
    b.n.style.rotate = `${b.r.toFixed(2)}deg`;
  };
  bits.forEach(put);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) return;
    bits.forEach((b, i) => {
      [b.r] = LIE[i % LIE.length];
      Object.assign(b, {
        x: 0, y: 0, vx: 0, vy: 0, w: 0, rest: true,
      });
      b.n.style.zIndex = '';
      put(b);
    });
  }).observe(box);
  let top = 1;
  const room = box.closest('.section');
  bits.forEach((b) => {
    let last = null;
    b.n.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      e.preventDefault();
      b.n.setPointerCapture(e.pointerId);
      top += 1;
      b.n.style.zIndex = top;
      b.n.classList.add('held');
      last = [e.clientX, e.clientY, e.timeStamp];
      b.rest = true;
      b.vx = 0;
      b.vy = 0;
    });
    b.n.addEventListener('pointermove', (e) => {
      if (!last) return;
      const dx = e.clientX - last[0];
      const dy = e.clientY - last[1];
      const dt = Math.max(8, e.timeStamp - last[2]) / 1000;
      b.x += dx;
      b.y += dy;
      b.vx += (dx / dt - b.vx) * 0.4;
      b.vy += (dy / dt - b.vy) * 0.4;
      b.r += dx * 0.02;
      last = [e.clientX, e.clientY, e.timeStamp];
      put(b);
    });
    const drop = () => {
      if (!last) return;
      last = null;
      b.n.classList.remove('held');
      b.rest = still;
      b.w = clamp(b.vx * 0.03, -60, 60);
    };
    b.n.addEventListener('pointerup', drop);
    b.n.addEventListener('pointercancel', drop);
  });
  loop(box, (_, dt) => {
    const live = bits.filter((b) => !b.rest);
    if (!live.length) return;
    const wall = room.getBoundingClientRect();
    live.forEach((b) => {
      const f = Math.exp(-dt * 3.4);
      b.vx *= f;
      b.vy *= f;
      b.w *= f;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r += b.w * dt;
      put(b);
      const q = b.n.getBoundingClientRect();
      if ((q.left < wall.left && b.vx < 0) || (q.right > wall.right && b.vx > 0)) b.vx *= -0.6;
      if ((q.top < wall.top && b.vy < 0) || (q.bottom > wall.bottom && b.vy > 0)) b.vy *= -0.6;
      b.rest = Math.hypot(b.vx, b.vy) < 3;
    });
  });
}
