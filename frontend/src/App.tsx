import { useState } from "react";
import { GameEngine } from "../../src/core/engine";
import { strategies, type Level } from "../../src/core/ai";
import "./style.css";

const LEVELS: Level[] = ["easy", "medium", "hard"];
const RESULTS = { IN_PROGRESS: "Your turn", X_WON: "You win!", O_WON: "Computer wins", DRAW: "It's a draw" };

// Coin toss: heads, you (X) start. Tails, the computer (O) starts.
function startGame(level: Level) {
  const game = new GameEngine(Math.random() < 0.5 ? "X" : "O");
  const first = game.getState();
  const toss = first.turn === "X" ? "Heads: you start" : "Tails: computer starts";
  if (first.turn === "O") game.makeMove(strategies[level].chooseMove(first));
  return { game, toss, state: game.getState() };
}

export default function App() {
  const [level, setLevel] = useState<Level>("medium");
  const [match, setMatch] = useState(() => startGame("medium"));
  const { game, toss, state } = match;
  const over = state.status !== "IN_PROGRESS";

  function play(cell: number) {
    if (game.makeMove(cell)) return;
    const next = game.getState();
    if (next.status === "IN_PROGRESS") game.makeMove(strategies[level].chooseMove(next));
    setMatch({ game, toss, state: game.getState() });
  }

  function restart(l: Level = level) {
    setLevel(l);
    setMatch(startGame(l));
  }

  return (
    <main className="card">
      <h1>Tic-Tac-Toe</h1>
      <div className="levels">
        {LEVELS.map((l) => (
          <button key={l} aria-pressed={l === level} onClick={() => restart(l)}>{l}</button>
        ))}
      </div>
      <p className="subtitle">Coin toss - {toss}</p>
      <p role="status" className={`status ${state.status}`}>{RESULTS[state.status]}</p>
      <div className="board">
        {state.board.map((mark, i) => (
          <button
            key={i}
            aria-label={`Cell ${i + 1}`}
            className={`cell ${mark?.toLowerCase() ?? ""} ${state.winningLine?.includes(i) ? "win" : ""}`}
            disabled={mark !== null || over}
            onClick={() => play(i)}
          >
            {mark && <span>{mark}</span>}
          </button>
        ))}
      </div>
      <button className={`primary ${over ? "again" : ""}`} onClick={() => restart()}>
        {over ? "Play again" : "New game"}
      </button>
    </main>
  );
}
