/* eslint-disable */
/*
 * stage — the hero story ("collapse", squares). Ported from the approved prototype
 * (stardust/prototypes/index-C-proposed.html, stardust/.work/variant-C/parts/story-squares.js); the
 * drawing, the beats and the fit rule are verbatim. One 2D canvas behind the hero copy and the demo:
 *   dust (squares + hairline page fragments, palette colours) on a two-armed spiral around the star,
 *   an old page built from the mark's own square on a fixed module, exactly where the demo window sits,
 *   under a flat void veil, with the lede and seed line set on it;
 *   the statement fades and the veil lifts, the squares come loose, stream inward, warm to gold and feed
 *   the star (the mark, flat gold squares); the same squares go back out as the demo window, the real demo
 *   takes over and the lede and seed line return beside the headline.
 * Scroll position is the only clock for the story: progress = how far the pinned stage has travelled.
 * Short viewports: the stage compresses to fit; when it cannot, and with reduced motion or under 760px:
 * no pin, the finished hero, one still frame of dust. Decorative only: renders no text.
 *
 * EDS port (the only changes): a module with one export instead of an inline script; `hero` is the
 * section and the stage is the block (blocks/stage/stage.js builds the prototype's hero DOM); the header
 * is the <header> host; `hooks.open()` / `hooks.close()` bracket every measurement so the demo's mocks
 * are all mounted and its stage area unlocked while the story measures it (PSI hardening, stage.js);
 * `story:off` is sent whenever a layout ends without a story (the demo is built before the first
 * layout, so it cannot read its outcome from a class); the demo's box is observed,
 * so a late font or lock re-measures; a stage that left the document (Experience Workspace re-renders
 * the body) stops its loop. The fork lines of "Two ways in." are drawn by blocks/doors/doors.js.
 */
