function flipLights(lights, target) {
  const row = Math.floor(target / 5);
  const column = target % 5;
  return lights.map((lit, index) => {
    const distance = Math.abs(Math.floor(index / 5) - row) + Math.abs(index % 5 - column);
    return distance <= 1 ? !lit : lit;
  });
}

function startLights() {
  // این چیدمان را با پنج حرکت از صفحهٔ خاموش می‌سازیم.
  return [1, 7, 13, 16, 24].reduce(flipLights, Array(25).fill(false));
}

function paintLights(lights) {
  const litCount = lights.filter(Boolean).length;
  measure.textContent = digits(litCount);

  drawBoard(lights.map((lit, index) => {
    const position = 'ردیف ' + digits(Math.floor(index / 5) + 1) + '، ستون ' + digits(index % 5 + 1);
    const button = gameButton(index, position + (lit ? '، روشن' : '، خاموش'), () => {
      game.move(flipLights(game.state, index));
    });
    button.className = 'light';
    button.setAttribute('aria-pressed', String(lit));
    button.disabled = litCount === 0;
    return button;
  }));
  if (litCount) say('یک چراغ را بزن و تغییر همسایه‌ها را ببین.');
  else say('حل شد! همهٔ چراغ‌ها خاموش‌اند.', 'success');
}

const game = gameState(startLights, paintLights);
game.reset();
