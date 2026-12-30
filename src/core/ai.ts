import { WIN_LINES } from "./config";
import type { GameState, Mark } from "./engine";

type Board = GameState["board"];
export type Level = "easy" | "medium" | "hard";
export interface IAIStrategy { chooseMove(state: GameState): number; }

const ORDER = [4, 0, 2, 6, 8, 1, 3, 5, 7]; // centre, corners, edges
const free = (b: Board) => ORDER.filter((i) => b[i] === null);
const other = (m: Mark): Mark => (m === "X" ? "O" : "X");
const hasWon = (b: Board, m: Mark) => WIN_LINES.some((l) => l.every((i) => b[i] === m));

function random(b: Board) {
  const cells = free(b);
  return cells[Math.floor(Math.random() * cells.length)];
}

function winningCell(b: Board, m: Mark) {
  return free(b).find((i) => hasWon(b.map((c, j) => (j === i ? m : c)), m));
}

// Minimax: looks at every possible future and scores it
function score(b: Board, last: Mark, me: Mark, depth: number, alpha: number, beta: number): number {
  if (hasWon(b, last)) return last === me ? 10 - depth : depth - 10;
  const cells = free(b);
  if (cells.length === 0) return 0;

  const next = other(last);
  const mine = next === me;
  let best = mine ? -Infinity : Infinity;

  for (const i of cells) {
    b[i] = next;
    const value = score(b, next, me, depth + 1, alpha, beta);
    b[i] = null;
    best = mine ? Math.max(best, value) : Math.min(best, value);
    if (mine) alpha = Math.max(alpha, best);
    else beta = Math.min(beta, best);
    if (beta <= alpha) break; // alpha-beta pruning
  }
  return best;
}

function hard({ board, turn }: GameState) {
  const b = [...board];
  if (b.every((c) => c === null)) return 4;
  let bestValue = -Infinity;
  let bestCell = -1;
  for (const i of free(b)) {
    b[i] = turn;
    const value = score(b, turn, turn, 1, bestValue, Infinity);
    b[i] = null;
    if (value > bestValue) [bestValue, bestCell] = [value, i];
  }
  return bestCell;
}

export const strategies: Record<Level, IAIStrategy> = {
  easy: { chooseMove: (s) => random(s.board) },
  medium: {
    chooseMove: (s) =>
      winningCell(s.board, s.turn) ?? winningCell(s.board, other(s.turn)) ?? random(s.board),
  },
  hard: { chooseMove: hard },
};