export default function mountStory(hero, hooks = {}) {
  const root = document.documentElement;
  const stage = hero && hero.querySelector('.story-stage');
  if (!stage) return;
  const open = hooks.open || (() => {}); const close = hooks.close || (() => {});
  const canvas = stage.querySelector('.story-canvas');
  const demo = stage.querySelector('.demo');
  const copy = stage.querySelector('.story-copy');
  const say = stage.querySelector('.story-say'); // lede + seed line: one element, two places
  const header = document.querySelector('body > header');
  const sayRest = () => { say.classList.remove('is-over'); ['--say-o', '--say-x', '--say-y', '--say-fs', '--say-dy'].forEach((n) => say.style.removeProperty(n)); copy.style.minHeight = ''; };
  const giveUp = () => { root.classList.remove('story-on'); hero.style.height = ''; ['--fit-body', '--fit-pad-t', '--fit-pad-b', '--fit-gap', '--fit-k'].forEach((n) => stage.style.removeProperty(n)); stage.style.removeProperty('--demo-o'); stage.classList.add('is-landed'); sayRest(); if (demo) demo.dispatchEvent(new Event('story:off')); };
  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) { giveUp(); return; }

  try {
    const reducedMq = matchMedia('(prefers-reduced-motion: reduce)');
    const cs = getComputedStyle(root);
    const tok = (n) => cs.getPropertyValue(n).trim();
    const col = {};
    ['void', 'umbra', 'penumbra', 'rule', 'steel', 'steel-light', 'gold', 'halo', 'ion', 'violet', 'ember', 'dust', 'ash', 'starlight'].forEach((n) => { col[n] = tok('--color-' + n); });
    const LEN = parseFloat(tok('--story-length')) || 3;
    const SWIRL = parseFloat(tok('--story-swirl')) || 1.9;

    const clamp = (v) => Math.min(1, Math.max(0, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const smooth = (t) => t * t * (3 - 2 * t);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const lerp = (a, b, t) => a + (b - a) * t;
    const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    // colours as [r,g,b], and a quantised mix (cached) so thousands of squares can change colour per frame
    const rgbOf = (() => { const m = new Map(); return (c) => { let v = m.get(c); if (!v) { v = c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number); m.set(c, v); } return v; }; })();
    const mixQ = (() => { const m = new Map(); return (a, b, t) => { const s = Math.round(clamp(t) * 16); if (s === 0) return a; if (s === 16) return b; const k = a + '|' + b + '|' + s; let v = m.get(k); if (!v) { const A = rgbOf(a); const B = rgbOf(b); v = 'rgb(' + A.map((x, i) => Math.round(x + (B[i] - x) * s / 16)).join(',') + ')'; m.set(k, v); } return v; }; })();

    // ---------- the beats, as fractions of the pinned travel
    const T = {
      sayOut: [0.02, 0.072], // the statement on the old page fades
      lift: [0.05, 0.1], // the veil lifts: the squares come up to full strength before anything moves
      loose: 0.108, // the first square comes loose (edges first)
      fall: [0.15, 0.21, 0.18], // start, spread by depth, duration: last square arrives at 0.54
      star: [0.34, 0.555],
      mid: 0.57, // before: the way in; after: the way out
      out: [0.585, 0.115, 0.2], // start, spread by distance, duration: last square lands by 0.912
      mark: [0.64, 0.87], // the star travels into the address bar's mark
      demo: [0.875, 0.95], // the real demo takes over
      sayIn: [0.885, 0.95], // the lede and seed line return beside the headline
      land: 0.9, unland: 0.86,
    };

    const VEIL = 0.80; // the flat void veil over the old page at rest, as an alpha: squares show at 20% of their strength
    let W = 0; let H = 0; let dpr = 1; let on = false;
    let R = { x: 0, y: 0, w: 0, h: 0 }; let C = { x: 0, y: 0 }; let CP = null; let S = 120;
    let markTo = { x: 0, y: 0, s: 12 };
    let cells = []; let cellSq = 12; let dust = [];

    // box of an element in stage coordinates, from layout offsets (immune to transforms and running animations)
    const off = (el) => { let x = 0; let y = 0; let n = el; while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    const textW = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    // a text element as a bar: where its text sits, as wide as its text
    const textLine = (el) => {
      const o = off(el); if (!o.w || !o.h) return null;
      const s = getComputedStyle(el); const fs = parseFloat(s.fontSize); const pl = parseFloat(s.paddingLeft) || 0; const pt = parseFloat(s.paddingTop) || 0; const pb = parseFloat(s.paddingBottom) || 0;
      const th = Math.max(4, Math.round(fs * 0.42)); const w = Math.min(o.w - pl, textW(el));
      if (w < 2) return null;
      return { x: o.x + pl, y: o.y + pt + (o.h - pt - pb - th) / 2, w, h: th, c: s.color };
    };

    // ---------- the page made of squares, and the demo window in the same module
    function buildCells() {
      const q = (s) => demo.querySelector(s); const qa = (s) => [...demo.querySelectorAll(s)];
      const m = Math.max(8, Math.round(R.w / 76)); const cols = Math.floor(R.w / m); const rows = Math.floor(R.h / m);
      const ox = Math.round(R.x + (R.w - cols * m) / 2); const oy = Math.round(R.y + (R.h - rows * m) / 2);
      cellSq = m - 2;

      // the old page as opacity steps of one grey: ground, nav, image, headline, text, cards
      const A = new Float32Array(cols * rows).fill(0.09);
      const put = (u0, v0, u1, v1, a) => { const c0 = Math.round(u0 * cols); const c1 = Math.max(c0 + 1, Math.round(u1 * cols)); const r0 = Math.round(v0 * rows); const r1 = Math.max(r0 + 1, Math.round(v1 * rows)); for (let r = r0; r < Math.min(rows, r1); r += 1) for (let c = c0; c < Math.min(cols, c1); c += 1) A[r * cols + c] = a; };
      const row = (u0, r, u1, a) => { if (r < 0 || r >= rows) return; const c0 = Math.round(u0 * cols); const c1 = Math.round(u1 * cols); for (let c = c0; c < c1; c += 1) A[r * cols + c] = a; };
      const R0 = (v) => Math.round(v * rows);
      put(0, 0, 1, 3 / rows, 0.2); row(0.03, 1, 0.11, 0.9); for (let i = 0; i < 5; i += 1) row(0.42 + i * 0.09, 1, 0.42 + i * 0.09 + 0.055, 0.5); row(0.9, 1, 0.97, 0.75);
      const im0 = R0(0.135); const im1 = R0(0.5); // the old page's hero image
      put(0.03, 0.135, 0.97, 0.5, 0.26); put(0.03, 0.4, 0.97, 0.5, 0.36);
      { const c0 = Math.round(0.82 * cols); const r0 = R0(0.19); for (let r = r0; r < r0 + 5; r += 1) for (let c = c0; c < c0 + 5; c += 1) A[r * cols + c] = 0.55; }
      const hr = R0(0.56); row(0.03, hr, 0.5, 0.92); row(0.03, hr + 1, 0.5, 0.92); row(0.03, hr + 3, 0.36, 0.92); row(0.03, hr + 4, 0.36, 0.92);
      [0.97, 0.9, 0.95, 0.8].forEach((e, i) => row(0.6, hr + i * 2, e, 0.42));
      row(0.03, hr + 6, 0.12, 0.7); row(0.14, hr + 6, 0.23, 0.3);
      const cr = R0(0.79);
      for (let i = 0; i < 3; i += 1) { const u = 0.03 + i * 0.32; put(u, cr / rows, u + 0.3, (cr + 4) / rows, 0.3); row(u, cr + 5, u + 0.2, 0.5); row(u, cr + 6, u + 0.13, 0.34); }

      // the statement: lede and seed line set on the old page, which lies under a flat void veil (every square at
      // 1 - VEIL of its strength). The text sits over the old page's hero image, two cells in from its left edge.
      say.classList.add('is-over');
      say.style.setProperty('--say-fs', Math.max(18, Math.round(m * 3.6)) + 'px');
      const sh = say.offsetHeight;
      const k = off(copy);
      say.style.setProperty('--say-x', (ox + (Math.round(0.03 * cols) + 2) * m - k.x) + 'px');
      say.style.setProperty('--say-y', (oy + im0 * m + Math.round(((im1 - im0) * m - sh) / 2) - k.y) + 'px');

      // the demo window, measured, in the same module: surface, edge, bar, step list, address field, swatches, type, text
      const st = q('.dstage-extract');
      const bar = off(q('.browser-bar')); const panel = off(q('.dnav-list')); const addr = off(q('.addr'));
      markTo = { x: addr.x + 12 + 6, y: addr.y + addr.h / 2, s: 12 };
      const NC = new Array(cols * rows).fill(col.penumbra); const NA = new Float32Array(cols * rows).fill(0.55);
      const inC = (x) => Math.floor((x - ox) / m); const inR = (y) => Math.floor((y - oy) / m);
      const area = (r, c, a) => { for (let r2 = Math.max(0, inR(r.y + m * 0.5)); r2 <= Math.min(rows - 1, inR(r.y + r.h - m * 0.5)); r2 += 1) for (let c2 = Math.max(0, inC(r.x + m * 0.5)); c2 <= Math.min(cols - 1, inC(r.x + r.w - m * 0.5)); c2 += 1) { NC[r2 * cols + c2] = c; NA[r2 * cols + c2] = a; } };
      const strip = (r, c, a) => { const r2 = inR(r.y + r.h / 2); if (r2 < 0 || r2 >= rows) return; for (let c2 = Math.max(0, inC(r.x)); c2 <= Math.min(cols - 1, inC(r.x + r.w - 1)); c2 += 1) { NC[r2 * cols + c2] = c; NA[r2 * cols + c2] = a; } };
      for (let i = 0; i < cols * rows; i += 1) { const r = Math.floor(i / cols); const c = i % cols; if (r <= inR(bar.y + bar.h - 1) || c <= inC(panel.x + panel.w - 1)) { NC[i] = col.steel; NA[i] = 0.38; } if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) { NC[i] = col['steel-light']; NA[i] = 0.7; } }
      area(addr, col['steel-light'], 0.8);
      st.querySelectorAll('.swatches i').forEach((el) => area(off(el), getComputedStyle(el).backgroundColor, 1));
      const aa = st.querySelector('.aa'); if (aa) area(off(aa), getComputedStyle(aa).color, 0.95);
      st.querySelectorAll('.rows i').forEach((el) => strip(off(el), col['steel-light'], 0.7));
      const wb = st.querySelector('.win-bar'); if (wb) { const o = off(wb); strip({ x: o.x, y: o.y + o.h - 1, w: o.w, h: 1 }, col['steel-light'], 0.7); }
      [...qa('.dnav-grp'), ...qa('.dnav-t'), ...qa('.dnav-s'), ...st.querySelectorAll('.win-url, .win-end, .mock-label, .chip')].forEach((el) => { const l = textLine(el); if (l) strip(l, l.c, 0.8); });

      const rnd = rng(8862); const maxR = Math.hypot(R.w, R.h) / 2; const maxE = Math.min(cols, rows) / 2;
      cells = [];
      for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
        const x = ox + c * m + 1; const y = oy + r * m + 1; const dx = x + cellSq / 2 - C.x; const dy = y + cellSq / 2 - C.y; const r0 = Math.hypot(dx, dy);
        const edge = Math.min(1, Math.min(c, r, cols - 1 - c, rows - 1 - r) / maxE);
        cells.push({ x, y, a: A[r * cols + c], nc: NC[r * cols + c], na: NA[r * cols + c], r0, th0: Math.atan2(dy, dx), edge: clamp(edge + (rnd() - 0.5) * 0.16), s2: T.out[0] + T.out[1] * (r0 / maxR) + rnd() * 0.012, jx: (rnd() - 0.5) * 9, jy: (rnd() - 0.5) * 9 });
      }
    }

    function buildDust() {
      const rnd = rng(734513);
      const D = Math.hypot(W, H) / 2;
      const n = Math.round(Math.min(1300, Math.max(260, (W * H) / 1250)));
      const tints = [[col.starlight, 0.34], [col.gold, 0.56], [col.ion, 0.72], [col.violet, 0.88], [col.ember, 1]];
      dust = [];
      for (let i = 0; i < n; i += 1) {
        const t = rnd(); const rr = 0.09 + 0.98 * Math.pow(t, 0.85);
        const arm = i % 2; const loose = rnd() < 0.28;
        const th = loose ? rnd() * Math.PI * 2 : arm * Math.PI + 2.6 * Math.log(1 + rr * 5) + (rnd() - 0.5) * (0.5 + rr * 0.9);
        const pick = rnd(); const c = tints.find((x) => pick <= x[1])[0];
        const big = rnd() < 0.2;
        const frag = i % 21 === 7 && rr > 0.22;
        dust.push({ r: rr * D, th, c: frag && c === col.starlight ? col.dust : c, a: c === col.starlight ? 0.22 + rnd() * 0.4 : 0.38 + rnd() * 0.5, s: big ? 2.5 + Math.round(rnd() * 1.5) : 1 + Math.round(rnd()), frag, fw: 14 + Math.round(rnd() * 20), fh: 9 + Math.round(rnd() * 11), ft: Math.floor(rnd() * 3), rot: (rnd() - 0.5) * 0.9 });
      }
    }

    // short viewports: the pinned stage gives up room in a fixed order (paddings, gap, demo body, step-list density)
    // until all of it is visible under the header. Below MIN_H, or if it still does not fit: no story.
    const MIN_H = 660;
    const FIT = ['--fit-pad-t', '--fit-pad-b', '--fit-gap', '--fit-body', '--fit-k'];
    function fits() {
      FIT.forEach((n) => stage.style.removeProperty(n));
      if (innerHeight < MIN_H) return false;
      const avail = innerHeight - navH();
      const natural = () => { stage.style.minHeight = '0px'; const h = stage.offsetHeight; stage.style.minHeight = ''; return h; };
      const px = (n, from, to) => { const over = natural() - avail; if (over > 0) stage.style.setProperty(n, Math.max(to, from - Math.ceil(over)) + 'px'); return over > 0; };
      if (!px('--fit-pad-t', 40, 14) || !px('--fit-pad-b', 48, 16) || !px('--fit-gap', 40, 18) || !px('--fit-body', 480, 340)) return true;
      if (natural() <= avail) return true;
      stage.style.setProperty('--fit-body', '340px'); // from here the demo is as tall as its content, and the content tightens
      let k = 0;
      for (let i = 0; i < 6 && k < 1; i += 1) { const over = natural() - avail; if (over <= 0) return true; k = Math.min(1, k + over / 80); stage.style.setProperty('--fit-k', k.toFixed(3)); }
      return natural() <= avail + 0.5;
    }

    let boxW = -1; let boxH = -1;
    function layout() {
      if (!stage.isConnected) return;
      open(); // every mock mounted, the demo's stage area unlocked: natural sizes from here to close()
      const base = !reducedMq.matches && innerWidth >= 760;
      root.classList.toggle('story-on', base);
      hero.style.height = ''; sayRest();
      const want = base && fits(); // the whole stage must be visible while pinned, or there is no story
      if (!want) FIT.forEach((n) => stage.style.removeProperty(n));
      on = want;
      root.classList.toggle('story-on', on);
      if (on) {
        copy.style.minHeight = copy.offsetHeight + 'px'; // the row keeps the room the lede needs when it comes back
        hero.style.height = Math.round(stage.offsetHeight + LEN * innerHeight) + 'px';
      } else { stage.style.removeProperty('--demo-o'); stage.classList.add('is-landed'); demo.dispatchEvent(new Event('story:off')); }
      W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      R = off(demo); C = { x: R.x + R.w / 2, y: R.y + R.h / 2 };
      S = Math.round(Math.min(R.h * 0.36, R.w * 0.3, 200) / 32) * 32;
      const c = off(copy); CP = { x: c.x - 4, y: c.y - 14, w: c.w + 8, h: c.h + 18 };
      buildDust();
      if (on) buildCells(); else cells = [];
      close();
      boxW = demo.offsetWidth; boxH = demo.offsetHeight;
      cur = -1; sayOver = null; lastSay = -1; kick();
    }

    // ---------- drawing
    function drawCells(p) {
      const sq = cellSq; const veil = 1 - VEIL * (1 - smooth(seg(p, T.lift[0], T.lift[1])));
      for (let i = 0; i < cells.length; i += 1) {
        const c = cells[i];
        if (p < T.mid) {
          const s0 = T.fall[0] + T.fall[1] * c.edge; const u = seg(p, s0, s0 + T.fall[2]); if (u >= 1) continue;
          const bj = smooth(seg(p, T.loose + 0.07 * c.edge, T.loose + 0.045 + 0.07 * c.edge)); // come loose: the edges first
          if (bj <= 0) { ctx.globalAlpha = c.a * veil; ctx.fillStyle = col.dust; ctx.fillRect(c.x, c.y, sq, sq); continue; } // at rest, on the module, under the veil until it lifts
          const rad = c.r0 * (1 - Math.pow(u, 2.2)); const th = c.th0 + SWIRL * Math.pow(u, 1.9); const k = smooth(u); const s = lerp(sq, 4, k); const j = bj * (1 - k);
          ctx.globalAlpha = lerp(c.a, 0.95, smooth(seg(u, 0, 0.5))) * (1 - seg(u, 0.9, 1));
          ctx.fillStyle = mixQ(col.dust, col.gold, smooth(seg(u, 0.2, 0.8))); // warm from grey to gold on the way in
          ctx.fillRect(C.x + rad * Math.cos(th) + c.jx * j - s / 2, C.y + rad * Math.sin(th) + c.jy * j - s / 2, s, s);
        } else {
          const v = seg(p, c.s2, c.s2 + T.out[2]); if (v <= 0) continue;
          if (v >= 1) { ctx.globalAlpha = c.na; ctx.fillStyle = c.nc; ctx.fillRect(c.x, c.y, sq, sq); continue; }
          const e = easeOut(v); const th = c.th0 - SWIRL * Math.pow(1 - e, 1.15); const s = lerp(4, sq, smooth(e));
          ctx.globalAlpha = lerp(0.95, c.na, e) * seg(v, 0, 0.1);
          ctx.fillStyle = mixQ(col.gold, c.nc, smooth(seg(e, 0.3, 0.9)));
          ctx.fillRect(C.x + c.r0 * e * Math.cos(th) - s / 2, C.y + c.r0 * e * Math.sin(th) - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    }

    // the mark: [x, y, size, tone] on its 32-unit grid; core first, then the inner and outer rays
    const MARK = [[13, 13, 6, 'halo', 1], [14, 8, 4, 'gold', 0.7], [20, 14, 4, 'gold', 0.7], [14, 20, 4, 'gold', 0.7], [8, 14, 4, 'gold', 0.7], [14, 2, 4, 'gold', 1], [26, 14, 4, 'gold', 1], [14, 26, 4, 'gold', 1], [2, 14, 4, 'gold', 1]];
    function starPresence(p) { return seg(p, T.star[0], T.star[0] + 0.07) * (1 - seg(p, 0.9, 0.96)); }
    function drawStar(p) {
      const born = seg(p, T.star[0], T.star[1]); if (born <= 0 || p >= 0.96) return;
      const out = smooth(seg(p, T.mark[0], T.mark[1]));
      const size = lerp(S, markTo.s, out); const cx = lerp(C.x, markTo.x, out); const cy = lerp(C.y, markTo.y, out);
      const un = size / 32; const fade = 1 - seg(p, 0.9, 0.96);
      MARK.forEach((m, i) => {
        const t = smooth(seg(born, (i / MARK.length) * 0.78, (i / MARK.length) * 0.78 + 0.22)); if (t <= 0) return;
        const sz = m[2] * un * (0.4 + 0.6 * t);
        const mx = cx + (m[0] + m[2] / 2 - 16) * un; const my = cy + (m[1] + m[2] / 2 - 16) * un;
        ctx.globalAlpha = t * m[4] * fade; ctx.fillStyle = col[m[3]];
        ctx.fillRect(Math.round(mx - sz / 2), Math.round(my - sz / 2), Math.round(sz), Math.round(sz));
      });
      ctx.globalAlpha = 1;
    }

    function drawDust(p, time) {
      // the pull: dust tightens and brightens toward the star beat, then relaxes to where it started
      const g = on ? smooth(seg(p, 0.12, 0.5)) * (1 - smooth(seg(p, 0.6, 0.93))) : 0;
      const turn = (on ? p * 1.15 : 0) + time * 0.012; // idle drift of the dust, with no scroll (was 0.004: barely moving)
      const D = Math.hypot(W, H) / 2; const clear = S * 0.72 * starPresence(p);
      const base = on ? 0.8 + 0.2 * g : 0.8; // resting strength of the dust (was 0.5: too faint)
      const hold = on ? smooth(seg(p, T.loose, T.loose + 0.13)) : 1; // nothing drifts over the old page while it is whole
      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i]; const f = d.r / D;
        const r2 = d.r * (1 - g * 0.42 * (1 - f * 0.55));
        if (r2 < clear) continue;
        const th = d.th + turn / (0.35 + f);
        const x = C.x + r2 * Math.cos(th) * 1.28; const y = C.y + r2 * Math.sin(th) * 0.8;
        if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
        let a = d.a * base;
        if (hold < 1 && x > R.x - 6 && x < R.x + R.w + 6 && y > R.y - 6 && y < R.y + R.h + 6) { if (hold <= 0) continue; a *= hold; }
        ctx.globalAlpha = a;
        if (d.frag) {
          ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(d.rot + turn * 0.3);
          ctx.globalAlpha = Math.min(1, a * 0.95); ctx.strokeStyle = d.c; ctx.lineWidth = 1; ctx.strokeRect(-d.fw / 2 + 0.5, -d.fh / 2 + 0.5, d.fw, d.fh);
          ctx.beginPath();
          if (d.ft === 0) { ctx.moveTo(-d.fw / 2, -d.fh / 2 + 3.5); ctx.lineTo(d.fw / 2, -d.fh / 2 + 3.5); } else if (d.ft === 1) { ctx.moveTo(-d.fw / 2, -d.fh / 2); ctx.lineTo(d.fw / 2, d.fh / 2); ctx.moveTo(d.fw / 2, -d.fh / 2); ctx.lineTo(-d.fw / 2, d.fh / 2); } else { ctx.moveTo(-d.fw / 2 + 4, 0.5); ctx.lineTo(d.fw / 2 - 4, 0.5); }
          ctx.stroke(); ctx.restore();
        } else {
          ctx.fillStyle = d.c; ctx.fillRect(Math.round(x), Math.round(y), d.s, d.s);
        }
      }
      ctx.globalAlpha = 1;
    }

    // the void scrim: nothing, dust or square, shows behind the headline row
    function scrim() {
      if (!CP) return;
      const F = 44; const x0 = CP.x; const y0 = CP.y; const x1 = CP.x + CP.w; const y1 = CP.y + CP.h;
      ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1;
      ctx.fillStyle = '#000'; ctx.fillRect(x0, y0, CP.w, CP.h);
      const band = (gx0, gy0, gx1, gy1, x, y, w, h) => { const g = ctx.createLinearGradient(gx0, gy0, gx1, gy1); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };
      band(0, y1, 0, y1 + F, x0, y1, CP.w, F); band(0, y0, 0, y0 - F, x0, y0 - F, CP.w, F);
      band(x0, 0, x0 - F, 0, x0 - F, y0, F, CP.h); band(x1, 0, x1 + F, 0, x1, y0, F, CP.h);
      ctx.restore();
    }

    function draw(p, time) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawDust(p, time);
      if (on) { drawCells(p); drawStar(p); }
      scrim();
    }

    // ---------- the clock: scroll position, eased a little so a notched wheel does not stutter
    let cur = -1; let raf = 0; let visible = true; let landed = false; let lastO = -1; let sayOver = null; let lastSay = -1; const t0 = performance.now();
    const navH = () => (header ? header.offsetHeight : 57);
    const progress = () => { const span = hero.offsetHeight - stage.offsetHeight; return span > 0 ? clamp((navH() - hero.getBoundingClientRect().top) / span) : 1; };
    function frame(now) {
      raf = 0;
      if (!stage.isConnected) return;
      const target = on ? progress() : 1;
      // ease toward the scroll position; a jump (an anchor link, End, a dragged scrollbar) is taken at once, never played through
      const gap = Math.abs(target - cur);
      cur = cur < 0 || gap < 0.0005 || gap > 0.2 ? target : cur + (target - cur) * 0.22;
      draw(cur, on ? (now - t0) / 1000 : 0);
      if (on) {
        const o = Math.round(smooth(seg(cur, T.demo[0], T.demo[1])) * 1000) / 1000;
        if (o !== lastO) { lastO = o; stage.style.setProperty('--demo-o', o); }
        // the lede and seed line: on the old page until it starts to go, beside the headline once the demo lands; it changes place while invisible
        const over = cur < 0.5; if (over !== sayOver) { sayOver = over; say.classList.toggle('is-over', over); }
        const so = Math.round((over ? 1 - smooth(seg(cur, T.sayOut[0], T.sayOut[1])) : smooth(seg(cur, T.sayIn[0], T.sayIn[1]))) * 1000) / 1000;
        if (so !== lastSay) { lastSay = so; say.style.setProperty('--say-o', so); say.style.setProperty('--say-dy', (over ? -8 * (1 - so) : 0).toFixed(1) + 'px'); }
        if (!landed && cur >= T.land) { landed = true; stage.classList.add('is-landed'); demo.dispatchEvent(new Event('story:land')); } else if (landed && cur < T.unland) { landed = false; stage.classList.remove('is-landed'); demo.dispatchEvent(new Event('story:lift')); }
        if (visible && !document.hidden) raf = requestAnimationFrame(frame); // the dust keeps a slow drift while the stage is on screen
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }).observe(stage);
    addEventListener('scroll', kick, { passive: true });
    document.addEventListener('visibilitychange', kick);
    let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { landed = false; lastO = -1; stage.classList.remove('is-landed'); layout(); }, 80); }, { passive: true });
    if (reducedMq.addEventListener) reducedMq.addEventListener('change', layout);
    addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    // the demo's box changed without a resize (the brand font arrived, the stage area was locked): measure again
    if ('ResizeObserver' in window) { let ro = 0; new ResizeObserver(() => { if (demo.offsetWidth === boxW && demo.offsetHeight === boxH) return; clearTimeout(ro); ro = setTimeout(() => { if (demo.offsetWidth !== boxW || demo.offsetHeight !== boxH) layout(); }, 60); }).observe(demo); }
    // keyboard: focus entering the demo before it has landed takes the reader to the end of the story
    demo.addEventListener('focusin', () => { if (on && !landed) scrollTo({ top: hero.offsetTop + hero.offsetHeight - stage.offsetHeight - navH() + 1, behavior: 'instant' }); });
    layout();
  } catch (err) {
    giveUp();
    throw err;
  }

}
