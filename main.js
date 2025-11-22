const cells = document.querySelectorAll(".cell");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
const human = "X";
const ai = "O";

const winCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

cells.forEach((cell) => cell.addEventListener("click", handleClick));

resetBtn.addEventListener("click", resetGame);

function handleClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "") return;

  makeMove(index, human);

  if (!checkWinner(board, human) && !isTie()) {
    const bestMove = minimax(board, ai).index;
    makeMove(bestMove, ai);
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
}

function checkWinner(b, player) {
  return winCombos.some((combo) => combo.every((i) => b[i] === player));
}

function emptyIndices(b) {
  return b.map((v, i) => (v === "" ? i : null)).filter((v) => v !== null);
}

function isTie() {
  if (emptyIndices(board).length === 0) {
    return true;
  }
  return false;
}

/* ---------- Мінімакс ---------- */
function minimax(newBoard, player) {
  const availSpots = emptyIndices(newBoard);

  if (checkWinner(newBoard, human)) {
    return { score: -10 };
  }
  if (checkWinner(newBoard, ai)) {
    return { score: 10 };
  }
  if (availSpots.length === 0) {
    return { score: 0 };
  }

  const moves = [];

  for (let i = 0; i < availSpots.length; i++) {
    const move = {};
    move.index = availSpots[i];

    newBoard[availSpots[i]] = player;

    if (player === ai) {
      const result = minimax(newBoard, human);
      move.score = result.score;
    } else {
      const result = minimax(newBoard, ai);
      move.score = result.score;
    }

    newBoard[availSpots[i]] = "";
    moves.push(move);
  }

  let bestMove;
  if (player === ai) {
    let bestScore = -Infinity;
    moves.forEach((m, i) => {
      if (m.score > bestScore) {
        bestScore = m.score;
        bestMove = i;
      }
    });
  } else {
    let bestScore = Infinity;
    moves.forEach((m, i) => {
      if (m.score < bestScore) {
        bestScore = m.score;
        bestMove = i;
      }
    });
  }

  return moves[bestMove];
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach((c) => (c.textContent = ""));
}
