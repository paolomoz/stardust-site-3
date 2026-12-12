/* Stardust Live: version "Stardust block test" (2026-12-12) */
export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'facts-list';

  [...block.children].forEach((row) => {
    const [labelCell, lineCell] = row.children;
    if (!labelCell && !lineCell) return;

    const item = document.createElement('li');
    item.className = 'facts-item';

    const label = document.createElement('p');
    label.className = 'facts-label';
    label.textContent = labelCell ? labelCell.textContent.trim() : '';

    const line = document.createElement('p');
    line.className = 'facts-line';
    if (lineCell) {
      const inner = lineCell.querySelector('p');
      line.innerHTML = (inner || lineCell).innerHTML.trim();
    }

    item.append(label, line);
    list.append(item);
  });

  block.replaceChildren(list);
}
