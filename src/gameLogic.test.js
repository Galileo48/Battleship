
import { checkVictoryState, computerChoice, generateShipPos } from "./gameLogic";


//test these two

test ("test if generateShipPos return the right coordinates", () => {
    expect(generateShipPos(["a", 0], 2)).toEqual([["a", 0], ["a", 1]]);
})