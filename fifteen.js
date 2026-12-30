function neighbors(index) {
  const column = index % 4;
  const adjacent = [];
  if (column > 0) adjacent.push(index - 1);
  if (column < 3) adjacent.push(index + 1);
  if (index >= 4) adjacent.push(index - 4);
  if (index < 12) adjacent.push(index + 4);
  return adjacent;
}

function swapTiles(tiles, first, second) {
  const next = [...tiles];
  [next[first], next[second]] = [next[second], next[first]];
  return next;
}

function inPlace(tile, index) {
  return tile === (index + 1) % 16;
}

function shuffleTiles() {
  // با حرکت‌های مجاز از چیدمان مرتب شروع می‌کنیم تا جواب داشته باشد.
  let tiles = Array.from({ length: 16 }, (_, index) => (index + 1) % 16);
  let empty = 15;
  let previous = -1;
  for (let step = 0; step < 48; step++) {
    const options = neighbors(empty).filter(index => index !== previous);
    const target = options[Math.floor(Math.random() * options.length)];
    tiles = swapTiles(tiles, empty, target);
    previous = empty;
    empty = target;
  }
  return tiles.every(inPlace) ? swapTiles(tiles, 15, 14) : tiles;
}

function paintTiles(tiles) {
  const empty = tiles.indexOf(0);
  const movable = neighbors(empty);
  const correct = tiles.filter((tile, index) => tile && inPlace(tile, index)).length;
  const won = correct === 15;
  measure.textContent = digits(correct) + ' از ۱۵';

  drawBoard(tiles.map((tile, index) => {
    const button = gameButton(index, tile ? 'کاشی ' + digits(tile) : 'خانهٔ خالی', () => {
      game.move(swapTiles(game.state, index, empty));
    });
    button.disabled = won || !movable.includes(index);
    button.className = tile ? 'tile' : 'tile empty';
    if (tile && inPlace(tile, index)) button.classList.add('in-place');
    button.textContent = tile ? digits(tile) : '';
    return button;
  }));
  say(won ? 'حل شد! همهٔ کاشی‌ها به‌ترتیب چیده شده‌اند.' : 'یکی از کاشی‌های کنار خانهٔ خالی را بزن.', won ? 'success' : '');
}

const game = gameState(shuffleTiles, paintTiles);
game.reset();
