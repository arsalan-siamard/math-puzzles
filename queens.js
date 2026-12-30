const sizeSelector = pick('#size');

function queenConflicts(queens, size) {
  const conflicts = new Set();
  for (let first = 0; first < queens.length; first++) {
    for (const second of queens.slice(first + 1)) {
      const rows = Math.abs(Math.floor(queens[first] / size) - Math.floor(second / size));
      const columns = Math.abs(queens[first] % size - second % size);
      if (rows === 0 || columns === 0 || rows === columns) {
        conflicts.add(queens[first]);
        conflicts.add(second);
      }
    }
  }
  return conflicts;
}

function toggleQueen(index) {
  const queens = game.state;
  if (queens.includes(index)) {
    game.move(queens.filter(queen => queen !== index));
  } else if (queens.length < Number(sizeSelector.value)) {
    game.move([...queens, index]);
  } else {
    say('اول یکی از وزیرها را بردار تا بتوانی وزیر دیگری بگذاری.', 'warning');
  }
}

function paintQueens(queens) {
  const size = Number(sizeSelector.value);
  const conflicts = queenConflicts(queens, size);
  const won = queens.length === size && !conflicts.size;
  measure.textContent = digits(queens.length) + ' از ' + digits(size);
  board.style.setProperty('--size', size);
  drawBoard(Array.from({ length: size * size }, (_, index) => {
    const row = Math.floor(index / size);
    const column = index % size;
    const occupied = queens.includes(index);
    const label = 'ردیف ' + digits(row + 1) + '، ستون ' + digits(column + 1);
    const button = gameButton(index, label + (occupied ? '، وزیر' : '، خالی'), () => toggleQueen(index));
    button.className = (row + column) % 2 ? 'square dark' : 'square';
    if (conflicts.has(index)) button.classList.add('conflict');
    button.setAttribute('aria-pressed', String(occupied));
    button.textContent = occupied ? '♛' : '';
    button.disabled = won;
    return button;
  }));

  if (won) say('حل شد! هیچ وزیری وزیر دیگری را تهدید نمی‌کند.', 'success');
  else if (conflicts.size) say(digits(conflicts.size) + ' وزیر در معرض حمله‌اند.', 'warning');
  else say('برای گذاشتن یا برداشتن وزیر روی یک خانه بزن.');
}

const game = gameState(() => [], paintQueens);
sizeSelector.onchange = game.reset;
game.reset();
