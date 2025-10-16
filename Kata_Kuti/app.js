
let boxes = document.querySelectorAll(".box");
let play_again = document.querySelector("#play-again");
let restart = document.querySelector("#restart");
let results = document.querySelector("#results");
let btncontainer = document.querySelector(".btncontainer");

let turnx = true;
let gameOver = false;
let winningPattern = [];

let restartgame = () => {
    turnx = true;
    gameOver = false;
    winningPattern = [];
    enbboxes();
    play_again.classList.add("hide");
    results.classList.add("hide");
    document.querySelector(".bg").style.left = "0";
}

boxes.forEach((box) => {
    box.innerText = "";
    box.addEventListener("click", () => {
        if (!gameOver && box.innerText === "") {
            if (turnx) {
                box.innerText = "X";
                document.querySelector(".bg").style.left = "85px";
                turnx = false;
            } else {
                box.innerText = "0";
                turnx = true;
                document.querySelector(".bg").style.left = "0";
            }
            box.disabled = true;
            checkWinner();
            checkDraw();
        }
    });
});

function enbboxes() {
    boxes.forEach(box => {
        box.disabled = false;
        box.textContent = "";
        box.style.backgroundColor = ""; 
        box.style.boxShadow = "";
        box.style.color = "";
    });
}

function disboxes() {
    boxes.forEach(box => {
        box.disabled = true;
    });
}

function showwinner(winner) {
    results.innerText = winner + " Wins";
    results.classList.remove("hide");
    play_again.classList.remove("hide");
    disboxes();
    highlightWinningRow();
}

function highlightWinningRow() {
    if (winningPattern.length > 0) {
        winningPattern.forEach(index => {
            boxes[index].style.backgroundColor = "#08d9d6"; // Highlight winning boxes
            boxes[index].style.boxShadow = "0 0 8px #08d9d6";
            boxes[index].style.color = "black";
        });
    }
}

function checkWinner() {
    let winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    winningPattern = []; // Reset winning pattern

    for (let pattern of winConditions) {
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;

        if (posval1 !== "" && posval2 !== "" && posval3 !== "") {
            if (posval1 === posval2 && posval2 === posval3) {
                gameOver = true;
                winningPattern = pattern; // Store the winning pattern
                showwinner(posval1);
                return; // Exit the loop early as we found a winner
            }
        }
    }
}

function checkDraw() {
    if (!gameOver) {
        let draw = true;
        boxes.forEach(box => {
            if (box.innerText === "") draw = false;
        });

        if (draw) {
            gameOver = true;
            results.innerText = "Match Draw";
            results.classList.remove("hide");
            play_again.classList.remove("hide");
        }
    }
}

restart.addEventListener("click", restartgame);
play_again.addEventListener("click", restartgame);
