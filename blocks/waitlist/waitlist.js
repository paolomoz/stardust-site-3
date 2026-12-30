/**
 * waitlist — sign in, a few questions one at a time, and a last word. One thing on the screen at
 * any time, always in the same place. It starts in the night of the home page, each answer lets
 * the light come up a little, and who is on the list sees the day.
 *
 * Authoring rows: what it is | a heading and a line | the answers
 *   sign in | <h1>, <p>, <p> what is kept | the button's words
 *   a question's name | <h2>, <p> optional | <ul> of answers; without a list, the field's example
 *     after the name, "several" (more than one answer) and "optional"
 *   done | <h2>, <p> ({email} is the person's), <p><strong><a> the way back |
 * The names are those the server keeps: experience, role, company, sites, tools.
 * The server has its own repository; people sign in with Adobe on signin.stardust.style, which
 * comes back with a session in the address.
 * Contract: design/components/waitlist.json
 */
import {
  $, $$, el, html, MARK,
} from '../../scripts/dom.js';
import { signature } from '../../scripts/signature.js';

const LOCAL = ['127.0.0.1', 'localhost'].includes(window.location.hostname);
const API = LOCAL ? 'http://127.0.0.1:4872' : 'https://stardust-waitlist.paolo-moz.workers.dev';
const SIGNIN = LOCAL ? 'http://127.0.0.1:4873' : 'https://signin.stardust.style';
/* how far the day has come: at the sign-in, over the questions, at the end */
const NIGHT = 0;
const DAWN = [0.06, 0.34];
const DAY = 1.5;
const DOWN = 'The waitlist did not answer. Try again in a moment.';

/* what this tab remembers: the way back from the sign-in, the session, the answers so far */
const store = {
  get: (k) => { try { return JSON.parse(sessionStorage.getItem(`waitlist:${k}`)); } catch (e) { return null; } },
  set: (k, v) => {
    try {
      if (v === null) sessionStorage.removeItem(`waitlist:${k}`);
      else sessionStorage.setItem(`waitlist:${k}`, JSON.stringify(v));
    } catch (e) { /* it works without, until a reload */ }
  },
};

/* back from the sign-in: the session leaves the address at once, and counts only if this tab
   asked */
function arrive() {
  const q = new URLSearchParams(window.location.hash.slice(1));
  if (!q.has('sl-session')) return;
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
  const state = q.get('sl-state');
  if (state && state === store.get('state')) store.set('session', q.get('sl-session'));
  store.set('state', null);
}

