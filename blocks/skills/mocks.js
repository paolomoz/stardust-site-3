/* The mock in each skill's dialog: the skill's own surface, drawn from code. Each call gives a
   new one. */
import { $, html } from '../../scripts/dom.js';
import seed from './seed.js';

/* the page before and after, under one cut */
const cut = () => `<div class="cut"><img src="${window.hlx.codeBasePath}/images/frescopa/before.webp" alt="Frescopa home page before the redesign" width="1120" height="659"><img class="after" src="${window.hlx.codeBasePath}/images/frescopa/after.webp" alt="Frescopa home page after the redesign" width="1120" height="657"><i></i><label class="vh" for="proto-cut">Slide between before and after</label><input id="proto-cut" type="range" min="0" max="100" value="50"></div>`;

export default {
  extract: () => html('<div class="m m-extract"><div class="m-bar"><i></i><i></i><i></i><span>https://www.example.com/</span></div><div class="m-in"><div class="row"><b>Brand surface</b><em>5 pages</em></div><div class="sw"><i style="background:#4b86f4"></i><i style="background:#f2c467"></i><i style="background:#d92759"></i><i style="background:#a93ff0"></i><i style="background:#f0301f"></i><i style="background:#f3ecdc"></i></div><div class="aa"><span>Aa</span><div><i></i><i></i><i></i></div></div><ul class="tags"><li>serif display</li><li>1.25 scale</li><li>radius 12px</li><li>voice: assured</li><li>gradient blob hero</li></ul></div></div>'),
  /* type the name of a site and the seed rolls, the way /stardust:direct does it */
  direct: () => {
    const m = html(`<div class="m m-direct"><div class="m-in"><form class="seed-form"><label for="seed-name">Name of your site</label><div><input id="seed-name" autocomplete="off" spellcheck="false" placeholder="Example" maxlength="40"><button class="button primary">Roll the seed</button></div></form>
<div class="hash"><code data-s="0"></code><code data-s="1"></code><code data-s="2"></code><code data-s="3"></code></div>
<dl>${['decade', 'craft', 'register', 'ground'].map((k, i) => `<div><dt>${k}</dt><dd data-s="${k}"></dd><dd data-s="b${i}"></dd></div>`).join('')}</dl></div></div>`);
    seed(m);
    return m;
  },
  prototype: () => {
    const m = html(`<div class="m m-proto"><div class="m-bar"><span class="tab">Current</span><span class="tab on">Proposed</span><em>6 viewports</em></div>${cut()}</div>`);
    const c = $('.cut', m);
    const range = $('input', c);
    const set = (v) => c.style.setProperty('--cut', `${v}%`);
    range.addEventListener('input', () => set(range.value));
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = c.getBoundingClientRect();
      range.value = ((e.clientX - b.left) / b.width) * 100;
      set(range.value);
    });
    return m;
  },
  replica: () => html('<div class="m m-replica"><div class="m-in"><div class="row"><b>gate · 2 breakpoints</b><em class="good">pixel diff ≤ 10%</em></div><div class="pair"><div><span>live</span><div class="wf"><i></i><i></i><i></i><i></i><i></i></div></div><div><span>replica</span><div class="wf r"><i></i><i></i><i></i><i></i><i></i></div></div></div><ul class="tags good"><li>structure</li><li>visuals</li><li>pixel diff</li></ul></div></div>'),
  deploy: () => html('<div class="m m-deploy"><div class="m-in"><div class="row"><b>index.html → blocks</b></div><ul class="blocks"><li>hero</li><li>cards</li><li>text</li><li>quote</li></ul><div class="row foot"><em>preview · publish · check</em></div></div></div>'),
  rollout: () => html('<div class="m m-rollout"><div class="m-in"><div class="row"><b>stardust/rollout/coverage/pages.json</b><em>delivered 112 / 134</em></div><div class="bar"><i></i></div><table><tr><td>/</td><td class="d">delivered</td></tr><tr><td>/about</td><td class="d">delivered</td></tr><tr><td>/products</td><td class="d">delivered</td></tr><tr><td>/products/beans</td><td class="d">delivered</td></tr><tr><td>/news/2026</td><td class="w">deploying</td></tr><tr><td>/contact</td><td>pending</td></tr></table><ul class="tags good"><li>shared blocks</li><li>sitemap</li><li>redirects</li><li>links</li></ul></div></div>'),
};
