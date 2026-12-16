/**
 * stage — the hero: the light hero (seed line, giant headline, lede, the live demo) and, where
 * the story can play, the dark opening laid over it (a visual twin of the previous design's first
 * screen) that the story hands over to the light page.
 * Contract: design/components/stage.json (rules and authoring rows: stage.md).
 * @ew-exempt <p> demo clones — presentational copies of the step blocks' authored lines
 */
import {
  ICONS, MOCKS, el, html, slot, seedHash, todayISO, stripInstrumentation, fillTwinNav,
} from '../../scripts/stardust.js';

/** Build the demo from the page's (not yet decorated) chapter-intro + step blocks. */
function buildDemo(main) {
  const nav = el('ol', 'dnav-list');
  const stages = el('div', 'dstages');
  stages.setAttribute('aria-hidden', 'true');
  let k = 0;
  let firstCmd = '';
  [...main.querySelectorAll('.chapter-intro')].forEach((intro) => {
    const label = intro.querySelector('p');
    const grp = el('li', 'dnav-grp', label ? stripInstrumentation(label.cloneNode(true)) : null);
    nav.append(grp);
    let sib = intro.closest('.section').querySelectorAll('.step');
    sib = [...sib];
    sib.forEach((step) => {
      const rows = [...step.children];
      const name = rows[0]?.querySelector('h3');
      const cmd = rows[1]?.querySelector('code');
      const title = rows[2]?.querySelector('h4');
      const lines = [...(rows[4]?.querySelectorAll('p') || [])].map((p) => stripInstrumentation(p.cloneNode(true)));
      const key = (name?.textContent || '').trim().toLowerCase();
      if (!name || !MOCKS[key]) return;
      const btn = el(
        'button',
        `dnav${k ? '' : ' on'}`,
        el('span', 'dnav-t', name.textContent.trim()),
        el('span', 'dnav-s', title ? title.textContent.trim() : ''),
        html('<i class="dnav-bar" aria-hidden="true"></i>'),
      );
      btn.type = 'button';
      btn.dataset.go = k;
      btn.setAttribute('aria-pressed', k ? 'false' : 'true');
      nav.append(el('li', null, btn));
      const stage = el('div', `dstage dstage-${key}${k ? '' : ' on'}`, MOCKS[key](lines));
      stage.dataset.cmd = cmd ? cmd.textContent : '';
      if (!k) firstCmd = stage.dataset.cmd;
      stages.append(stage);
      k += 1;
    });
  });
  const demo = el(
    'div',
    'demo window',
    el(
      'div',
      'browser-bar',
      html('<span class="browser-nav" aria-hidden="true"><svg viewBox="0 0 16 16" class="ico"><path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 16 16" class="ico"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'),
      el('div', 'addr', html(ICONS.mark), el('span', 'addr-t', firstCmd), html('<i class="caret"></i>')),
    ),
    el('div', 'browser-body', nav, stages),
  );
  demo.setAttribute('role', 'region');
  demo.setAttribute('aria-label', 'The Stardust demo: the six skills and the brand surface captured by extract');
  demo.querySelector('.addr').setAttribute('aria-hidden', 'true');
  return demo;
}

/**
 * The prototype's sequencer: type the command, play the active mock, advance. While the hero
 * story plays (html.story-on) the demo rests on its first chapter under the dark opening; it
 * starts running when the story lands (`story:land`), goes back to rest when the story is
 * scrubbed back (`story:lift`), and runs on its own when there is no story (`story:off`).
 * Returns the two halves of the stage-area lock, for the story to bracket its measurements.
 */
