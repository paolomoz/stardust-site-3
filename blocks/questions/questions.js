export default function decorate(block) {
  const rows = [...block.children];
  const items = rows.map((row) => {
    const [q, a] = [...row.children];
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = q ? q.textContent.trim() : '';
    const answer = document.createElement('div');
    answer.className = 'questions-answer';
    if (a) answer.append(...a.childNodes);
    details.append(summary, answer);
    return details;
  });
  block.replaceChildren(...items);
}
