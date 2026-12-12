/* Stardust Live: version "Stardust place test" (2026-12-12) */
export default function decorate(block) {
  const rows = [...block.children];
  const list = document.createElement('ol');
  list.className = 'timeline-list';

  rows.forEach((row) => {
    const cells = [...row.children];
    const label = (cells[0]?.textContent || '').trim();
    const description = (cells[1]?.textContent || '').trim();
    if (!label) return;

    const item = document.createElement('li');
    item.className = 'timeline-step';

    const dot = document.createElement('span');
    dot.className = 'timeline-dot';
    dot.setAttribute('aria-hidden', 'true');

    const text = document.createElement('div');
    text.className = 'timeline-text';

    const labelEl = document.createElement('p');
    labelEl.className = 'timeline-label';
    labelEl.textContent = label;
    text.append(labelEl);

    if (description) {
      const descEl = document.createElement('p');
      descEl.className = 'timeline-description';
      descEl.textContent = description;
      text.append(descEl);
    }

    item.append(dot, text);
    list.append(item);
  });

  list.style.setProperty('--timeline-count', Math.max(list.children.length, 1));
  block.replaceChildren(list);

  // on phones the vertical line stops at the last dot
  const measure = () => {
    const el = list.lastElementChild;
    if (!el) return;
    list.style.setProperty('--timeline-last-height', `${el.offsetHeight}px`);
  };
  if (window.ResizeObserver) {
    new ResizeObserver(measure).observe(list);
  } else {
    measure();
  }
}