function runDemo(demo) {
  const stages = [...demo.querySelectorAll('.dstage')];
  const btns = [...demo.querySelectorAll('.dnav')];
  const addr = demo.querySelector('.addr-t');
  if (!stages.length) return {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR = 4600;
  let cur = 0; let timer = 0; let visible = false; let started = false;
  const live = [];
  const STAGGER = ['.swatches i', '.chips .chip', '.hashes span', '.seed .tr', '.thumb', '.chip.ok', '.chain .gnode', '.chain .glink', '.chain .gnode-ok', '.sheet .tr', '.sheet .status'];
  stages.forEach((st) => {
    STAGGER.forEach((sel) => st.querySelectorAll(sel).forEach((n, i) => n.style.setProperty('--i', i)));
    st.querySelectorAll('.hashes span').forEach((h) => { h.dataset.final = h.textContent; });
  });
  demo.style.setProperty('--dur', `${DUR}ms`);
  const clearLive = () => {
    live.splice(0).forEach((id) => { clearInterval(id); clearTimeout(id); });
  };
  const type = (text) => {
    addr.textContent = '';
    let i = 0;
    const iv = setInterval(() => {
      i += 1;
      addr.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(iv);
    }, 26);
    live.push(iv);
  };
  const effects = (st) => {
    st.querySelectorAll('.hashes span').forEach((h, i) => {
      const f = h.dataset.final; let t = 0;
      const iv = setInterval(() => {
        t += 60;
        if (t > 700 + i * 140) { clearInterval(iv); h.textContent = f; return; }
        h.textContent = [...f].map(() => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('');
      }, 60);
      live.push(iv);
    });
    const seg = [...st.querySelectorAll('.seg b')];
    if (seg.length === 2) {
      seg[0].classList.add('on'); seg[1].classList.remove('on');
      live.push(setTimeout(() => { seg[0].classList.remove('on'); seg[1].classList.add('on'); }, 1300));
    }
  };
  const mocks = stages.map((st) => st.firstElementChild);
  // a hash still scrambling when its chapter is left shows its authored value again
  const settle = () => mocks.forEach((m) => m.querySelectorAll('.hashes span').forEach((h) => { h.textContent = h.dataset.final; }));
  const go = (n) => {
    cur = n; clearTimeout(timer); clearLive(); settle();
    demo.dispatchEvent(new CustomEvent('stage:go', { detail: n }));
    stages.forEach((st, k) => { st.classList.toggle('on', k === n); st.classList.remove('play'); });
    btns.forEach((b, k) => { b.classList.remove('on'); b.classList.toggle('past', k < n); b.setAttribute('aria-pressed', String(k === n)); });
    // eslint-disable-next-line no-void
    void demo.offsetWidth;
    btns[n].classList.add('on');
    const list = btns[n].closest('.dnav-list');
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: btns[n].parentElement.offsetLeft - 12, behavior: reduced ? 'auto' : 'smooth' });
    const st = stages[n];
    if (reduced) { addr.textContent = st.dataset.cmd; return; }
    st.classList.add('play');
    type(st.dataset.cmd);
    effects(st);
    timer = setTimeout(() => {
      if (n === stages.length - 1) { timer = setTimeout(() => visible && go(0), 1600); return; }
      if (visible) go(n + 1);
    }, DUR);
  };
  btns.forEach((b, k) => b.addEventListener('click', () => go(k)));
  let held = document.documentElement.classList.contains('story-on');
  if (!reduced && !held) demo.classList.add('auto');

  // Only the playing stage keeps its mock mounted (AI readability: hidden presentational clones
  // add words). All mocks stay mounted until the brand font has loaded, so the stage area's
  // natural height is the tallest mock in its final font; it is then locked, inactive mocks are
  // released, and autoplay starts. Nothing can change the stage area's height afterwards, so a
  // stage change never shifts layout (CLS), whatever the font timing.
  const box = demo.querySelector('.dstages');
  let locked = false;
  let settled = false; // the brand font has loaded (or timed out): the stage area may be locked
  const open = () => {
    stages.forEach((st, k) => { if (!st.firstElementChild) st.append(mocks[k]); });
    box.style.minHeight = '';
  };
  const close = () => {
    if (!settled) return; // every mock stays mounted until the font is in
    box.style.minHeight = `${box.getBoundingClientRect().height}px`;
    stages.forEach((st, k) => { if (k !== cur) st.replaceChildren(); });
    locked = true;
  };
  const lock = () => { open(); close(); };
  const mount = (n) => { if (!stages[n].firstElementChild) stages[n].append(mocks[n]); };
  const release = () => {
    if (!locked) return;
    setTimeout(() => stages.forEach((st, k) => { if (k !== cur) st.replaceChildren(); }), 700);
  };
  // document.fonts.check() is true before fonts.css even registers the face — test the face itself
  const interLoaded = () => [...document.fonts]
    .some((f) => f.family.replace(/["']/g, '') === 'interVariable' && f.status === 'loaded');
  const fontsSettled = new Promise((resolve) => {
    if (interLoaded()) { resolve(); return; }
    const check = () => {
      if (!interLoaded()) return;
      document.fonts.removeEventListener('loadingdone', check);
      resolve();
    };
    document.fonts.addEventListener('loadingdone', check);
    setTimeout(resolve, 5000);
  });
  const ready = new Promise((resolve) => {
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      fontsSettled.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        settled = true;
        lock();
        resolve();
      })));
    });
    io.observe(demo);
  });
  let rz = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { if (locked) lock(); }, 200);
  }, { passive: true });
  demo.addEventListener('stage:go', (e) => { mount(e.detail); release(); });
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (reduced || held) return;
    if (visible && !started) {
      started = true;
      ready.then(() => { if (visible) go(0); }); // autoplay only once the stage area is locked
    } else if (visible) {
      go(cur);
    } else {
      clearTimeout(timer);
      clearLive();
      settle();
    }
  }, { threshold: 0.25 }).observe(demo);

  // the hero story hands the demo over and takes it back
  const rest = () => {
    clearTimeout(timer); clearLive(); settle(); cur = 0; started = false;
    mount(0);
    stages.forEach((st, k) => { st.classList.toggle('on', k === 0); st.classList.remove('play'); });
    btns.forEach((b, k) => { b.classList.toggle('on', k === 0); b.classList.remove('past'); b.setAttribute('aria-pressed', String(k === 0)); });
    demo.classList.remove('auto');
    addr.textContent = stages[0].dataset.cmd;
    release();
  };
  const run = () => {
    held = false;
    if (reduced) return;
    demo.classList.add('auto');
    if (visible) {
      started = true;
      ready.then(() => { if (visible && !held) go(0); });
    }
  };
  demo.addEventListener('story:land', run);
  demo.addEventListener('story:lift', () => { held = true; rest(); });
  demo.addEventListener('story:off', () => { if (held) run(); });
  return { open, close };
}

