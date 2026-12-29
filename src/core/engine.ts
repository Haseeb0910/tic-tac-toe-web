import { CELLS, WIN_LINES } from "./config";

export type Mark = "X" | "O";
export type Status = "IN_PROGRESS" | "X_WON" | "O_WON" | "DRAW";
export type MoveError = "INVALID_CELL" | "OCCUPIED" | "GAME_OVER";

export interface GameState {
  board: (Mark | null)[];
  turn: Mark;
  status: Status;
  winningLine: number[] | null;
}

export interface IGameEngine {
  newGame(starter?: Mark): void;
  makeMove(cell: number): MoveError | null;
  getState(): GameState;
}

export class GameEngine implements IGameEngine {
  private state!: GameState;

  constructor(starter: Mark = "X") {
    this.newGame(starter);
  }

  newGame(starter: Mark = "X") {
    this.state = {
      board: Array(CELLS).fill(null),
      turn: starter,
      status: "IN_PROGRESS",
      winningLine: null,
    };
  }

  getState(): GameState {
    return { ...this.state, board: [...this.state.board] };
  }

  makeMove(cell: number): MoveError | null {
    const s = this.state;
    if (s.status !== "IN_PROGRESS") return "GAME_OVER";
    if (!Number.isInteger(cell) || cell < 0 || cell >= CELLS) return "INVALID_CELL";
    if (s.board[cell] !== null) return "OCCUPIED";

    s.board[cell] = s.turn;
    const line = WIN_LINES.find((l) => l.every((i) => s.board[i] === s.turn));

    if (line) {
      s.status = s.turn === "X" ? "X_WON" : "O_WON";
      s.winningLine = line;
    } else if (s.board.every((c) => c !== null)) {
      s.status = "DRAW";
    } else {
      s.turn = s.turn === "X" ? "O" : "X";
    }
    return null;
  }
}