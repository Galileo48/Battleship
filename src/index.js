import "./styles.css";
import { startGame } from "./gameLogic.js";
import { makeBoard, board1, board2 } from "./DOM.js"
import { player, computer } from "./gameLogic.js";


startGame()

makeBoard(board1, player)
makeBoard(board2, computer)

