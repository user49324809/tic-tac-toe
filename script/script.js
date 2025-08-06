const board = document.getElementById('board');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const resetScoreBtn = document.getElementById('reset-score');
const toggleThemeBtn = document.getElementById('toggle-theme');
const modeRadios = document.querySelectorAll('input[name="mode"]');
const scoreBoard = document.querySelector('.scoreboard');
let cells = [];
let currentPlayer = 'X';
let isGameOver = false;
let scores = { X: 0, O: 0 };
let mode = 'human'; // 'human' или 'ai'
function updateScoreBoard() {
  scoreBoard.textContent = `Счёт — X: ${scores.X} | O: ${scores.O}`;
}
function createBoard() {
  board.innerHTML = '';
  cells = [];
  isGameOver = false;
  currentPlayer = 'X';
  status.textContent = `Ходит: ${currentPlayer}`;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
    cells.push(cell);
  }

  updateScoreBoard();
}

function handleCellClick(e) {
  const cell = e.target;
  if (cell.textContent || isGameOver) return;
  makeMove(cell, currentPlayer);
  if (mode === 'ai' && !isGameOver && currentPlayer === 'O') {
    setTimeout(aiMove, 300);
  }
}

function makeMove(cell, player) {
  cell.textContent = player;
  const winCombo = checkWinner();
  if (winCombo) {
    status.textContent = `Победил: ${player}`;
    isGameOver = true;
    highlightWinningCells(winCombo);
    scores[player]++;
    updateScoreBoard();
  } else if (isDraw()) {
    status.textContent = 'Ничья!';
    isGameOver = true;
  } else {
    currentPlayer = player === 'X' ? 'O' : 'X';
    status.textContent = `Ходит: ${currentPlayer}`;
  }
}

function checkWinner() {
  const winCombos = [
    [0,1,2],[3,4,5],[6,7,8], 
    [0,3,6],[1,4,7],[2,5,8], 
    [0,4,8],[2,4,6]        
  ];

  for (let combo of winCombos) {
    const [a,b,c] = combo;
    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[b].textContent === cells[c].textContent
    ) {
      return combo;
    }
  }
  return null;
}

function highlightWinningCells(combo) {
  combo.forEach(i => cells[i].classList.add('win'));
}

function isDraw() {
  return cells.every(cell => cell.textContent) && !checkWinner();
}

function aiMove() {
  const emptyCells = cells.filter(cell => !cell.textContent);
  if (emptyCells.length === 0) return;
  const choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(choice, 'O');
}

restartBtn.addEventListener('click', () => {
  createBoard();
});

resetScoreBtn.addEventListener('click', () => {
  scores = { X: 0, O: 0 };
  updateScoreBoard();
  createBoard();
});

toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleThemeBtn.textContent = document.body.classList.contains('dark') ? 'Светлая тема' : 'Тёмная тема';
});

modeRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    mode = document.querySelector('input[name="mode"]:checked').value;
    createBoard();
  });
});
//Инициализация
createBoard();