let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;
let isWinner = false;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count += 1;
    checkWinner();
  });
});

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let position0 = boxes[pattern[0]].innerText;
    let position1 = boxes[pattern[1]].innerText;
    let position2 = boxes[pattern[2]].innerText;

    if (position0 != "" && position1 != "" && position2 != "") {
      if (position0 == position1 && position1 == position2) {
        showWinner(position0);
        isWinner = true;
      }
    }
  }
  if (count === 9 && !isWinner) {
    msg.innerText = `Your game is draw, reset to continue`;
    msgContainer.classList.remove("hide");
    disableBoxes();
  }
};

const resetGame = () => {
  turnO = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
  count = 0;
  isWinner = false;
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
