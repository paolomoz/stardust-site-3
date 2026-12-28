/* The seed: md5 of a name and today's date picks what a direction leaves open, the way
   /stardust:direct does. */
/* eslint-disable no-bitwise -- md5 is made of them */
import { $, $$, still } from '../../scripts/dom.js';
/* ---------- seed: md5(name + date), the way /stardust:direct picks an open direction ---------- */
const LISTS = {
  decade: '1920s,1930s,1950s,1960s,1970s,1980s,1990s,2000s,2010s,2025-now'.split(','),
  craft:
    'Letterpress,Riso print,Embossed leather,Woodblock poster,Terrazzo,Enamel sign,Ceramic transfer,Cross-stitch sampler,Technical illustration,Field guide,Map engraving,Tailor’s pattern paper,Wood-veneer marquetry,Folded-paper ephemera,Neon bending,Photogram,Plaster cast,Mosaic tile'.split(
      ',',
    ),
  register:
    'Tabloid,Memoir,Field guide,Legal contract,Zine,Broadcast captioning,Railway timetable,Museum didactic,Repair manual,Liturgical program,Supermarket flyer,Real-estate listing,Pharmacy insert,Auction catalogue,Travel agency brochure,Sports scorecard,Hospital discharge paperwork'.split(
      ',',
    ),
  ground: 'cream,stark white,pale gray,saturated,dark,monochrome tint'.split(','),
};
function md5(str) {
  const b = [...new TextEncoder().encode(str)];
  const len = b.length * 8;
  b.push(128);
  while (b.length % 64 !== 56) b.push(0);
  for (let i = 0; i < 8; i += 1) b.push(i < 4 ? (len >>> (8 * i)) & 255 : 0);
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32));
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let o = 0; o < b.length; o += 64) {
    const w = Array.from(
      { length: 16 },
      (_, i) => b[o + i * 4]
        | (b[o + i * 4 + 1] << 8)
        | (b[o + i * 4 + 2] << 16)
        | (b[o + i * 4 + 3] << 24),
    );
    let [A, B, Cc, D] = h;
    for (let i = 0; i < 64; i += 1) {
      let f;
      let g;
      const r = i >> 4;
      if (r === 0) {
        f = (B & Cc) | (~B & D);
        g = i;
      } else if (r === 1) {
        f = (D & B) | (~D & Cc);
        g = (5 * i + 1) % 16;
      } else if (r === 2) {
        f = B ^ Cc ^ D;
        g = (3 * i + 5) % 16;
      } else {
        f = Cc ^ (B | ~D);
        g = (7 * i) % 16;
      }
      f = (f + A + K[i] + w[g]) | 0;
      A = D;
      D = Cc;
      Cc = B;
      const s = S[r * 4 + (i % 4)];
      B = (B + ((f << s) | (f >>> (32 - s)))) | 0;
    }
    h = [h[0] + A, h[1] + B, h[2] + Cc, h[3] + D].map((v) => v | 0);
  }
  return h
    .map((v) => [0, 8, 16, 24].map((s) => ((v >>> s) & 255).toString(16).padStart(2, '0')).join(''))
    .join('');
}
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const roll = (name) => {
  const h = md5(name + today());
  const by = [0, 1, 2, 3].map((i) => parseInt(h.slice(i * 2, i * 2 + 2), 16));
  const keys = ['decade', 'craft', 'register', 'ground'];
  const out = { hash: h, bytes: by.map((b) => b.toString(16).padStart(2, '0')) };
  keys.forEach((k, i) => {
    out[k] = LISTS[k][by[i] % LISTS[k].length];
  });
  return out;
};
/* the form in the mock rolls the seed and writes the cells */
export default function seed(box) {
  const input = $('input', box);
  let timer;
  const show = (spin) => {
    const r = roll(input.value.trim() || 'Example');
    let n = spin && !still ? 9 : 0;
    clearInterval(timer);
    const word = (k) => LISTS[k][Math.floor(Math.random() * LISTS[k].length)];
    const put = (random) => $$('[data-s]', box).forEach((c) => {
      const k = c.dataset.s;
      if (/^\d$/.test(k)) c.textContent = random ? Math.random().toString(16).slice(2, 10) : r.hash.slice(k * 8, k * 8 + 8);
      else if (/^b\d$/.test(k)) c.textContent = r.bytes[k[1]];
      else c.textContent = random ? word(k) : r[k];
    });
    if (!n) {
      put(false);
      return;
    }
    timer = setInterval(() => {
      n -= 1;
      put(n > 0);
      if (n <= 0) clearInterval(timer);
    }, 55);
  };
  $('form', box).addEventListener('submit', (e) => {
    e.preventDefault();
    show(true);
  });
  input.addEventListener('input', () => show(false));
  show(false);
}
