

function somet(a, b) {
    return a + b
}

class Ship {
    constructor(length) {
        this.size = length;
        this.hitTaken = 0;
    }
    
    hit() {
        this.hitTaken++
    }

    isSunk() {
        if (this.hitTaken >= this.size) {
            return true;
        } else {false}
    }
}

class Gameboard {
        constructor() {
            this.board = {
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
            this.fleet = [];
            
        }

        placeShip(size, arr = []) { 
            if (arr.length != size) {throw Error("Size and number of coordinates don't match")}
            //ALSO check if the positions are valid
            let newShip = new Ship(size)
            this.fleet.push(newShip)
            arr.forEach((pos) => {
                //check if they don't overlap
           this.board[pos[0]][pos[1]] = newShip
            
            })
        }

        receiveAttack(coord) {
            let impact = this.board[coord[0]][coord[1]];
            
            if (impact === 0) {return "miss"}
            else {
                impact.hit();
                impact.isSunk();
                this.board[coord[0]][coord[1]] = 1;    
            }
        }

        fleetIsDefeated() {
            let losses = 0;
            let status = false; 
            this.fleet.forEach((ship) => {
                if (ship.isSunk()) {
                    losses++ 
                }
                if (losses === this.fleet.length) {
                    status = true
                }
            })
            return status;
        }
}

class Player {
    constructor() {
        this.playerBoard = new Gameboard()
    }
}

let newGameboard = new Gameboard()
//newGameboard.placeShip(1, [["a", 3]])
newGameboard.receiveAttack(["b", 1])
//console.log(newGameboard.board.a[3])

    let newBoard = new Gameboard();
    newBoard.placeShip(1, [["b", 4]]);
    newBoard.receiveAttack(["b", 4]);

export {Player, Ship, Gameboard}