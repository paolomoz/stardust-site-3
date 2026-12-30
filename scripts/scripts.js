import {
  loadHeader,
  loadFooter,
  decorateIcons,
  decorateSections,
  decorateBlocks,
  decorateTemplateAndTheme,
  waitForFirstImage,
  loadSection,
  loadSections,
  loadCSS,
  getMetadata,
} from './aem.js';

if (window.trustedTypes && window.trustedTypes.createPolicy) {
  const innerTT = window.trustedTypes.createPolicy('tt-inner', {
    createHTML: (s) => s, // avoid stack overflow
  });

  window.trustedTypes.createPolicy('default', {
    createHTML: (input, type, sink) => {
      let processedInput = input;
      if (/srcdoc\s*=/i.test(processedInput)) {
        const doc = new DOMParser().parseFromString(innerTT.createHTML(processedInput), 'text/html');
        doc.querySelectorAll('iframe[srcdoc]').forEach((el) => el.removeAttribute('srcdoc'));
        processedInput = doc.body.innerHTML;
      }
      if (sink.includes('createContextualFragment') || sink.includes('Document write')) {
        const doc = new DOMParser().parseFromString(innerTT.createHTML(processedInput), 'text/html');
        doc.querySelectorAll('script').forEach((el) => el.remove());
        processedInput = doc.body.innerHTML;
      }
      return processedInput;
    },
    createScriptURL: (input) => input,
    createScript: (input) => input,
  });
}

// Same-page links are authored against the site root ("/#install"): where the target is on this
// page they jump in place, also on a preview path.
document.addEventListener('click', (ev) => {
  if (ev.defaultPrevented || ev.button) return;
  if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  const a = ev.target.closest && ev.target.closest('a[href^="/#"]');
  const id = a && a.getAttribute('href').slice(2);
  const target = id && document.getElementById(id);
  if (!target) return;
  ev.preventDefault();
  target.scrollIntoView();
  if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
});

// where the visitor was: a reload or a step back returns there once the sections are in
const PLACE = `place:${window.location.pathname}`;
window.addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem(PLACE, String(Math.round(window.scrollY)));
  } catch (e) { /* do nothing */ }
});

/**
 * load fonts.css and set a session storage flag
 */
async function loadFonts() {
  await loadCSS(`${window.hlx.codeBasePath}/styles/fonts.css`);
  try {
    if (!window.location.hostname.includes('localhost')) sessionStorage.setItem('fonts-loaded', 'true');
  } catch (e) {
    // do nothing
  }
}

/**
 * A paragraph that holds only a link in <strong> or <em> is a button: primary or secondary.
 * @param {Element} main The container element
 */
function decorateButtons(main) {
  main.querySelectorAll('p > strong:only-child > a:only-child, p > em:only-child > a:only-child').forEach((a) => {
    const mark = a.parentElement;
    const p = mark.parentElement;
    if (p.textContent.trim() !== a.textContent.trim() || a.querySelector('code, picture')) return;
    a.classList.add('button', mark.tagName === 'STRONG' ? 'primary' : 'secondary');
    p.classList.add('button-wrapper');
    // a place that is not there yet is authored as #soon: the button looks final and goes nowhere
    if (a.getAttribute('href') === '#soon') {
      a.removeAttribute('href');
      a.setAttribute('role', 'link');
      a.setAttribute('aria-disabled', 'true');
      a.title = 'Coming soon';
    }
  });
}

/**
 * Sections with the style dawn or dusk open with a band where the night turns into day, or the day
 * into night. The band keeps its height from the start; the signature is painted into it later.
 * @param {Element} main The container element
 */
function decorateSkies(main) {
  main.querySelectorAll(':scope > .section:is(.dawn, .dusk)').forEach((section) => {
    const sky = document.createElement('div');
    sky.className = 'sky';
    section.prepend(sky);
  });
}

