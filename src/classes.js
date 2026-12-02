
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
            
            let newShip = new Ship(size)
            this.fleet.push(newShip)
            arr.forEach((pos) => {
                //check if they don't overlap
           this.board[pos[0]][pos[1]] = newShip
            
            })
        }

        receiveAttack(coord) {
            let impact = this.board[coord[0]][coord[1]];
            
            if ((impact === 1 || impact === 2)) {
                return
            } 
            else if (impact === 0 ) {
                this.board[coord[0]][coord[1]] = 1;}
            else {
                impact.hit();
                impact.isSunk();
                this.board[coord[0]][coord[1]] = 2;  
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
        this.pBoard = new Gameboard();
        this.turn = true;
    }
}



export {Player, Ship, Gameboard}