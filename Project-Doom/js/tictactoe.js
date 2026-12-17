const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const streakText = document.getElementById("streak");
const progressFill = document.getElementById("progress-fill");
const restartButton = document.getElementById("restart");
const followUpButton = document.getElementById("follow-up");
const resultSection = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const claimStonesButton = document.getElementById("claim-stones");


const playerImage = "../images/tic%20tac%20toe/tic%20tac%20toe%20iron%20man.png";
const doomImage = "../images/tic%20tac%20toe/tic%20tac%20toe%20doom.png";

const winningTarget = 6;
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const stoneIDs = [
    "power-stone", "space-stone", "reality-stone", "soul-stone", "time-stone", "mind-stone"
];





let board = ["", "", "", "", "", "", "", "", ""];
let streak = Number(localStorage.getItem("streak")) || 0;
let gameActive = true;
let playerTurn = true;



function updateProgress(){
    streakText.textContent = streak + " / " + winningTarget;
    progressFill.style.width = (streak / winningTarget * 100) + "%";
    localStorage.setItem("streak", streak);

}






function unlockStones(){
    stoneIDs.forEach(function(id){
        document.getElementById(id).classList.add("unlocked");
    });
    followUpButton.disabled = false;
    claimStonesButton.style.display = "inline-block";
    statusText.textContent = "ALL SIX STONES UNCLOCKED!";
}



function checkWinner(player){
    return winningConditions.some(function(condition){
        return condition.every(function(index) {
            return board[index] === player;
        });
    });
}



function checkDraw(){
    return board.every(function(cell){
        return cell !== "";
    });
}



function showImage(index, imagePath, altText){
    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = altText;
    cells[index].appendChild(image);
    cells[index].disabled = true;

}





function handleCellClick(event){
    const index = Number(event.currentTarget.dataset.index);

    if (!gameActive || !playerTurn || board[index] !== "") return;

    board[index] = "X";
    showImage(index, playerImage, "Player");

  if (checkWinner("X")){
    endGame("win");
    return;
  }

  if (checkDraw()){
    endGame("draw");
    return;
  }

    playerTurn = false;
    statusText.textContent = "DOOM's TURN...";

    setTimeout(doomMove, 600);
}

function doomMove(){
    if (!gameActive) return;

    let available = [];

    board.forEach(function(cell, index){
        if (cell === "") available.push(index);
    });

    const index = available[Math.floor(Math.random() * available.length)];

    board[index] = "0";
    showImage(index, doomImage, "DOCTOR DOOM");

    if (checkWinner("0")){
        endGame("loss");
        return;
    }

    if (checkDraw()) {
        endGame("draw");
        return;
    }

    playerTurn = true;
    statusText.textContent = "YOUR TURN ";
}



function endGame(result){
    gameActive = false;
    playerTurn = false;
    resultSection.style.display = "block";

    if (result === "win"){
        streak++;

        resultTitle.textContent = "VICTORY";
        resultMessage.textContent = "YOU ARE WORTHY";

        if (streak >= winningTarget) {
            streak = winningTarget;
            unlockStones();

            resultTitle.textContent = "ALL SIX INFINITY STONES ARE YOURS!";
            resultMessage.textContent = "You won six consecutive matches";

        }
    }

    else if (result === "loss"){
        streak = 0;
        resultTitle.textContent = "DOOM WINS";
        resultMessage.textContent = "your streak has been reset.";

    }

    else {
        resultTitle.textContent = "DRAW";
        resultMessage.textContent = "Your streak remains unchanged.";

    }

    updateProgress();

    if (streak < winningTarget) {
        setTimeout(restartGame, 1500);
    }
}

function restartGame(){
    if (streak >= winningTarget) return;

    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    playerTurn = true;

    cells.forEach(function(cell){
        cell.innerHTML = "";
        cell.disabled = false;
    });

    resultSection.style.display = "none";
    statusText.textContent = "YOUR TURN";
}


cells.forEach (function(cell){
   cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);
const nextMatchButton = document.getElementById("next-match");

if (nextMatchButton){
    nextMatchButton.addEventListener("click", restartGame);
}
followUpButton.addEventListener("click", function(){
    if (streak >= winningTarget){
        window.location.href = "gauntlate.html";
    }
});


followUpButton.disabled = true;
claimStonesButton.style.display = "none";
resultSection.style.display = "none";

updateProgress();

if (streak >= winningTarget){
    streak = winningTarget;
    updateProgress();
    unlockStones();
    gameActive = false;
} else{
    statusText.textContent = "YOUR TURN";
}

followUpButton.addEventListener("click", function(){
    if (streak >= winningTarget) {
        window.location.href = "gauntlate.html";
    }
});