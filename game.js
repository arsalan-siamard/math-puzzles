const pick = selector => document.querySelector(selector);
const board = pick('#board');
const statusLine = pick('#status');
const measure = pick('#measure');
const restart = pick('#restart');
const undo = pick('#undo');
const persian = new Intl.NumberFormat('fa-IR');
const digits = number => persian.format(number);

function say(message, state = '') {
  statusLine.textContent = message;
  statusLine.dataset.state = state;
}

function gameState(start, paint) {
  let state;
  const history = [];

  function refresh() {
    pick('#moves').textContent = digits(history.length);
    undo.disabled = history.length === 0;
    paint(state);
  }

  function reset() {
    state = start();
    history.length = 0;
    refresh();
  }

  restart.onclick = reset;
  undo.onclick = () => {
    if (!history.length) return;
    state = history.pop();
    refresh();
  };

  return {
    get state() { return state; },
    move(next) {
      history.push(state);
      state = next;
      refresh();
    },
    reset,
    refresh
  };
}

function gameButton(index, label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.cell = index;
  button.setAttribute('aria-label', label);
  button.onclick = action;
  return button;
}

function drawBoard(cells) {
  const focused = board.contains(document.activeElement) ? document.activeElement.dataset.cell : null;
  board.replaceChildren(...cells);
  if (focused != null) {
    const next = cells[Number(focused)];
    if (next && !next.disabled) next.focus({ preventScroll: true });
    else cells.find(cell => !cell.disabled)?.focus({ preventScroll: true });
  }
}
