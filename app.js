let boxes = document.querySelectorAll(".box");
let player = "O";
let resetBtn = document.querySelector("#reset-btn");
let msgPara = document.querySelector("#msg-para");
let newGameBtn = document.querySelector("#newGameBtn");
let msgContainer = document.querySelector(".msg-container");
let isWinnerPresent = false;
let noOfClicks = 0;

const winningPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
];

let resetGame = () => {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = false;
    box.classList.remove("X", "O");
  });
  player = "O";
  msgPara.textContent = "";
  msgContainer.classList.add("hide");
  msgContainer.classList.remove("msg-container");
  isWinnerPresent = false;
  noOfClicks = 0;
};

const checkWinner = () => {
  for (const pattern of winningPatterns) {
    let pattern0 = boxes[pattern[0]].textContent;
    let pattern1 = boxes[pattern[1]].textContent;
    let pattern2 = boxes[pattern[2]].textContent;

    if (pattern0 === pattern1 && pattern0 === pattern2 && pattern0 !== "") {
      isWinnerPresent = true;
      msgPara.textContent = `Player ${pattern0} is the Winner`;
      msgContainer.classList.remove("hide");

      boxes.forEach((box) => {
        if (box.textContent === "") {
          box.disabled = true;
        }
      });

      return;
    }
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (player === "O") {
      player = "X";
      box.textContent = player;
      box.classList.add("X");
    } else {
      player = "O";
      box.textContent = "O";
      box.classList.add("O");
    }
    box.disabled = true;
    checkWinner();
    noOfClicks += 1;
    if (noOfClicks === 9 && !isWinnerPresent) {
      msgPara.textContent = `Match has been drawn. Click on New game button to continue`;
      msgContainer.classList.remove("hide");
    }
  });
});

resetBtn.addEventListener("click", () => {
  resetGame();
});

newGameBtn.addEventListener("click", () => {
  resetGame();
});
