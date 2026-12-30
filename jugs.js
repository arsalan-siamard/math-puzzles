const jugButtons = document.querySelectorAll('[data-action]');
const jugActions = {
  fillLarge: ([large, small]) => [5, small],
  emptyLarge: ([large, small]) => [0, small],
  fillSmall: ([large, small]) => [large, 3],
  emptySmall: ([large, small]) => [large, 0],
  pourSmall: ([large, small]) => {
    const transfer = Math.min(large, 3 - small);
    return [large - transfer, small + transfer];
  },
  pourLarge: ([large, small]) => {
    const transfer = Math.min(small, 5 - large);
    return [large + transfer, small - transfer];
  }
};

function showWater(name, amount, capacity) {
  pick('#' + name + '-water').style.height = (amount / capacity * 100) + '%';
  pick('#' + name + '-level').textContent = digits(amount) + ' لیتر';
}

function paintJugs([large, small]) {
  const won = large === 4;
  showWater('large', large, 5);
  showWater('small', small, 3);
  measure.textContent = digits(large);

  for (const button of jugButtons) {
    const [nextLarge, nextSmall] = jugActions[button.dataset.action]([large, small]);
    button.disabled = won || (nextLarge === large && nextSmall === small);
  }

  if (won) say('حل شد! پارچ ۵ لیتری دقیقاً ۴ لیتر آب دارد.', 'success');
  else say('یک پارچ را پر یا خالی کن، یا آب را بین پارچ‌ها بریز.');
}

const game = gameState(() => [0, 0], paintJugs);
for (const button of jugButtons) {
  button.onclick = () => game.move(jugActions[button.dataset.action](game.state));
}
game.reset();
