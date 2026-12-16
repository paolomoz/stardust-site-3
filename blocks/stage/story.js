/*
 * The hero story: the previous design's dark opening, handing over to the light page.
 * Ported from the approved prototype (stardust/.work/next/parts/story-next.js); the dust, the old
 * page of squares, the statement, the collapse and the star are variant C's, re-timed. The ending:
 * the headline grows to the size and place it has on the light page; the star ignites; light
 * spreads from it in square steps (the dark layer is cut away cell by cell with clip-path, so the
 * real page shows in every lit cell); the squares that made the star stream out and tile the demo
 * window where it stands; the star settles in its address bar; the tiles give way to the real demo.
 * Scroll position is the only clock: progress = scrollY / (--story-length viewport heights). Two
 * canvases, one rAF loop. Where the story cannot play (reduced motion, under 760px wide, under
 * 660px tall or a dark stage that does not fit, an error) html.story-on is removed and the page
 * is the light page, static.
 *
 * mountStory({ night, fx, track, pin, demo, hooks }): `night` is the dark layer and `fx` the top
 * canvas (both built by the stage block), `track` the hero's section, `pin` the element pinned in
 * it, `demo` the real demo. `hooks.open()` / `hooks.close()` bracket every measurement, so the
 * demo's mocks are all mounted and its stage area unlocked while the story measures.
 */
