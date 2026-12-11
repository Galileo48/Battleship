import {Player} from "./classes.js"


let player = new Player();
let computer = new Player();

function startGame() {
    player.pBoard.board = {
        a: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        b: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        c: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        d: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        e: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        f: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        g: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        i: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        j: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    };
    player.pBoard.placeShip(1, [["a", 2]]);
    player.pBoard.placeShip(2, [["c", 3], ["d", 3]]);
    player.pBoard.placeShip(3, [["g", 3], ["g", 4], ["g", 5]]);

    computer.pBoard.board = {
        a: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        b: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        c: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        d: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        e: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        f: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        g: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        h: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        i: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        j: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    };
    computer.pBoard.placeShip(1, [["a", 2]]);
    computer.pBoard.placeShip(2, [["c", 9], ["d", 9]]);
    computer.pBoard.placeShip(3, [["i", 5], ["i", 6], ["i", 7]]);
}

function computerChoice() { //test this 1
    let coordinate = [];
    let coord1 = "abcdefghij".at(Math.floor(Math.random() * 10));
    let coord2 = Math.floor(Math.random() * 10);
    coordinate.push(coord1, coord2);
    return coordinate;
}

function computerAttack() { //test this 2
    let attack = computerChoice()
    let attackArea = player.pBoard.board[attack[0]][attack[1]];
    if (attackArea != 1 && attackArea != 2) { //if the area is not already hit
        player.pBoard.receiveAttack(attack);
        player.turn = true;
    } else {
        computerAttack();
    }
}

function playerAttack(targetArea) {
     
    let area = targetArea;
    let attackArea = computer.pBoard.board[area[0]][area[1]]
    if (attackArea == 1 || attackArea == 2) {
        return false
    } else {
        computer.pBoard.receiveAttack(area);
        player.turn = false;
        return true
    }

}


function generateShipPos(arr, size) {
       let shipPos = [arr];
       let prev = arr[1]
        for (let i = size - 1; i > 0; i--) {
            //branch 1, we keep the same letter and change the num
            if (!(arr[1] + size > 10)) {
                prev += 1
                shipPos.push([arr[0], prev])      
            } else {
                prev -= 1
                shipPos.push([arr[0], prev]) }
            //branch 2, we change letters
            //["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"]
            //just merge the 2 function
            //and use coord1 roll, much easier
        }

        return shipPos
    
}

export {startGame, player, computer, playerAttack, computerAttack, generateShipPos }