/**
 * The dark opening: the previous design's first screen (header, headline, the statement, the
 * canvas of dust and the old page of squares) as a fixed layer over the pinned hero, and the
 * canvas the hand-over is drawn on. A visual twin: every word and link is on the page underneath,
 * so it is built from presentational clones, hidden from assistive technology and out of the tab
 * order. The header's links are filled in by fillTwinNav() when the header block has loaded.
 */
function buildNight(h1, lede, seed) {
  const copy = (node) => (node ? stripInstrumentation(node.cloneNode(true)) : null);
  const display = el('p', 'display', h1 ? h1.textContent.trim() : '');
  const say = el('div', 'story-say');
  if (lede) say.append(el('div', 'hero-lede', copy(lede)));
  if (seed) {
    // runtime value: today's hash between the authored "seed" label and its tail
    const label = seed.querySelector('strong');
    const tail = [...seed.childNodes].filter((n) => n !== label).map((n) => n.textContent).join('').trim();
    say.append(el(
      'p',
      'hero-seed',
      copy(label),
      ' ',
      el('span', 'hash', `md5("brand" · ${todayISO()}) → ${seedHash('brand')} ·`),
      ' ',
      el('span', null, tail),
    ));
  }
  const night = el(
    'div',
    'night',
    el('div', 'nav', el('div', 'container nav-inner')),
    el(
      'div',
      'story-stage',
      html('<canvas class="story-canvas"></canvas>'),
      el('div', 'container story-copy', display, say),
      el('div', 'container story-demo', el('div', 'demo-ph')),
    ),
  );
  night.setAttribute('aria-hidden', 'true');
  const fx = html('<canvas class="story-fx" aria-hidden="true"></canvas>');
  return { night, fx };
}

export default async function decorate(block) {
  const root = document.documentElement;
  const h1 = block.querySelector('h1');
  const ps = [...block.querySelectorAll('p')];
  const seed = ps.find((p) => /^\s*seed\b/i.test(p.textContent) && p.querySelector('strong'));
  const lede = ps.find((p) => p !== seed);

  // the story plays only where it can: motion allowed, 760px wide and 660px tall at least (the
  // story module then checks that the whole dark stage fits, and switches itself off when not).
  // head.html sets html.story-on before first paint; this is the same decision for a page served
  // without that script.
  const mq = matchMedia('(min-width: 760px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
  if (mq.matches && !window.storyOff && !root.classList.contains('story-on')) {
    root.classList.add('story-on');
    if (window.location.hash.length > 1) root.classList.add('story-wait');
  }

  const section = block.closest('.section');
  const pin = block.parentElement;
  if (section) section.classList.add('story-track');
  pin.classList.add('content-header');
  block.classList.add('blk');

  const main = block.closest('main') || document;
  const demo = buildDemo(main);
  block.replaceChildren(
    el('div', 'inner', el(
      'div',
      'c-heading',
      el('div', 'c-heading__top', slot(seed, 'c-sotd__subtitle')),
      slot(h1, 'c-heading__middle heading-1'),
      el('div', 'c-heading__bottom c-heading__offset', slot(lede, 'c-heading__short-desc is-wide')),
    )),
    el('div', 'c-sotd__cover', demo),
  );
  const hooks = runDemo(demo);

  // The dark opening is built and shown at once (headline and header are plain CSS); the story
  // module is fetched beside it and draws the old page, the statement and the dust when it
  // arrives. Neither the light hero (the LCP element is its headline) nor the fonts wait for it.
  // If anything fails, the light page stays and the demo runs.
  const off = (err) => {
    root.classList.remove('story-on', 'story-wait');
    demo.dispatchEvent(new Event('story:off'));
    // eslint-disable-next-line no-console
    if (err) console.error('stage: the hero story failed', err);
  };
  let started = false;
  const start = async () => {
    if (started) return;
    started = true;
    try {
      const { night, fx } = buildNight(h1, lede, seed);
      if (!fx.getContext) throw new Error('no canvas');
      document.body.append(night, fx);
      fillTwinNav();
      root.classList.add('story-live');
      const { default: mountStory } = await import('./story.js');
      // the story measures the light hero, so it starts once the section is displayed (the
      // runtime shows a section when its blocks have loaded)
      const mount = () => {
        if (!block.isConnected) return;
        if (!block.offsetWidth) { requestAnimationFrame(mount); return; }
        try {
          mountStory({
            night, fx, track: section || pin, pin, demo, hooks,
          });
        } catch (err) { off(err); }
      };
      mount();
    } catch (err) { off(err); }
  };
  if (root.classList.contains('story-on')) start();
  else if (!window.storyOff) {
    // a window that grows into the story's limits gets it then; it waits to learn where the page is
    const grow = () => {
      if (!mq.matches) return;
      mq.removeEventListener('change', grow);
      root.classList.add('story-on', 'story-wait');
      start();
    };
    mq.addEventListener('change', grow);
  }
}
