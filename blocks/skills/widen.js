/* Cards in a row: the one under the pointer or in focus takes the width.
   On touch the first tap opens it, the second goes in. */
export default function widen(row, cards) {
  const pick = (card) => cards.forEach((c) => c.classList.toggle('on', c === card));
  let ready = null;
  pick(cards[0]);
  cards.forEach((card) => {
    card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(card); });
    card.addEventListener('pointerdown', (e) => { ready = e.pointerType === 'mouse' || card.classList.contains('on'); });
    card.addEventListener('focusin', () => pick(card));
  });
  row.addEventListener('click', (e) => {
    const card = e.target.closest('.skill');
    if (card && ready === false) {
      e.stopPropagation();
      pick(card);
    }
    ready = null;
  }, true);
}
