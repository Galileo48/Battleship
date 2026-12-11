import { player, playerAttack, computer, computerAttack, startGame } from "./gameLogic.js";

let board1 = document.querySelector("#p1")
let board2 = document.querySelector("#p2")

function makeBoard(board, ply) { 
    board.replaceChildren();
    for (let letter in ply.pBoard.board) {
            for (let i = 0; i < 10; i++) {
        
        let square = document.createElement("div");
        square.classList.add("square");
        square.style.width = "28px";
        square.style.height = "28px";
        square.dataset.id = `["${letter}", ${i}]`
        
        board.appendChild(square);
        board.appendChild(square);
        let hitZone = ply.pBoard.board[letter][i]
        if (typeof hitZone === "object") {
            square.style.background = "grey";
        } else if (hitZone === 1) {
            square.style.opacity = 1;
        } else if (hitZone === 2) {
            square.style.background = "black";
        }       
    }
}}

function restoreGame() {
        startGame()
        makeBoard(board1, player);
        makeBoard(board2, computer);
}

function checkVictory(opponent) {
    if (opponent.pBoard.fleetIsDefeated()) {
        alert("Match is over");
        restoreGame()
    }
}


board2.addEventListener("click", (e) => {
    if (e.target.classList.contains("square") && player.turn == true) {
        if (playerAttack(JSON.parse(e.target.dataset.id))) {
            makeBoard(board2, computer);
            checkVictory(computer);
            computerAttack()
            makeBoard(board1, player);
            checkVictory(player);
        }
        
    }
})





export {makeBoard, board1, board2}