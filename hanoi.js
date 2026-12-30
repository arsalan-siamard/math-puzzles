const diskCount = pick('#disks');
const diskColors = ['#dff6a0', '#9ad9cb', '#b9a2ff', '#ffbc87', '#faa6c1', '#a8bbfb'];
let selectedRod = null;

function startHanoi() {
  selectedRod = null;
  const count = Number(diskCount.value);
  return [Array.from({ length: count }, (_, index) => count - index), [], []];
}

function moveDisk(target) {
  const towers = game.state;
  if (target === selectedRod) {
    selectedRod = null;
    game.refresh();
    return;
  }
  if (selectedRod === null) {
    if (!towers[target].length) {
      say('اول یک میلهٔ دارای حلقه را انتخاب کن.', 'warning');
      return;
    }
    selectedRod = target;
    game.refresh();
    return;
  }

  const disk = towers[selectedRod].at(-1);
  const targetDisk = towers[target].at(-1);
  if (targetDisk && disk > targetDisk) {
    say('این حلقه از حلقهٔ بالایی مقصد بزرگ‌تر است.', 'warning');
    return;
  }

  const next = towers.map(tower => [...tower]);
  next[selectedRod].pop();
  next[target].push(disk);
  selectedRod = null;
  game.move(next);
}

function paintHanoi(towers) {
  const count = Number(diskCount.value);
  const won = towers[2].length === count;
  if (selectedRod !== null && !towers[selectedRod].length) selectedRod = null;
  measure.textContent = digits(2 ** count - 1);

  const rods = towers.map((tower, index) => {
    const rod = gameButton(index, 'میلهٔ ' + digits(index + 1) + '، ' + digits(tower.length) + ' حلقه', () => moveDisk(index));
    rod.className = 'rod';
    rod.setAttribute('aria-pressed', String(index === selectedRod));
    rod.disabled = won;

    const stack = document.createElement('span');
    stack.className = 'disk-stack';
    for (const size of tower) {
      const disk = document.createElement('span');
      disk.className = 'disk';
      disk.style.setProperty('--disk-width', (36 + 9 * size) + '%');
      disk.style.setProperty('--disk-color', diskColors[size - 1]);
      disk.textContent = digits(size);
      stack.append(disk);
    }

    const number = document.createElement('span');
    number.className = 'rod-label';
    number.textContent = digits(index + 1);
    rod.append(stack, number);
    return rod;
  });
  drawBoard(rods);
  if (won) say('حل شد! همهٔ حلقه‌ها روی میلهٔ سوم‌اند.', 'success');
  else if (selectedRod !== null) say('حلقه انتخاب شد. حالا میلهٔ مقصد را بزن.');
  else say('برای حرکت، یک میله را انتخاب کن.');
}

const game = gameState(startHanoi, paintHanoi);
diskCount.onchange = game.reset;
game.reset();
