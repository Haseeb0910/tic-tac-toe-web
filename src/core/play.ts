import { createInterface } from "node:readline/promises";
import { GameEngine } from "./engine";
import { strategies, type Level } from "./ai";

const game = new GameEngine();
const input = createInterface({ input: process.stdin, output: process.stdout });

function show() {
  const b = game.getState().board.map((c, i) => c ?? String(i + 1));
  console.log(`\n ${b[0]} | ${b[1]} | ${b[2]}\n ${b[3]} | ${b[4]} | ${b[5]}\n ${b[6]} | ${b[7]} | ${b[8]}\n`);
}

const answer = (await input.question("Level (easy / medium / hard): ")).trim().toLowerCase();
const level: Level = answer === "easy" || answer === "medium" ? answer : "hard";
console.log("Playing on", level);

while (game.getState().status === "IN_PROGRESS") {
  const state = game.getState();
  if (state.turn === "O") {
    game.makeMove(strategies[level].chooseMove(state));
    continue;
  }
  show();
  const cell = await input.question("Your move (1-9): ");
  const error = game.makeMove(Number(cell) - 1);
  if (error) console.log("Invalid move:", error);
}

show();
console.log("Result:", game.getState().status);
input.close();