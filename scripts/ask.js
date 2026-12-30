/* What the prompt can do without a model: it finds the closest answer written for a part, or
   reads a plain request
   (size, weight, colour, case, family, spacing, place, lines, one word, your own words) and says
   what it cannot do. */
const STOP = new Set(
  'a an the between among this that these those it its is are be to of in on at for and or but so as with by from into me my i we you your please can could would should will just make makes making made turn set put give let get use try want need like look looks looking feel feels more most very much way really bit little slightly lot even again all whole entire every now then also only page title titles heading headline text texts word words letter letters line lines font type typeface button part one here there show change changes color colour colors colours paint case style some something'.split(
    ' ',
  ),
);
const tokens = (s) => s
  .toLowerCase()
  .replace(/[’']/g, '')
  .match(/[a-z]{2,}/g) || [];
const words = (s) => tokens(s).filter((w) => w.length > 2 && !STOP.has(w));
const LESS = /\b(less|not so|not as|not that|not too|too|fewer|reduce|decrease|smaller|tighter|square|sharp|sharper)\b/i;
const NOT = /\b(don'?t|do not|never|without|not|no|stop|remove|delete|hide)\b/i;
/* the answer written for this part that a request comes closest to, or -1 */
export const closest = (saying, asks) => {
  const said = saying.replace(/[’]/g, "'");
  const t = said.trim().toLowerCase();
  const same = asks.findIndex((a) => a.say.toLowerCase() === t);
  if (same >= 0) return same;
  if (LESS.test(said) || NOT.test(said)) return -1;
  const w = words(said);
  let best = -1;
  let top = 0;
  asks.forEach((a, i) => {
    const n = words(`${a.say} ${a.also || ''}`).filter((x) => w.some(
      (y) => x === y || (Math.min(x.length, y.length) > 3 && (x.startsWith(y) || y.startsWith(x))),
    )).length;
    if (n > top) {
      top = n;
      best = i;
    }
  });
  return best;
};

/* each colour twice: for a dark ground and for a light one */
const HUE = {
  gold: ['#E7A52D', '#7A5200'],
  yellow: ['#F4CE5A', '#735600'],
  orange: ['#FF9F5A', '#A34700'],
  red: ['#FF8B82', '#B3261E'],
  pink: ['#FF9EC4', '#AB1F61'],
  purple: ['#C3A6FF', '#5B34A8'],
  blue: ['#8FB4FF', '#1E489D'],
  navy: [null, '#121B2E'],
  teal: ['#6FCFCB', '#00607A'],
  green: ['#93CF9C', '#2B6638'],
  brown: ['#D3A98A', '#6B4227'],
  beige: ['#DBD5CC', null],
  white: ['#FFFFFF', null],
  black: [null, '#111111'],
  grey: ['#B4C0CE', '#55606E'],
};
const ALSO = {
  golden: 'gold',
  cobalt: 'blue',
  electric: 'blue',
  gray: 'grey',
  silver: 'grey',
  violet: 'purple',
  cream: 'beige',
  turquoise: 'teal',
  dark: 'black',
};
export const hued = (s) => tokens(s)
  .map((w) => (HUE[w] ? w : ALSO[w]))
  .find(Boolean);

const rgb = (c) => {
  if (c[0] === '#') return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const m = c.match(/[\d.]+/g) || [0, 0, 0];
  return m
    .slice(0, 3)
    .map(Number)
    .concat(m[3] === undefined ? 1 : +m[3]);
};
const hex = (c) => `#${rgb(c)
  .slice(0, 3)
  .map((v) => Math.round(v).toString(16).padStart(2, '0'))
  .join('')
  .toUpperCase()}`;
const lum = (c) => {
  const [r, g, b] = rgb(c).map((v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/* nothing for a colour that is not there */
export const hexOf = (c) => (rgb(c)[3] === 0 ? '' : hex(c));
export const inkOn = (c) => (ratio('#F5F5F5', c) > ratio('#121B2E', c) ? '#F5F5F5' : '#121B2E');
const ground = (el) => {
  const ink = getComputedStyle(el).color;
  for (let e = el; e; e = e.parentElement) {
    const b = rgb(getComputedStyle(e).backgroundColor);
    if (b[3] === undefined || b[3] > 0.9) {
      const h = hex(`rgb(${b.slice(0, 3)})`);
      if (ratio(h, ink) > 2) return h;
      break;
    }
  }
  return lum(ink) > 0.4 ? '#121B2E' : '#F5F5F5';
};

/* a named colour as a fill; beside an element, as a line on its ground */
const PALE = ['gold', 'yellow', 'orange', 'pink', 'beige', 'white'];
export const shade = (hue, el) => {
  const [pale, deep] = HUE[hue];
  const light = el ? lum(ground(el)) < 0.3 : PALE.includes(hue);
  return (light ? pale || deep : deep || pale);
};

const SIZE_UP = /\b(big|bigger|biggest|large|larger|largest|huge|giant|enormous|louder|loud|increase|enlarge)\b/i;
const SIZE_DN = /\b(small|smaller|smallest|tiny|shrink|reduce|decrease|quieter)\b/i;
const W_UP = /\b(bold|bolder|boldest|heavy|heavier|heaviest|strong|stronger|thick|thicker|black weight)\b/i;
const W_DN = /\b(thin|thinner|thinnest|light|lighter|slim|slimmer|skinny|delicate)\b/i;
const KNOWN = [
  SIZE_UP,
  SIZE_DN,
  W_UP,
  W_DN,
  /\b(italic|italics|slanted|underline|underlined|uppercase|capitals|caps|lowercase|serif|sans|mono|monospace|monospaced|typewriter|spacing|space|spaced|tracking|kerning|height|leading|tight|tighter|loose|looser|wide|wider|airy|airier|air|apart|closer|center|centre|centered|centred|left|right|align|aligned|size|scale|weight|less|not|too|two|three|four|px|upper|lower|normal|roman|dont|single)\b/i,
];
const FAMILIES = [
  [/\bsans\b/, 'Stardust Sans', '"Stardust Sans",sans-serif', 'a sans'],
  [/\bserif\b/, 'Georgia', 'Georgia,"Times New Roman",serif', 'a serif'],
  [/\b(mono|monospaced?|typewriter|code font)\b/, 'Stardust Mono', '"Stardust Mono",monospace', 'a monospace'],
];
const PLACES = [
  [/\bcent(er|re|ered|red)\b/, 'center'],
  [/\b(to the |align(ed)? ?|flush )(left)\b|^left\b/, 'left'],
  [/\b(to the |align(ed)? ?|flush )(right)\b|^right\b/, 'right'],
];
const NUM = {
  one: 1, single: 1, two: 2, three: 3, four: 4,
};

/* the narrowest box in which the text takes exactly n lines, measured on the page */
const boxFor = (el, n) => {
  const s = el.style;
  const keep = s.cssText;
  const fs = parseFloat(getComputedStyle(el).fontSize);
  const max = Math.min(el.parentElement.clientWidth, window.innerWidth - 32);
  s.setProperty('text-wrap', 'balance');
  let got = 0;
  const count = () => {
    const r = document.createRange();
    r.selectNodeContents(el);
    const t = [...r.getClientRects()]
      .filter((q) => q.width > 1)
      .map((q) => q.top + q.height / 2)
      .sort((a, b) => a - b);
    return t.filter((y, i) => !i || y - t[i - 1] > fs * 0.4).length;
  };
  for (let w = max; w > fs * 3; w -= fs * 0.25) {
    s.setProperty('max-width', `${w}px`);
    s.setProperty('width', `${w}px`);
    const c = count();
    if (c === n) {
      got = w;
      break;
    }
    if (c > n) break;
  }
  s.cssText = keep;
  return got / fs;
};
/* one word of the text, wrapped so that it can change alone */
const wrap = (word, css) => (el) => {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const rx = new RegExp(`(^|[^\\p{L}])(${word})(?![\\p{L}])`, 'iu');
  for (let t = w.nextNode(); t; t = w.nextNode()) {
    const m = rx.exec(t.data);
    if (m) {
      const a = t.splitText(m.index + m[1].length);
      a.splitText(m[2].length);
      const s = document.createElement('span');
      Object.entries(css).forEach(([k, v]) => s.style.setProperty(k, v));
      a.replaceWith(s);
      s.append(a);
      return () => {
        const p = s.parentNode;
        s.replaceWith(...s.childNodes);
        if (p) p.normalize();
      };
    }
  }
  return () => {};
};

/* a request in plain words, read against the element it is about */
export function read(said, el, p) {
  const raw = said.trim();
  const low = raw
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\b(light|dark|pale|deep|bright)(er)? (?=[a-z]+)/g, (m, a, b, at, all) => (HUE[all.slice(at + m.length).match(/^[a-z]+/)[0]]
      || ALSO[all.slice(at + m.length).match(/^[a-z]+/)[0]]
      ? ''
      : m));
  const cs = getComputedStyle(el);
  const name = p.kind || 'text';
  const has = (r) => r.test(low);
  const css = {};
  const tune = [];
  const lines = [];
  const did = [];
  const tag = [];
  const no = [];
  /* exact new words */
  const q = raw.match(/["“”]([^"“”]{1,120})["“”]/) || raw.match(/['‘]([^'’]{3,120})['’]\s*$/);
  const say = raw.match(
    /\b(?:rewrite (?:it|this|the \w+)?\s*(?:as|to)|replace (?:it|this|the \w+|the text)?\s*with|(?:to|it|title|heading|text) (?:says?|reads?))\s*:?\s+(.{2,120})$/i,
  );
  const plain = el.textContent.replace(/\s+/g, ' ').trim();
  let only = null;
  const part = q && q[1].length < plain.length;
  if (part && plain.toLowerCase().includes(q[1].toLowerCase())) [, only] = q;
  const fresh = !only && ((q && q[1]) || (say && say[1]));
  if (fresh) {
    if (p.edit === false) {
      return {
        no: 'This sentence keeps its words. Try its size, weight or colour, or change the words of any title.',
      };
    }
    return {
      say: raw,
      said: raw,
      tag: 'new words',
      did: 'Your words, in the same type.',
      lines: [['Words', plain.slice(0, 26), fresh.slice(0, 40)]],
      do: (e) => {
        const was = e.innerHTML;
        e.textContent = fresh;
        return () => {
          e.innerHTML = was;
        };
      },
    };
  }

  const flip = /\b(less|not so|not as|not that|not too|too)\b/.test(low);
  if (!flip && NOT.test(low)) return null;
  const far = has(/\b(much|way|lot|huge|giant|enormous|really|very|tiny)\b/);
  /* one word only: named in the request and present in the text */
  if (!only) {
    const inText = new Set(tokens(plain));
    only = tokens(raw).find(
      (w) => w.length > 2
          && !STOP.has(w)
          && !KNOWN.some((r) => r.test(w))
          && !HUE[w]
          && !ALSO[w]
          && inText.has(w),
    ) || null;
  }

  /* size */
  const scale = p.asks
    .flatMap((a) => Object.keys(a.css || {}).concat((a.tune || []).map((t) => t.prop)))
    .find((k) => /^--(fs|ts)$/.test(k));
  const px = parseFloat(cs.fontSize);
  const exact = low.match(/(\d{2,3})\s*(?:px|pixels)/);
  const gap = has(/\b(spacing|height|leading|tracking|kerning|space|air)\b/);
  let up = !gap && has(SIZE_UP);
  let dn = !gap && has(SIZE_DN);
  if (flip) [up, dn] = [dn, up];
  if (up || dn || exact) {
    const [more, less] = far ? [1.4, 0.62] : [1.2, 0.8];
    let k = up ? more : less;
    if (exact) k = exact[1] / px;
    if (only) {
      css['font-size'] = `${k.toFixed(2)}em`;
      lines.push(['Size', `${Math.round(px)}px`, `${Math.round(px * k)}px`]);
    } else if (scale) {
      const now = parseFloat(cs.getPropertyValue(scale)) || 1;
      const to = Math.max(0.4, Math.min(1.7, now * k));
      k = to / now;
      css[scale] = +to.toFixed(3);
      tune.push({
        label: 'Scale',
        prop: scale,
        min: 0.4,
        max: 1.7,
        step: 0.01,
        val: +to.toFixed(2),
      });
    } else {
      const to = Math.max(12, Math.min(160, Math.round(px * k)));
      k = to / px;
      css['font-size'] = `${to}px`;
      tune.push({
        label: 'Size',
        prop: 'font-size',
        unit: 'px',
        min: 12,
        max: Math.max(40, to * 2),
        step: 1,
        val: to,
      });
    }
    if (Math.abs(k - 1) < 0.02) return { no: `That is as ${up ? 'large' : 'small'} as this ${name} goes here.` };
    if (!only) lines.push(['Size', `${Math.round(px)}px`, `${Math.round(px * k)}px`]);
    did.push(k > 1 ? 'larger' : 'smaller');
    tag.push(k > 1 ? 'larger' : 'smaller');
  }
  /* weight */
  up = has(W_UP);
  dn = has(W_DN) || has(/\b(normal|regular) weight\b/);
  if (flip) [up, dn] = [dn, up];
  const wt = +cs.fontWeight || 400;
  if (up || dn) {
    const to = Math.max(
      200,
      Math.min(
        900,
        up ? Math.max(wt + (far ? 400 : 220), far ? 800 : 600) : wt - (far ? 300 : 150),
      ),
    );
    if (to === wt || (up ? to < wt : to > wt)) return { no: `This ${name} is already as ${up ? 'bold' : 'thin'} as its font goes.` };
    css['font-weight'] = to;
    if (!only) {
      tune.push({
        label: 'Weight', prop: 'font-weight', min: 200, max: 900, step: 10, val: to,
      });
    }
    lines.push(['Weight', String(wt), String(to)]);
    did.push(up ? 'bolder' : 'thinner');
    tag.push(up ? 'bolder' : 'thinner');
  }
  /* colour, picked so that it reads on the ground behind it */
  const hue = hued(low);
  if (hue && p.kind === 'button') {
    const c = HUE[hue][1] || HUE[hue][0];
    const ink = ratio(c, '#FFFFFF') > 4.5 ? '#FFFFFF' : '#121B2E';
    css['background-color'] = c;
    css.color = ink;
    lines.push(['Colour', hex(cs.backgroundColor), c]);
    did.push(`${hue}, and its words read at ${ratio(c, ink).toFixed(1)} to 1`);
    tag.push(hue);
  } else if (hue) {
    const g = ground(el);
    const dark = lum(g) < 0.3;
    let c = HUE[hue][dark ? 0 : 1];
    for (let i = 0; c && i < 8 && ratio(c, g) < 4.6; i += 1) c = hex(`rgb(${rgb(c).map((v) => (dark ? v + (255 - v) * 0.12 : v * 0.9))})`);
    if (!c) {
      no.push(
        `${hue[0].toUpperCase()}${hue.slice(1)} would disappear on this ${dark ? 'dark' : 'light'} background.`,
      );
    } else {
      css.color = c;
      const n = ratio(c, g);
      lines.push(['Colour', hex(cs.color), c]);
      did.push(`${hue}, with a contrast of ${n.toFixed(1)} to 1`);
      tag.push(hue);
    }
  }
  /* style, case, family */
  const flag = (r, k, v, d) => {
    if (has(r)) {
      if (cs.getPropertyValue(k) === v) {
        no.push(`It is already ${d}.`);
        return;
      }
      css[k] = v;
      did.push(d);
      tag.push(d);
    }
  };
  flag(/\b(italic|italics|slanted)\b/, 'font-style', 'italic', 'italic');
  if (has(/\b(underlined?)\b/)) {
    css['text-decoration'] = 'underline';
    css['text-decoration-thickness'] = '.05em';
    css['text-underline-offset'] = '.12em';
    did.push('underlined');
    tag.push('underlined');
  }
  flag(
    /\b(upper ?case|all caps|caps|capitals|capital letters)\b/,
    'text-transform',
    'uppercase',
    'in capitals',
  );
  flag(/\blower ?case\b/, 'text-transform', 'lowercase', 'in lower case');
  const fam = FAMILIES.find(([r]) => has(r));
  if (fam) {
    const [, face, stack, kind] = fam;
    css['font-family'] = stack;
    lines.push(['Font', cs.fontFamily.split(',')[0].replace(/"/g, ''), face]);
    did.push(`in ${kind}`);
    tag.push(kind.slice(2));
  }
  /* spacing between letters or lines */
  const lineish = has(
    /\b(line ?height|leading|line spacing|(space|spacing|air) between (the )?lines|lines? (closer|apart|tighter|looser))\b/,
  );
  const spaced = lineish
    || has(/\b(space|room)\b.*\bletters?\b/)
    || has(
      /\b(spacing|spaced|tracking|kerning|tight|tighter|loose|looser|wider|airy|airier|air|apart|closer)\b/,
    );
  if (spaced) {
    let tight = has(/\b(tight|tighter|closer|reduce|decrease|smaller|less)\b/);
    if (/\btoo (tight|close)/.test(low)) tight = false;
    if (/\btoo (loose|wide|airy)/.test(low)) tight = true;
    if (lineish) {
      const lh = (parseFloat(cs.lineHeight) || px * 1.2) / px;
      const to = +Math.max(0.8, Math.min(2, lh + (tight ? -0.14 : 0.2))).toFixed(2);
      css['line-height'] = to;
      tune.push({
        label: 'Line height',
        prop: 'line-height',
        min: 0.8,
        max: 2,
        step: 0.01,
        val: to,
      });
      lines.push(['Line height', lh.toFixed(2), String(to)]);
      did.push(tight ? 'on closer lines' : 'on looser lines');
      tag.push(tight ? 'closer lines' : 'looser lines');
    } else {
      const ls = (parseFloat(cs.letterSpacing) || 0) / px;
      const to = +Math.max(-0.08, Math.min(0.3, ls + (tight ? -0.025 : 0.05))).toFixed(3);
      css['letter-spacing'] = `${to}em`;
      if (!only) {
        tune.push({
          label: 'Letter spacing',
          prop: 'letter-spacing',
          unit: 'em',
          min: -0.08,
          max: 0.3,
          step: 0.005,
          val: to,
        });
      }
      lines.push(['Letter spacing', `${ls.toFixed(3)}em`, `${to}em`]);
      did.push(tight ? 'tighter' : 'more widely spaced');
      tag.push(tight ? 'tighter' : 'wider');
    }
  }
  /* place */
  const al = PLACES.find(([r]) => has(r))?.[1];
  const nl = low.match(/\b(one|single|two|three|four|[1-4]) lines?\b/);
  if (al || nl) only = null;
  if (al) {
    const now = cs.textAlign.replace('start', 'left').replace('end', 'right');
    if (now === al) no.push(`It is already ${al === 'center' ? 'centred' : `on the ${al}`}.`);
    else {
      css['text-align'] = al;
      did.push(al === 'center' ? 'centred' : `aligned ${al}`);
      tag.push(al === 'center' ? 'centred' : al);
    }
  }
  if (nl) {
    const n = NUM[nl[1]] || +nl[1];
    const w = boxFor(el, n);
    if (!w) {
      no.push(
        `At this size and width it does not fit on ${n === 1 ? 'one line' : `${n} lines`}.`,
      );
    } else {
      css['max-width'] = `${w.toFixed(2)}em`;
      css.width = '100%';
      css['text-wrap'] = 'balance';
      if (cs.textAlign === 'center' || al === 'center') css['margin-inline'] = 'auto';
      did.push(`on ${n === 1 ? 'one line' : `${n} lines`}`);
      tag.push(`${n} line${n > 1 ? 's' : ''}`);
    }
  }

  if (!did.length) {
    if (no.length) return { no: no.join(' ') };
    if (
      has(
        /\b(shorter|shorten|longer|translate|rewrite|rephrase|reword|funnier|friendlier|clearer|catchier|punchier|better|formal|professional|in (french|german|italian|spanish|english))\b/,
      )
    ) {
      return {
        no:
          p.edit === false
            ? 'New words need a model, and this page has none.'
            : 'New words need a model, and this page has none. Put your own words in quotes and they go in.',
      };
    }
    return null;
  }
  const left = [
    ...new Set(
      tokens(raw).filter(
        (w) => w.length > 2
          && !STOP.has(w)
          && !HUE[w]
          && !ALSO[w]
          && w !== only?.toLowerCase()
          && !(only || '').toLowerCase().includes(w)
          && !KNOWN.some((r) => r.test(w)),
      ),
    ),
  ].slice(0, 2);
  const list = did.length > 1 ? `${did.slice(0, -1).join(', ')} and ${did[did.length - 1]}` : did[0];
  const subject = only ? `“${only[0].toUpperCase()}${only.slice(1)}”` : `The ${name}`;
  if (left.length) no.push(`“${left.join(' ')}” needs a model, so I left that out.`);
  return {
    say: `${raw} ${Date.now()}`,
    said: raw,
    tag: `${tag[0]} ${only || name}`,
    did: `${subject} is ${list}.`,
    note: no.join(' '),
    lines,
    css: only ? {} : css,
    tune: only ? null : tune,
    do: only ? wrap(only.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), css) : null,
  };
}
