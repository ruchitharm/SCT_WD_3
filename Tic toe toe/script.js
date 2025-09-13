const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let running = true;
let mode = "pvp"; // default Player vs Player

document.querySelectorAll('input[name="mode"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    mode = e.target.value;
    restartGame();
  });
});

cells.forEach(cell => cell.addEventListener("click", cellClicked));
restartBtn.addEventListener("click", restartGame);

function cellClicked() {
  const index = this.getAttribute("data-index");

  if (board[index] !== "" || !running) return;

  updateCell(this, index);

  if (checkWinner()) {
    statusText.textContent = `${currentPlayer} Wins!`;
    running = false;
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "Draw!";
    running = false;
  } else {
    changePlayer();

    // If Player vs Computer and it's O's turn
    if (mode === "pvc" && currentPlayer === "O" && running) {
      setTimeout(computerMove, 500);
    }
  }
}

function updateCell(cell, index) {
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("taken");
}

function changePlayer() {
  currentPlayer = (currentPlayer === "X") ? "O" : "X";
  statusText.textContent = `Turn: ${currentPlayer}`;
}

function checkWinner() {
  const winConditions = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // cols
    [0,4,8], [2,4,6]           // diagonals
  ];
  return winConditions.some(condition =>
    condition.every(index => board[index] === currentPlayer)
  );
}

function computerMove() {
  let available = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
  let choice = available[Math.floor(Math.random() * available.length)];
  updateCell(cells[choice], choice);

  if (checkWinner()) {
    statusText.textContent = `${currentPlayer} Wins!`;
    running = false;
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

function restartGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  running = true;
  statusText.textContent = `Turn: ${currentPlayer}`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}
