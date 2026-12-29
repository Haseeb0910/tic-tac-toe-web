import { describe, it, expect } from "vitest";
import { GameEngine } from "../src/core/engine";

function play(moves: number[]) {
  const game = new GameEngine();
  moves.forEach((m) => game.makeMove(m));
  return game;
}

describe("game rules", () => {
  it("detects a win", () => {
    expect(play([0, 3, 1, 4, 2]).getState().status).toBe("X_WON");
  });

  it("detects a draw", () => {
    expect(play([0, 1, 2, 4, 3, 5, 7, 6, 8]).getState().status).toBe("DRAW");
  });

  it("rejects a taken cell", () => {
    expect(play([0]).makeMove(0)).toBe("OCCUPIED");
  });

  it("locks the board after a win", () => {
    expect(play([0, 3, 1, 4, 2]).makeMove(5)).toBe("GAME_OVER");
  });
});