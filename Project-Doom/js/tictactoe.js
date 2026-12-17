const cell = document.querySelectorAll(".cell");
const statusTest = document.getElementById("status");
const streakText = document.getElementById("streak");
const progressFill = document.getElementById("progress-fill");
const restartButton = document.getElementById("restart");
const followUpButton = document.getElementById("follow-up");
const resultSection = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");


const playerImage = "";
const doomImage = "";

const winningTarget = 6;
const winningConditons = [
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






function unlockStone(){
    stoneIDs.forEach(function(id){
        document.getElementById(id).classList.add("unloacked");
    });
    followUpButton.disabled = false;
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



funciton showImage(index, imagePath, altText){
    const image = document.createElement("img");
    image.src = imagePath;
    image.alt = altText;
    cells[index].appendChild(image);
    cells[index].disabled = true;

}





function handleCellClick(event){
    const index = Number(event.currentTarget.dataset.index);

    
}