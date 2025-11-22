const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createBoard() {
  board.innerHTML = "";
  cells.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = index;
    cell.addEventListener("click", onCellClick);
    board.appendChild(cell);
  });
}

createBoard();

function onCellClick(e) {
  const index = e.target.dataset.index;

  if (cells[index] !== "" || gameOver) return;

  cells[index] = "X";
  e.target.textContent = "X";
  if (checkWinner("X")) return endGame("Ви виграли!");
  if (isDraw()) return endGame("Нічия!");

  statusText.textContent = "Хід комп'ютера…";
  setTimeout(computerMove, 500);
}

function computerMove() {
  let emptyCells = cells
    .map((val, idx) => (val === "" ? idx : null))
    .filter((v) => v !== null);

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  cells[randomIndex] = "O";

  const cellElement = document.querySelector(`[data-index="${randomIndex}"]`);
  cellElement.textContent = "O";

  if (checkWinner("O")) return endGame("Комп'ютер виграв!");
  if (isDraw()) return endGame("Нічия!");

  statusText.textContent = "Ваш хід (X)";
}

function checkWinner(player) {
  return winPatterns.some((pattern) =>
    pattern.every((i) => cells[i] === player)
  );
}

function isDraw() {
  return cells.every((cell) => cell !== "");
}

function endGame(message) {
  statusText.textContent = message;
  gameOver = true;
}

restartBtn.addEventListener("click", () => {
  cells = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  statusText.textContent = "Ваш хід (X)";
  createBoard();
});