async function ask(method, path, body) {
  const r = await fetch(`${API}/api/${path}`, {
    method,
    headers: {
      'x-wl-session': store.get('session') || '',
      ...(body && { 'content-type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: r.status, ...(await r.json()) };
}

const button = (text, kind) => {
  const b = el('button', kind, text);
  b.type = 'button';
  return b;
};

export default function decorate(block) {
  const rows = [...block.children].map((r) => {
    const [what, words, more] = r.children;
    const [name, ...marks] = what.textContent.toLowerCase().split(',').map((x) => x.trim());
    return {
      name, several: marks.includes('several'), optional: marks.includes('optional'), words: [...words.children], more,
    };
  });
  const first = rows.find((r) => r.name === 'sign in');
  const last = rows.find((r) => r.name === 'done');
  const questions = rows.filter((r) => r !== first && r !== last);
  if (!first || !last || !questions.length) return;

  let who = null;
  let at = 0;
  const answers = store.get('answers') || {};
  const said = el('p', 'wl-error');
  said.setAttribute('role', 'alert');
  const screen = el('div', 'wl-screen');
  const account = el('p', 'wl-account');
  const sky = el('div', 'wl-sky');
  let light = null;
  let day = NIGHT;
  const home = el('a', 'wl-home', html(MARK), el('span', '', 'stardust'));
  const way = last.words.find((n) => $('a', n));
  if (way) way.className = 'wl-go';
  home.href = (way && $('a', way).getAttribute('href')) || '/';
  block.replaceChildren(sky, home, account, screen);

  /* one screen for another: the heading takes the focus, so it is read out */
  const show = (name, focus, ...parts) => {
    block.dataset.screen = name;
    day = { 'sign-in': NIGHT, done: DAY }[name] ?? DAWN[0] + ((DAWN[1] - DAWN[0]) * at) / (questions.length - 1 || 1);
    light?.rise?.(day); // no WebGL, no light: the ground does it (waitlist.css)
    account.hidden = name !== 'question';
    said.textContent = '';
    screen.replaceChildren(...parts.flat().filter(Boolean), said);
    const title = $('h1, h2', screen);
    title.tabIndex = -1;
    if (focus) title.focus({ preventScroll: true });
    screen.classList.remove('in');
    requestAnimationFrame(() => requestAnimationFrame(() => screen.classList.add('in')));
  };
  /* while the server is asked the button waits; what goes wrong is said under it */
  const wait = async (b, fn) => {
    said.textContent = '';
    b.disabled = true;
    try { await fn(); } catch (e) { said.textContent = DOWN; }
    b.disabled = false;
  };

  const signIn = (focus, why) => {
    const go = button(first.more?.textContent.trim() || 'Sign in', 'button primary');
    go.addEventListener('click', () => {
      const state = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
      store.set('state', state);
      const back = window.location.origin + window.location.pathname;
      window.location.assign(`${SIGNIN}/?${new URLSearchParams({ back, state })}`);
    });
    const [title, line, ...rest] = first.words;
    rest.forEach((p) => p.classList.add('wl-note'));
    show('sign-in', focus, title, line, el('div', 'wl-go', go), rest);
    if (why) said.textContent = why;
  };

  const done = (focus) => {
    last.words.filter((p) => p.textContent.includes('{email}')).forEach((p) => {
      p.textContent = p.textContent.replace('{email}', who.email);
    });
    show('done', focus, last.words);
  };

  const question = (focus) => {
    const q = questions[at];
    const end = at === questions.length - 1;
    const kept = (v) => {
      answers[q.name] = v;
      store.set('answers', answers);
    };
    const step = (n) => {
      at += n;
      question(true);
    };
    const send = (b) => wait(b, async () => {
      const r = await ask('POST', 'join', { answers });
      if (r.status === 401) {
        store.set('session', null);
        signIn(true, 'Your sign-in has ended. Your answers are still here.');
      } else if (r.ok) {
        store.set('answers', null);
        done(true);
      } else said.textContent = r.error || DOWN;
    });
    const next = button('', 'button primary');
    const label = () => {
      const empty = !answers[q.name]?.length;
      next.textContent = end ? 'Join the waitlist' : (empty && q.optional && 'Skip') || 'Continue';
      next.disabled = empty && !q.optional;
    };
    next.addEventListener('click', () => (end ? send(next) : step(1)));

    const options = $$('li', q.more).map((li) => li.textContent.trim());
    let field;
    if (options.length) {
      /* the tiles close their rectangle: the last one takes what its row has left */
      const cols = options.length < 6 ? options.length : 4;
      field = el('div', 'wl-options', options.map((o, i) => {
        const b = button(o, 'wl-option');
        if (i === options.length - 1) b.style.setProperty('--span', cols - (i % cols));
        const on = () => (q.several ? (answers[q.name] || []).includes(o) : answers[q.name] === o);
        b.setAttribute('aria-pressed', on());
        b.addEventListener('click', () => {
          if (q.several) {
            const all = answers[q.name] || [];
            kept(on() ? all.filter((x) => x !== o) : [...all, o]);
          } else kept(o);
          $$('.wl-option', field).forEach((x) => x.setAttribute('aria-pressed', q.several ? answers[q.name].includes(x.textContent) : x === b));
          label();
          /* one answer is enough: the next question comes by itself, once the choice is seen */
          if (!q.several && !end) setTimeout(() => { if (questions[at] === q) step(1); }, 260);
        });
        return b;
      }));
      field.style.setProperty('--cols', cols);
      field.setAttribute('role', 'group');
    } else {
      field = el('input', 'wl-field');
      field.type = 'text';
      field.maxLength = 500;
      field.placeholder = q.more?.textContent.trim() || '';
      field.value = answers[q.name] || '';
      field.autocomplete = 'off';
      field.addEventListener('input', () => {
        kept(field.value);
        label();
      });
      field.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) next.click(); });
    }
    const [title, ...lines] = q.words;
    title.id = `wl-${q.name}`;
    field.setAttribute('aria-labelledby', title.id);
    label();

    const thread = el('ol', 'wl-thread', questions.map((x, i) => el('li', i <= at ? 'on' : '')));
    thread.setAttribute('role', 'img');
    thread.setAttribute('aria-label', `Question ${at + 1} of ${questions.length}`);
    const back = at > 0 && button('Back', 'button secondary');
    if (back) back.addEventListener('click', () => step(-1));
    const other = button('Use another account', 'wl-other');
    other.addEventListener('click', () => {
      ask('DELETE', 'me').catch(() => {});
      store.set('session', null);
      store.set('answers', null);
      Object.keys(answers).forEach((k) => delete answers[k]);
      at = 0;
      signIn(true);
    });
    account.replaceChildren(el('span', '', who.email), other);
    show('question', focus, thread, title, lines, field, el('div', 'wl-go', back, next));
  };

  /* the shader waits until the words are painted */
  (window.requestIdleCallback || ((fn) => setTimeout(fn, 200)))(() => {
    light = signature('dawn', {
      tone: 'dawn', seed: 1, hears: block, day,
    });
    sky.append(light);
  }, { timeout: 1200 });

  const start = async () => {
    if (!store.get('session')) {
      signIn();
      return;
    }
    try {
      who = await ask('GET', 'me');
    } catch (e) {
      signIn(false, DOWN);
      return;
    }
    if (who.joined) done();
    else if (who.email) question();
    else if (who.status === 401) {
      store.set('session', null);
      signIn();
    } else signIn(false, DOWN);
  };
  arrive();
  start();
}
