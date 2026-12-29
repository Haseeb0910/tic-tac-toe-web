import { createInterface } from "node:readline/promises";
import { GameEngine } from "./engine";

const game = new GameEngine();
const input = createInterface({ input: process.stdin, output: process.stdout });

function show() {
  const b = game.getState().board.map((c, i) => c ?? String(i + 1));
  console.log(`\n ${b[0]} | ${b[1]} | ${b[2]}\n ${b[3]} | ${b[4]} | ${b[5]}\n ${b[6]} | ${b[7]} | ${b[8]}\n`);
}

while (game.getState().status === "IN_PROGRESS") {
  show();
  const answer = await input.question(`Player ${game.getState().turn}, choose 1-9: `);
  const error = game.makeMove(Number(answer) - 1);
  if (error) console.log("Invalid move:", error);
}

show();
console.log("Result:", game.getState().status);
input.close();