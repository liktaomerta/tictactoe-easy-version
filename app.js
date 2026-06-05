let turnOfPlayerOne = true;
let gameActive = true;
const signOfPlayerOne = "✖️";
const signOfPlayerTwo = "⭕";

const boxes = document.querySelectorAll(".box");

function checkIfEmpty(value) {
  return value.innerText === "";
}

let objectOfBoxes = {};
for (let i = 0; i < boxes.length; i++) {
  objectOfBoxes[i] = boxes[i];
}

function init() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function () {
      if (!gameActive) {
        return;
      }
      const clickedBox = boxes[i];

      if (checkIfEmpty(clickedBox)) {
        if (turnOfPlayerOne) {
          clickedBox.innerText = signOfPlayerOne;
        } else {
          clickedBox.innerText = signOfPlayerTwo;
        }

        turnOfPlayerOne = !turnOfPlayerOne;

        checkWinner();
      }
    });
  }
}

function declareWinner(message) {
  gameActive = false;
  alert(message);
}

function checkWinner() {
  const b0 = objectOfBoxes[0].innerText;
  const b1 = objectOfBoxes[1].innerText;
  const b2 = objectOfBoxes[2].innerText;
  const b3 = objectOfBoxes[3].innerText;
  const b4 = objectOfBoxes[4].innerText;
  const b5 = objectOfBoxes[5].innerText;
  const b6 = objectOfBoxes[6].innerText;
  const b7 = objectOfBoxes[7].innerText;
  const b8 = objectOfBoxes[8].innerText;

  const winningCombinations = [
    [b0, b1, b2],
    [b3, b4, b5],
    [b6, b7, b8],
    [b0, b3, b6],
    [b1, b4, b7],
    [b2, b5, b8],
    [b0, b4, b8],
    [b2, b4, b6],
  ];

  for (let i = 0; i < winningCombinations.length; i++) {
    const [comboA, comboB, comboC] = winningCombinations[i];

    if (comboA === comboB && comboB === comboC && comboC !== "") {
      if (!turnOfPlayerOne) {
        declareWinner("Player 1 (X) wins!");
      } else {
        declareWinner("Player 2 (O) wins!");
      }
      return;
    }
  }

  let allFull = true;
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].innerText === "") {
      allFull = false;
    }
  }

  if (allFull) {
    declareWinner("It's a draw!");
  }
}

init();