async function paintSkies(main) {
  const skies = [...main.querySelectorAll('.section > .sky')];
  if (!skies.length) return;
  const { signature } = await import('./signature.js');
  skies.forEach((sky) => {
    const dawn = sky.parentElement.classList.contains('dawn');
    const light = dawn ? { tone: 'dawn', seed: 1, max: 0.8 } : { tone: 'nightfall', seed: 3 };
    sky.append(signature('dawn', { ...light, hears: sky }));
  });
}

/**
 * Builds all synthetic blocks in a container element.
 * @param {Element} main The container element
 */
function buildAutoBlocks(main) {
  try {
    // auto load `*/fragments/*` references
    const fragments = [...main.querySelectorAll('a[href*="/fragments/"]')].filter((f) => !f.closest('.fragment'));
    if (fragments.length > 0) {
      // eslint-disable-next-line import/no-cycle
      import('../blocks/fragment/fragment.js').then(({ loadFragment }) => {
        fragments.forEach(async (fragment) => {
          try {
            const { pathname } = new URL(fragment.href);
            const frag = await loadFragment(pathname);
            fragment.parentElement.replaceWith(...frag.children);
          } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Fragment loading failed', error);
          }
        });
      });
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Auto Blocking failed', error);
  }
}

/**
 * Decorates the main element.
 * @param {Element} main The main element
 */
// eslint-disable-next-line import/prefer-default-export
export function decorateMain(main) {
  decorateIcons(main);
  buildAutoBlocks(main);
  decorateButtons(main);
  decorateSections(main);
  decorateSkies(main);
  decorateBlocks(main);
}

/**
 * Loads everything needed to get to LCP.
 * @param {Element} doc The container element
 */
async function loadEager(doc) {
  document.documentElement.lang = 'en';
  decorateTemplateAndTheme();
  const main = doc.querySelector('main');
  if (main) {
    decorateMain(main);
    document.body.classList.add('appear');
    await loadSection(main.querySelector('.section'), waitForFirstImage);
  }
  try {
    /* if desktop (proxy for fast connection) or fonts already loaded, load fonts.css */
    if (window.innerWidth >= 900 || sessionStorage.getItem('fonts-loaded')) {
      loadFonts();
    }
  } catch (e) {
    // do nothing
  }
}

/**
 * Loads everything that doesn't need to be delayed.
 * @param {Element} doc The container element
 */
async function loadLazy(doc) {
  // a page with nav or footer "off" stands alone
  const header = doc.querySelector('body > header');
  if (getMetadata('nav') === 'off') header.remove();
  else loadHeader(header);

  const main = doc.querySelector('main');
  await loadSections(main);

  const { hash } = window.location;
  const element = hash ? doc.getElementById(hash.substring(1)) : false;
  if (hash && element) element.scrollIntoView();
  else {
    // the sections load one after the other, so the browser's own restoration stops wherever the
    // page ended at the time
    try {
      const nav = performance.getEntriesByType('navigation')[0];
      const y = Number(sessionStorage.getItem(PLACE)) || 0;
      if (nav && nav.type !== 'navigate' && y > 0) window.scrollTo({ top: y, behavior: 'instant' });
    } catch (e) { /* do nothing */ }
  }
  // the page is whole: Stardust Live can take in the parts below the hero (scripts/page-live.js)
  window.sectionsLoaded = true;
  window.dispatchEvent(new Event('sections:loaded'));
  if (main) paintSkies(main);

  const footer = doc.querySelector('body > footer');
  if (getMetadata('footer') === 'off') footer.remove();
  else loadFooter(footer);

  loadCSS(`${window.hlx.codeBasePath}/styles/lazy-styles.css`);
  loadFonts();
}

/**
 * Loads everything that happens a lot later,
 * without impacting the user experience.
 */
function loadDelayed() {
  import('./consent-check.js');
  // load anything that can be postponed to the latest here
}

async function loadPage() {
  await loadEager(document);
  await loadLazy(document);
  loadDelayed();
}

loadPage();
