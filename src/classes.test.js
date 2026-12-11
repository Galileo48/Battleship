import {Ship, Gameboard } from "./classes.js"


//test ship methods
test("test if hit() works", () => {
    let ship = new Ship(2);
    ship.hit()
    ship.hit()
    expect(ship.hitTaken).toBe(2)
})

test("test if isSunk() works", () => {
    let ship = new Ship(1);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
})

//test Gameboard
test("test if Gameboard places ships correctly", () => {
    let newBoard = new Gameboard();
    newBoard.placeShip(3, [["b", 4], ["c", 4], ["d", 4]])
    expect(newBoard.board.b[4]).toEqual({size: 3, hitTaken: 0})
    expect(newBoard.board.c[4]).toEqual({size: 3, hitTaken: 0})
    expect(newBoard.board.d[4]).toEqual({size: 3, hitTaken: 0})

      let newBoard2 = new Gameboard();
    newBoard2.placeShip(1, [["b", 5]])
    expect(newBoard2.board.b[4]).not.toEqual({size: 1, hitTaken: 0})
})

test("Test if receiveAttack works", () => { //need to be reworked
     let newBoard = new Gameboard();
    newBoard.placeShip(3, [["b", 4], ["c", 4], ["d", 4]]);
    newBoard.receiveAttack(["b", 4]);
    expect(newBoard.receiveAttack(["b", 1])).toBe("miss");
    expect(newBoard.board.b[4]).toBe(1);
    expect(newBoard.board.c[4].hitTaken).toBe(1);
})

test("Test if fleetIsDefeated works", () => {
    let newBoard = new Gameboard();
    newBoard.placeShip(1, [["b", 4]]);
    expect(newBoard.fleetIsDefeated()).toBe(false)
    newBoard.receiveAttack(["b", 4]);
    expect(newBoard.fleetIsDefeated()).toBe(true)

})

