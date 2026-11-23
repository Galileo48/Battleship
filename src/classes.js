class Ship {
    constructor(length) {
        this.size = length,
        this.hitTaken = 0,
        this.sunkState = false
    }
    
    hit() {
        this.hitTaken++
    }

    isSunk() {
        if (this.hitTaken === this.size) {
            this.sunkState = true;
        }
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
            

        }

        placeShip(size, arr = []) { //takes an array of coordinates
            let newShip = new Ship(size)
            arr.forEach((pos) => {
            let coordinate = this.board[pos[0]][pos[1]]
            coordinate.push(newShip)
            })
        }

        receiveAttack(coord) {
            let impact = this.board[coord[0][coord[1]]]
            if (impact === 0) {return "miss"}
            else {
                impact.hit();
                impact = 1;
            }
        }
}

//we need to make the ship of the right size 
//and than push it inside fleet
//than we update the board, in each square
//occupied by the boat we push the boat-obj
//we we attempt to hit given coordinate
//if the boat is present we simply need to a[n].hit()
//replace the coordinate with 1
//and check if isSunken(),

let bigShip = new Ship(4);
console.log(bigShip.hitTaken)
bigShip.hit()
console.log(bigShip.hitTaken)

/*
const board = {
  a: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  b: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  c: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  d: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  e: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  f: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  g: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  h: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  i: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  j: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
};

*/