import { player, playerAttack } from "./gameLogic.js";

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


board2.addEventListener("click", (e) => {
    if (e.target.classList.contains("square") && player.turn == true) {
        playerAttack(JSON.parse(e.target.dataset.id))
    }
})





export {makeBoard, board1, board2}