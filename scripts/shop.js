/* The demo shop: a page the overlay can change, drawn from code because it stands for "your
   page". Its words and pictures are
   part of the demo, not content of this site. */
import { loadCSS } from './aem.js';

const img = (name) => `${window.hlx.codeBasePath}/images/shop/${name}.webp`;

/* one promise for every caller: loadCSS answers at once when the link is there, loaded or not */
let styles;
export const loadShopStyles = () => {
  styles = styles || loadCSS(`${window.hlx.codeBasePath}/styles/shop.css`);
  return styles;
};

/* live: its parts can be selected (they are named and in the tab order) */
export const shop = (live = false) => {
  const lp = (name, tab = true) => (live ? ` data-lp="${name}"${tab ? ' tabindex="0"' : ''}` : '');
  const cards = [['beans', 'Single origin', 'Three farms, one harvest.'], ['machine', 'Machines', 'Steel, heat and nine bars.'], ['cup', 'Cups', 'Thrown by hand in stoneware.']];
  return `<div class="sh-top"><b>Frescopa</b><span>Coffee</span><span>Tea</span><span>Machines</span><span>Accessories</span></div>
<div class="sh-hero"${lp('hero')}><div class="sh-copy"><p class="sh-h"${lp('title')}>Your perfect coffee is four questions away</p><p class="sh-p"${lp('text')}>Tell us how you make it and when you drink it. We match you with a roast.</p><span class="sh-b"${lp('button')}>Start the quiz</span></div><img src="${img('hero')}" alt="" loading="lazy" width="1400" height="788"></div>
<div class="sh-cards"${lp('cards')}>${cards.map(([i, a, b]) => `<div class="sh-c"><img src="${img(i)}" alt="" loading="lazy" width="640" height="481"><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
};

/* what each part answers to. also: other words for the same request; css: what changes; tune: the
   sliders that follow */
export const shopParts = {
  title: {
    name: 'Heading',
    path: 'Hero',
    kind: 'title',
    icon: 'text',
    edit: true,
    asks: [
      {
        say: 'Make the title bolder',
        tag: 'bolder title',
        also: 'heavier weight strong',
        did: 'The title is heavier, in the same size.',
        lines: [['Weight', '400', '680']],
        css: { 'font-weight': 680 },
        tune: [{
          label: 'Weight', prop: 'font-weight', min: 300, max: 800, step: 10, val: 680,
        }, {
          label: 'Line height', prop: 'line-height', min: 0.86, max: 1.3, step: 0.01, val: 1.02,
        }],
      },
      {
        say: 'Set it like a poster',
        tag: 'poster title',
        also: 'bigger large size huge',
        did: 'Larger and tighter; it still breaks in three lines.',
        lines: [['Scale', '1', '1.22']],
        css: { '--ts': 1.22, 'letter-spacing': '-.035em', 'line-height': 0.94 },
        tune: [{
          label: 'Scale', prop: '--ts', min: 0.7, max: 1.4, step: 0.01, val: 1.22,
        }],
      }],
  },
  text: {
    name: 'Text',
    path: 'Hero',
    icon: 'text',
    edit: true,
    asks: [{
      say: 'Say it shorter', tag: 'shorter text', also: 'shorten words copy brief', did: 'One sentence instead of two.', do: (el) => { const was = el.innerHTML; el.textContent = 'Four answers, one roast that fits.'; return () => { el.innerHTML = was; }; },
    }],
  },
  button: {
    name: 'Button',
    path: 'Hero',
    kind: 'button',
    icon: 'box',
    edit: true,
    asks: [{
      say: 'Make the button rounder',
      tag: 'rounder button',
      also: 'pill corner radius round',
      did: 'Full corners, same height.',
      lines: [['Radius', '3px', '28px']],
      css: { 'border-radius': '28px' },
      tune: [{
        label: 'Radius', prop: 'border-radius', unit: 'px', min: 0, max: 30, step: 1, val: 28,
      }, {
        label: 'Side padding', prop: '--bp', unit: 'px', min: 14, max: 56, step: 1, val: 30,
      }],
    },
    {
      say: 'Make the button larger',
      tag: 'larger button',
      also: 'bigger size',
      did: 'A third larger. It is now easy to hit with a thumb.',
      lines: [['Height', '41px', '54px']],
      css: { 'font-size': '18px', 'padding-block': '15px' },
      tune: [{
        label: 'Text size', prop: 'font-size', unit: 'px', min: 13, max: 24, step: 1, val: 18,
      }],
    }],
  },
  hero: {
    name: 'Hero',
    icon: 'box',
    kind: 'section',
    asks: [
      {
        say: 'Try a quieter background',
        tag: 'quieter hero',
        also: 'lighter calm ground colour color',
        did: 'The ground is lighter and the photo keeps the lead.',
        lines: [['Background', '#C9D3C4', '#EFECE6']],
        css: { 'background-color': '#EFECE6' },
        tune: [{
          label: 'Padding', prop: '--hp', unit: 'px', min: 16, max: 90, step: 1, val: 48,
        }],
      },
      {
        say: 'Make it an evening page',
        tag: 'evening hero',
        also: 'dark night darker',
        did: 'Dark green ground, cream type. Contrast is 12 to 1.',
        lines: [['Background', '#C9D3C4', '#1D2B24'], ['Text', '#1D2B24', '#F1EBDD']],
        css: {
          'background-color': '#1D2B24', '--ink': '#F1EBDD', '--btn': '#F1EBDD', '--btnt': '#1D2B24',
        },
      }],
  },
  cards: {
    name: 'Cards',
    icon: 'box',
    kind: 'block',
    asks: [{
      say: 'Give the cards more air',
      tag: 'airier cards',
      also: 'gap spacing space apart',
      did: 'More room between the cards, softer corners.',
      lines: [['Gap', '14px', '34px'], ['Corners', '0', '14px']],
      css: { '--g': '34px', '--cr': '14px' },
      tune: [{
        label: 'Gap', prop: '--g', unit: 'px', min: 4, max: 60, step: 1, val: 34,
      }, {
        label: 'Corners', prop: '--cr', unit: 'px', min: 0, max: 32, step: 1, val: 14,
      }],
    }],
  },
};

/* the directions the board can draw */
export const looks = {
  evening: {
    name: 'Evening', sub: 'a direction', cls: 's-evening', say: 'A darker page for the evening menu', also: 'dark night', did: 'Evening: dark green ground, cream type, the photo as the only light.',
  },
  editorial: {
    name: 'Editorial', sub: 'a direction', cls: 's-editorial', say: 'More like a magazine', also: 'editorial centred type', did: 'Editorial: the title takes the full width, the photo runs under it.',
  },
  poster: {
    name: 'Poster', sub: 'a direction', cls: 's-poster', say: 'Let the photo fill the screen', also: 'picture image full bleed', did: 'Poster: the photo is the page, the words sit on the plaster.',
  },
  offer: {
    name: 'Shop first', sub: 'a direction', cls: 's-offer', say: 'Put the products first', also: 'cards shop offer', did: 'Shop first: the three products open the page, the quiz follows.',
  },
};
