import { describe, it, expect } from "vitest";
import { GameEngine, type Mark } from "../src/core/engine";
import { strategies } from "../src/core/ai";

function setup(moves: number[], starter: Mark = "X") {
  const game = new GameEngine(starter);
  moves.forEach((m) => game.makeMove(m));
  return game;
}

// tries every possible human game against Hard (computer is O)
function neverLoses(starter: Mark, moves: number[] = []) {
  const game = setup(moves, starter);
  const s = game.getState();
  if (s.status !== "IN_PROGRESS") {
    expect(s.status).not.toBe("X_WON");
  } else if (s.turn === "O") {
    neverLoses(starter, [...moves, strategies.hard.chooseMove(s)]);
  } else {
    s.board.forEach((c, i) => c === null && neverLoses(starter, [...moves, i]));
  }
}

describe("computer player", () => {
  it("medium blocks a threat", () => {
    expect(strategies.medium.chooseMove(setup([0, 4, 1]).getState())).toBe(2);
  });

  it("medium wins before blocking", () => {
    expect(strategies.medium.chooseMove(setup([0, 3, 1, 4, 8]).getState())).toBe(5);
  });

  it("hard never loses", () => {
    neverLoses("X");
    neverLoses("O");
  }, 30000);
});