/* eslint-disable -- the prototype's story script, ported as written (as the previous story module was) */
export default function mountStory({
  night, fx, track, pin, demo, hooks = {},
}) {
  const root = document.documentElement;
  const sotd = pin;
  const stage = night.querySelector('.story-stage');
  const open = hooks.open || (() => {}); const close = hooks.close || (() => {});
  const canvas = stage.querySelector('.story-canvas');
  const ph = stage.querySelector('.demo-ph'); // where the dark demo stood: the old page of squares sits here
  const copy = stage.querySelector('.story-copy');
  const say = stage.querySelector('.story-say'); // lede + seed line, set on the old page
  const head = stage.querySelector('.display');
  const navDark = night.querySelector('.nav');
  const lightH1 = sotd.querySelector('h1');
  const lightMark = demo.querySelector('.addr .mark');
  const off0 = () => root.classList.remove('story-on', 'story-wait');
  const sayRest = () => { say.classList.remove('is-over'); ['--say-o', '--say-x', '--say-y', '--say-fs', '--say-dy'].forEach((n) => say.style.removeProperty(n)); copy.style.minHeight = ''; };
  const FIT = ['--fit-pad-t', '--fit-pad-b', '--fit-gap', '--fit-body', '--fit-k'];
  const unpin = () => { track.style.removeProperty('--travel'); sotd.style.removeProperty('--pin-top'); sotd.style.removeProperty('--demo-o'); night.style.clipPath = ''; head.style.transform = ''; FIT.forEach((n) => stage.style.removeProperty(n)); sayRest(); };
  const giveUp = () => { off0(); unpin(); demo.dispatchEvent(new Event('story:off')); };
  const ctx = canvas.getContext && canvas.getContext('2d');
  const fxc = fx.getContext && fx.getContext('2d');
  if (!ctx || !fxc || !lightH1 || !lightMark) { giveUp(); return; }

  try {
    const reducedMq = matchMedia('(prefers-reduced-motion: reduce)');
    const cs = getComputedStyle(night);
    const tok = (n) => cs.getPropertyValue(n).trim();
    const col = {};
    ['void', 'umbra', 'penumbra', 'rule', 'steel', 'gold', 'halo', 'ion', 'violet', 'ember', 'dust', 'ash', 'starlight', 'starlight-bright'].forEach((n) => { col[n] = tok('--color-' + n) || '#000'; });
    const LEN = parseFloat(tok('--story-length')) || 3;
    const SWIRL = parseFloat(tok('--story-swirl')) || 1.9;

    const clamp = (v) => Math.min(1, Math.max(0, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const smooth = (t) => t * t * (3 - 2 * t);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const lerp = (a, b, t) => a + (b - a) * t;
    const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const rgbOf = (() => { const m = new Map(); return (c) => { let v = m.get(c); if (!v) { v = c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number); m.set(c, v); } return v; }; })();
    const mixQ = (() => { const m = new Map(); return (a, b, t) => { const s = Math.round(clamp(t) * 16); if (s === 0) return a; if (s === 16) return b; const k = a + '|' + b + '|' + s; let v = m.get(k); if (!v) { const A = rgbOf(a); const B = rgbOf(b); v = 'rgb(' + A.map((x, i) => Math.round(x + (B[i] - x) * s / 16)).join(',') + ')'; m.set(k, v); } return v; }; })();

    // ---------- the beats, as fractions of the pinned travel
    const T = {
      sayOut: [0.02, 0.072], // the statement on the old page fades
      lift: [0.05, 0.1], // the veil lifts: the squares come up to full strength before anything moves
      loose: 0.108, // the first square comes loose (edges first)
      fall: [0.15, 0.17, 0.16], // start, spread by depth, duration: last square arrives at 0.48
      star: [0.3, 0.485],
      head: [0.39, 0.5], // the headline grows to the size and place it has on the light page
      light: [0.52, 0.8], // the star ignites; the light front leaves it and reaches the farthest corner
      win: [0.535, 0.15, 0.13], // window tiles leave the star: start, spread by distance, duration: last lands by 0.827
      mark: [0.6, 0.84], // the star travels into the address bar's mark
      demo: [0.85, 0.91], // the real demo is under the tiles from 0.85; the tiles give way by 0.91
      land: 0.89, unland: 0.85,
    };
    const VEIL = 0.80; // the flat void veil over the old page at rest: squares show at 20% of their strength
    const G = 28; // the light's cell, and the window tile: two modules of the old page, the size x-structure-a's wide windows assemble in
    const LEAD = 1.5; // cells ahead of the front: a gold square grows in the dark cell
    const HOT = [[0.9, 'halo'], [1.8, 'starlight-bright']]; // cells behind the front: flat halo, then flat bright, then the page
    const INK = ['umbra', 'umbra', 'umbra', 'umbra', 'penumbra', 'penumbra', 'rule', 'steel', 'gold', 'starlight'].map((n) => col[n]); // the tile tints of the step squares

    let W = 0; let H = 0; let VW = 0; let VH = 0; let dpr = 1; let on = false; let top = 57; let travel = 1;
    let R = { x: 0, y: 0, w: 0, h: 0 }; let C = { x: 0, y: 0 }; let CP = null; let CPL = null; let S = 120;
    let markTo = { x: 0, y: 0, s: 12 }; let HT = null;
    let cells = []; let cellSq = 12; let dust = [];
    let lat = []; let latCols = 0; let latRows = 0; let dMax = 1; let tiles = [];

    // box of an element in stage coordinates, from layout offsets (immune to transforms)
    const off = (el) => { let x = 0; let y = 0; let n = el; while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    const textRect = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };

    // ---------- the old page made of squares (variant C, unchanged) and the statement set on it
    function buildCells() {
      const m = Math.max(8, Math.round(R.w / 76)); const cols = Math.floor(R.w / m); const rows = Math.floor(R.h / m);
      const ox = Math.round(R.x + (R.w - cols * m) / 2); const oy = Math.round(R.y + (R.h - rows * m) / 2);
      cellSq = m - 2;
      const A = new Float32Array(cols * rows).fill(0.09);
      const put = (u0, v0, u1, v1, a) => { const c0 = Math.round(u0 * cols); const c1 = Math.max(c0 + 1, Math.round(u1 * cols)); const r0 = Math.round(v0 * rows); const r1 = Math.max(r0 + 1, Math.round(v1 * rows)); for (let r = r0; r < Math.min(rows, r1); r += 1) for (let c = c0; c < Math.min(cols, c1); c += 1) A[r * cols + c] = a; };
      const row = (u0, r, u1, a) => { if (r < 0 || r >= rows) return; const c0 = Math.round(u0 * cols); const c1 = Math.round(u1 * cols); for (let c = c0; c < c1; c += 1) A[r * cols + c] = a; };
      const R0 = (v) => Math.round(v * rows);
      put(0, 0, 1, 3 / rows, 0.2); row(0.03, 1, 0.11, 0.9); for (let i = 0; i < 5; i += 1) row(0.42 + i * 0.09, 1, 0.42 + i * 0.09 + 0.055, 0.5); row(0.9, 1, 0.97, 0.75);
      const im0 = R0(0.135); const im1 = R0(0.5);
      put(0.03, 0.135, 0.97, 0.5, 0.26); put(0.03, 0.4, 0.97, 0.5, 0.36);
      { const c0 = Math.round(0.82 * cols); const r0 = R0(0.19); for (let r = r0; r < r0 + 5; r += 1) for (let c = c0; c < c0 + 5; c += 1) A[r * cols + c] = 0.55; }
      const hr = R0(0.56); row(0.03, hr, 0.5, 0.92); row(0.03, hr + 1, 0.5, 0.92); row(0.03, hr + 3, 0.36, 0.92); row(0.03, hr + 4, 0.36, 0.92);
      [0.97, 0.9, 0.95, 0.8].forEach((e, i) => row(0.6, hr + i * 2, e, 0.42));
      row(0.03, hr + 6, 0.12, 0.7); row(0.14, hr + 6, 0.23, 0.3);
      const cr = R0(0.79);
      for (let i = 0; i < 3; i += 1) { const u = 0.03 + i * 0.32; put(u, cr / rows, u + 0.3, (cr + 4) / rows, 0.3); row(u, cr + 5, u + 0.2, 0.5); row(u, cr + 6, u + 0.13, 0.34); }

      say.classList.add('is-over');
      say.style.setProperty('--say-fs', Math.max(18, Math.round(m * 3.6)) + 'px');
      const sh = say.offsetHeight;
      const k = off(copy);
      say.style.setProperty('--say-x', (ox + (Math.round(0.03 * cols) + 2) * m - k.x) + 'px');
      say.style.setProperty('--say-y', (oy + im0 * m + Math.round(((im1 - im0) * m - sh) / 2) - k.y) + 'px');

      const rnd = rng(8862); const maxE = Math.min(cols, rows) / 2;
      cells = [];
      for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
        const x = ox + c * m + 1; const y = oy + r * m + 1; const dx = x + cellSq / 2 - C.x; const dy = y + cellSq / 2 - C.y;
        const edge = Math.min(1, Math.min(c, r, cols - 1 - c, rows - 1 - r) / maxE);
        cells.push({ x, y, a: A[r * cols + c], r0: Math.hypot(dx, dy), th0: Math.atan2(dy, dx), edge: clamp(edge + (rnd() - 0.5) * 0.16), jx: (rnd() - 0.5) * 9, jy: (rnd() - 0.5) * 9 });
        rnd(); // keeps the sequence of variant C (its cells drew one more number each)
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

    // ---------- the hand-over: one lattice over the viewport, anchored on the light page's demo window.
    // A cell is lit when the front has passed it; the window's cells are also the tiles that build it.
    function buildLattice() {
      const sr = sotd.getBoundingClientRect(); const pin = parseFloat(sotd.style.getPropertyValue('--pin-top')) || 0;
      const rel = (r) => ({ x: r.left - sr.left, y: r.top - sr.top + pin, w: r.width, h: r.height }); // where it is while the hero is pinned
      const win = rel(demo.getBoundingClientRect());
      const mk = rel(lightMark.getBoundingClientRect());
      markTo = { x: mk.x + mk.w / 2, y: mk.y + mk.h / 2, s: mk.w };
      const sx = C.x; const sy = C.y + top; // the star, in viewport coordinates
      const ox = Math.round(win.x); const oy = Math.round(win.y);
      const c0 = -Math.ceil(ox / G); const r0 = -Math.ceil(oy / G);
      latCols = Math.ceil((VW - ox) / G) - c0; latRows = Math.ceil((VH - oy) / G) - r0;
      const ar = Math.max(sy, VH - sy) / Math.max(sx, VW - sx); // the front is page-shaped: it reaches the four edges together
      const rnd = rng(40213); lat = []; dMax = 1;
      for (let r = 0; r < latRows; r += 1) for (let c = 0; c < latCols; c += 1) {
        const x = ox + (c0 + c) * G; const y = oy + (r0 + r) * G;
        const dx = Math.abs(x + G / 2 - sx) * ar; const dy = Math.abs(y + G / 2 - sy);
        const d = Math.sqrt(Math.sqrt(dx * dx * dx * dx + dy * dy * dy * dy)) + (rnd() - 0.5) * 1.7 * G; // a rounded square, with a ragged edge
        if (d > dMax) dMax = d;
        lat.push({ x, y, d });
      }
      // the window's tiles: every lattice cell inside the window that is on screen
      const tc = Math.ceil(win.w / G); const trn = Math.min(Math.ceil(win.h / G), Math.ceil((VH - oy) / G));
      const rn2 = rng(977); tiles = []; let far = 1;
      for (let r = 0; r < trn; r += 1) for (let c = 0; c < tc; c += 1) {
        const x = ox + c * G; const y = oy + r * G; const w = Math.min(G, win.x + win.w - x); const h = Math.min(G, win.y + win.h - y);
        const dx = x + w / 2 - sx; const dy = y + h / 2 - sy; const d = Math.hypot(dx, dy); if (d > far) far = d;
        tiles.push({ x, y, w, h, d, th: Math.atan2(dy, dx), held: d < S * 0.8, j: rn2(), tint: INK[Math.floor(rn2() * INK.length)] });
      }
      tiles.forEach((t) => { t.s = T.win[0] + T.win[1] * (t.d / far) + t.j * 0.012; });
      tiles.sort((a, b) => b.d - a.d); // the near ones are drawn last, over the ones still flying past

      // the headline: from its place on the dark page to the light headline's box (same words, larger)
      head.style.transform = '';
      const hb = head.getBoundingClientRect(); const dt = textRect(head);
      const lt0 = textRect(lightH1); const lt = rel(lt0);
      const kx = lt.w / dt.width; const ky = parseFloat(getComputedStyle(lightH1).fontSize) / parseFloat(getComputedStyle(head).fontSize);
      HT = { x: lt.x - hb.left - kx * (dt.left - hb.left), y: lt.y + lt.h / 2 - hb.top - ky * (dt.top + dt.height / 2 - hb.top), kx, ky };
      CPL = { x: lt.x - 10, y: lt.y - top - 4, w: lt.w + 20, h: lt.h + 22 };
    }

    // short viewports: the pinned stage gives up room in a fixed order until all of it is visible under the header
    const MIN_H = 660;
    const navH = () => navDark.offsetHeight || 57;
    function fits() {
      FIT.forEach((n) => stage.style.removeProperty(n));
      if (innerHeight < MIN_H) return false;
      const avail = innerHeight - navH();
      const natural = () => { stage.style.minHeight = '0px'; const h = stage.offsetHeight; stage.style.minHeight = ''; return h; };
      const px = (n, from, to) => { const over = natural() - avail; if (over > 0) stage.style.setProperty(n, Math.max(to, from - Math.ceil(over)) + 'px'); return over > 0; };
      if (!px('--fit-pad-t', 40, 14) || !px('--fit-pad-b', 48, 16) || !px('--fit-gap', 40, 18) || !px('--fit-body', 480, 340)) return true;
      if (natural() <= avail) return true;
      stage.style.setProperty('--fit-body', '340px');
      let k = 0;
      for (let i = 0; i < 6 && k < 1; i += 1) { const over = natural() - avail; if (over <= 0) return true; k = Math.min(1, k + over / 80); stage.style.setProperty('--fit-k', k.toFixed(3)); }
      return natural() <= avail + 0.5;
    }

    function layout() {
      const base = !reducedMq.matches && innerWidth >= 760;
      root.classList.toggle('story-on', base);
      sayRest(); head.style.transform = '';
      const want = base && fits(); // the whole dark stage must be visible, or there is no story
      const was = on; on = want;
      root.classList.toggle('story-on', on);
      if (!on) { unpin(); cells = []; if (was) demo.dispatchEvent(new Event('story:off')); root.classList.remove('story-wait'); fxc.clearRect(0, 0, fx.width, fx.height); return; }
      open(); // every mock mounted, the demo's stage area unlocked: natural sizes from here to close()
      copy.style.minHeight = copy.offsetHeight + 'px';
      top = navH(); VW = root.clientWidth; VH = innerHeight; travel = Math.round(LEN * VH);
      // the light hero is pinned where it stands at the top of the page for the length of the story, then scrolls on
      track.style.removeProperty('--travel');
      sotd.style.setProperty('--pin-top', (track.getBoundingClientRect().top + scrollY) + 'px');
      track.style.setProperty('--travel', travel + 'px');
      W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      fx.width = Math.round(VW * dpr); fx.height = Math.round(VH * dpr);
      R = off(ph); C = { x: R.x + R.w / 2, y: R.y + R.h / 2 };
      S = Math.round(Math.min(R.h * 0.36, R.w * 0.3, 200) / 32) * 32;
      const c = off(copy); CP = { x: c.x - 4, y: c.y - 14, w: c.w + 8, h: c.h + 18 };
      buildDust(); buildCells(); buildLattice();
      close();
      cur = -1; lastSay = -1; lastHead = -1; lastLit = -1; lastO = -1; kick();
    }

    // ---------- drawing: the dark canvas (inside .night, so the light cuts it away with everything else)
    function drawCells(p) {
      const sq = cellSq; const veil = 1 - VEIL * (1 - smooth(seg(p, T.lift[0], T.lift[1])));
      for (let i = 0; i < cells.length; i += 1) {
        const c = cells[i];
        const s0 = T.fall[0] + T.fall[1] * c.edge; const u = seg(p, s0, s0 + T.fall[2]); if (u >= 1) continue;
        const bj = smooth(seg(p, T.loose + 0.07 * c.edge, T.loose + 0.045 + 0.07 * c.edge));
        if (bj <= 0) { ctx.globalAlpha = c.a * veil; ctx.fillStyle = col.dust; ctx.fillRect(c.x, c.y, sq, sq); continue; }
        const rad = c.r0 * (1 - Math.pow(u, 2.2)); const th = c.th0 + SWIRL * Math.pow(u, 1.9); const k = smooth(u); const s = lerp(sq, 4, k); const j = bj * (1 - k);
        ctx.globalAlpha = lerp(c.a, 0.95, smooth(seg(u, 0, 0.5))) * (1 - seg(u, 0.9, 1));
        ctx.fillStyle = mixQ(col.dust, col.gold, smooth(seg(u, 0.2, 0.8)));
        ctx.fillRect(C.x + rad * Math.cos(th) + c.jx * j - s / 2, C.y + rad * Math.sin(th) + c.jy * j - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }

    function drawDust(p, time) {
      const g = smooth(seg(p, 0.12, 0.5)) * (1 - smooth(seg(p, 0.6, 0.93)));
      const turn = p * 1.15 + time * 0.012;
      const D = Math.hypot(W, H) / 2; const clear = S * 0.72 * seg(p, T.star[0], T.star[0] + 0.07);
      const base = 0.8 + 0.2 * g;
      const hold = smooth(seg(p, T.loose, T.loose + 0.13)); // nothing drifts over the old page while it is whole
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

    // the void scrim: nothing, dust or square, shows behind the headline; it follows the headline as it grows
    function scrim(hk) {
      if (!CP) return;
      const x0 = lerp(CP.x, CPL.x, hk); const y0 = lerp(CP.y, CPL.y, hk); const w = lerp(CP.w, CPL.w, hk); const h = lerp(CP.h, CPL.h, hk);
      const F = 44; const x1 = x0 + w; const y1 = y0 + h;
      ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1;
      ctx.fillStyle = '#000'; ctx.fillRect(x0, y0, w, h);
      const band = (gx0, gy0, gx1, gy1, x, y, bw, bh) => { const g = ctx.createLinearGradient(gx0, gy0, gx1, gy1); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, bw, bh); };
      band(0, y1, 0, y1 + F, x0, y1, w, F); band(0, y0, 0, y0 - F, x0, y0 - F, w, F);
      band(x0, 0, x0 - F, 0, x0 - F, y0, F, h); band(x1, 0, x1 + F, 0, x1, y0, F, h);
      ctx.restore();
    }

    // ---------- drawing: the top canvas (viewport): the light front, the window tiles, the star
    // the mark: [x, y, size, tone, strength] on its 32-unit grid; core first, then the inner and outer rays
    const MARK = [[13, 13, 6, 'halo', 1], [14, 8, 4, 'gold', 0.7], [20, 14, 4, 'gold', 0.7], [14, 20, 4, 'gold', 0.7], [8, 14, 4, 'gold', 0.7], [14, 2, 4, 'gold', 1], [26, 14, 4, 'gold', 1], [14, 26, 4, 'gold', 1], [2, 14, 4, 'gold', 1]];
    const front = (p) => lerp(S * 0.62, dMax + 2 * G, Math.pow(seg(p, T.light[0], T.light[1]), 1.15)); // it leaves the star's own dark square at once
    function drawFx(p) {
      fxc.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxc.clearRect(0, 0, VW, VH);
      if (p <= T.star[0] || p >= T.demo[1]) return;
      const sx = C.x; const sy = C.y + top;
      // the light front: a gold square grows in each dark cell, the cell turns flat halo, flat bright, then it is the page
      if (p > T.light[0] && p < T.light[1]) {
        const f = front(p);
        for (let i = 0; i < lat.length; i += 1) {
          const c = lat[i]; const a = (f - c.d) / G;
          if (a <= -LEAD || a >= HOT[1][0]) continue;
          if (a < 0) { const s = Math.max(2, Math.round(G * (1 + a / LEAD) / 2) * 2); fxc.fillStyle = col.gold; fxc.fillRect(c.x + (G - s) / 2, c.y + (G - s) / 2, s, s); } else { fxc.fillStyle = col[a < HOT[0][0] ? HOT[0][1] : HOT[1][1]]; fxc.fillRect(c.x, c.y, G, G); }
        }
      }
      // the window: tiles leave the star, nearest first, and land on the lattice; the ones under the star are there from the start
      if (p >= T.light[0]) {
        const out = 1 - smooth(seg(p, T.demo[0], T.demo[1])); const ground = mixQ(col.void, INK[0], seg(p, T.light[0] + 0.02, T.light[0] + 0.1)); // night under the star until the light surrounds it, then the window's ground
        for (let i = 0; i < tiles.length; i += 1) {
          const t = tiles[i]; const v = t.held ? 1 : seg(p, t.s, t.s + T.win[2]); if (v <= 0) continue;
          if (v >= 1) { fxc.globalAlpha = out; fxc.fillStyle = ground; fxc.fillRect(t.x, t.y, t.w, t.h); continue; }
          const e = easeOut(v); const th = t.th - 0.9 * Math.pow(1 - e, 1.15); const k = smooth(seg(e, 0.72, 1)); const w = lerp(7, t.w, k); const h = lerp(7, t.h, k); // a small square in flight, a tile as it lands
          fxc.globalAlpha = seg(v, 0, 0.12);
          fxc.fillStyle = e > 0.93 ? ground : mixQ(col.gold, t.tint, smooth(seg(e, 0.3, 0.75)));
          fxc.fillRect(sx + t.d * e * Math.cos(th) - w / 2, sy + t.d * e * Math.sin(th) - h / 2, w - 1, h - 1);
        }
        fxc.globalAlpha = 1;
      }
      // the star: builds as the squares arrive, flares flat bright as it ignites, then travels into the address bar's mark
      const born = seg(p, T.star[0], T.star[1]); if (born <= 0) return;
      const go = smooth(seg(p, T.mark[0], T.mark[1]));
      const size = lerp(S, markTo.s, go); const cx = lerp(sx, markTo.x, go); const cy = lerp(sy, markTo.y, go);
      const un = size / 32; const fade = 1 - seg(p, T.demo[0], T.demo[1]);
      const flare = p > T.light[0] - 0.012 && p < T.light[0] + 0.035;
      MARK.forEach((m, i) => {
        const t = smooth(seg(born, (i / MARK.length) * 0.78, (i / MARK.length) * 0.78 + 0.22)); if (t <= 0) return;
        const sz = m[2] * un * (0.4 + 0.6 * t);
        const mx = cx + (m[0] + m[2] / 2 - 16) * un; const my = cy + (m[1] + m[2] / 2 - 16) * un;
        fxc.globalAlpha = t * (flare ? 1 : m[4]) * fade; fxc.fillStyle = flare ? col['starlight-bright'] : col[m[3]];
        fxc.fillRect(Math.round(mx - sz / 2), Math.round(my - sz / 2), Math.round(sz), Math.round(sz));
      });
      fxc.globalAlpha = 1;
    }

    // the dark layer is cut away where the light has passed: one rectangle per run of unlit cells, per row
    let lastLit = -1;
    function cut(p) {
      let lit = 0; let d = '';
      if (p > T.light[0]) {
        const f = front(p);
        for (let r = 0; r < latRows; r += 1) {
          let run = -1;
          for (let c = 0; c <= latCols; c += 1) {
            const dark = c < latCols && lat[r * latCols + c].d > f;
            if (dark && run < 0) run = c;
            else if (!dark && run >= 0) { const a = lat[r * latCols + run]; d += 'M' + a.x + ' ' + a.y + 'h' + ((c - run) * G) + 'v' + (G + 0.5) + 'h' + (-(c - run) * G) + 'z'; run = -1; }
            if (!dark && c < latCols) lit += 1;
          }
        }
      }
      if (lit === lastLit) return lit;
      lastLit = lit;
      const all = lit >= lat.length;
      night.classList.toggle('is-lit', all);
      night.style.clipPath = lit === 0 || all ? '' : 'path("' + d + '")';
      return lit;
    }

    // ---------- the clock: scroll position, eased a little so a notched wheel does not stutter
    let cur = -1; let raf = 0; let landed = false; let lastO = -1; let lastSay = -1; let lastHead = -1; const t0 = performance.now();
    const progress = () => clamp(scrollY / travel);
    function frame(now) {
      raf = 0;
      if (!on) return;
      const target = progress();
      // a jump (an anchor link, End, a dragged scrollbar, a reload mid-page) is taken at once, never played through
      const gap = Math.abs(target - cur);
      cur = cur < 0 || gap < 0.0005 || gap > 0.2 ? target : cur + (target - cur) * 0.22;
      const p = cur;
      const lit = cut(p);
      const dark = lit < lat.length;
      if (dark) {
        const hk = smooth(seg(p, T.head[0], T.head[1]));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
        drawDust(p, (now - t0) / 1000); drawCells(p); scrim(hk);
        const hq = Math.round(hk * 2000) / 2000;
        if (hq !== lastHead) { lastHead = hq; head.style.transform = hq ? 'translate(' + (HT.x * hq).toFixed(2) + 'px,' + (HT.y * hq).toFixed(2) + 'px) scale(' + lerp(1, HT.kx, hq).toFixed(4) + ',' + lerp(1, HT.ky, hq).toFixed(4) + ')' : ''; }
        const so = Math.round((1 - smooth(seg(p, T.sayOut[0], T.sayOut[1]))) * 1000) / 1000;
        if (so !== lastSay) { lastSay = so; say.style.setProperty('--say-o', so); say.style.setProperty('--say-dy', (-8 * (1 - so)).toFixed(1) + 'px'); }
      }
      drawFx(p);
      const o = p >= T.demo[0] ? 1 : 0; // the real demo is hidden until the tiles cover it
      if (o !== lastO) { lastO = o; sotd.style.setProperty('--demo-o', o); }
      if (!landed && p >= T.land) { landed = true; demo.dispatchEvent(new Event('story:land')); } else if (landed && p < T.unland) { landed = false; demo.dispatchEvent(new Event('story:lift')); }
      if (window.storySettled || scrollY > 0) root.classList.remove('story-wait');
      // keep going while the scroll is being caught up, or while the dark page is on screen (the dust drifts)
      if (Math.abs(target - cur) > 0.0005 || (dark && !document.hidden)) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    addEventListener('scroll', kick, { passive: true });
    document.addEventListener('visibilitychange', kick);
    let rz = 0; const relayout = () => { clearTimeout(rz); rz = setTimeout(layout, 80); };
    addEventListener('resize', relayout, { passive: true });
    if (reducedMq.addEventListener) reducedMq.addEventListener('change', layout);
    addEventListener('load', layout);
    // the light hero changes size when the brand font arrives (fonts.css is loaded after first paint)
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', relayout);
    if ('ResizeObserver' in window) { let first = true; new ResizeObserver(() => { if (first) first = false; else relayout(); }).observe(sotd); }
    // the page may be loading towards an anchor: scripts.js says when it has arrived
    addEventListener('story:settled', kick);
    // keyboard: the real header and demo lie under the dark page. A focused header link shows its ring on the dark twin;
    // focus entering the demo before it has landed takes the reader to the end of the story.
    const header = document.querySelector('body > header');
    const twinOf = (a) => { const real = [...header.querySelectorAll('.header-main__container a')]; return navDark.querySelectorAll('a')[real.indexOf(a)]; };
    const unring = () => navDark.querySelectorAll('.kb').forEach((n) => n.classList.remove('kb'));
    if (header) {
      header.addEventListener('focusin', (e) => { unring(); const a = e.target.closest('a'); const t = a && twinOf(a); if (t && a.matches(':focus-visible')) t.classList.add('kb'); });
      header.addEventListener('focusout', unring);
    }
    demo.addEventListener('focusin', () => { if (on && !landed) scrollTo({ top: travel, behavior: 'instant' }); });
    layout();
  } catch (err) {
    giveUp();
    throw err;
  }
}
