import { useState } from "react";
import { GameEngine } from "../../src/core/engine";
import { strategies } from "../../src/core/ai";
import "./style.css";

export default function App() {
  const [game] = useState(() => new GameEngine("X"));
  const [state, setState] = useState(game.getState());

  function play(cell: number) {
    if (game.makeMove(cell)) return; // invalid move
    const next = game.getState();
    if (next.status === "IN_PROGRESS") {
      game.makeMove(strategies.hard.chooseMove(next));
    }
    setState(game.getState());
  }

  function restart() {
    game.newGame("X");
    setState(game.getState());
  }

  const messages = {
    IN_PROGRESS: "Your turn",
    X_WON: "You win!",
    O_WON: "Computer wins",
    DRAW: "It's a draw",
  };

  return (
    <main className="card">
      <h1>Tic-Tac-Toe</h1>
      <p className="subtitle">You are <b className="x">X</b> · Computer is <b className="o">O</b></p>
      <p role="status" className={`status ${state.status}`}>{messages[state.status]}</p>
      <div className="board">
        {state.board.map((mark, i) => (
          <button
            key={i}
            aria-label={`Cell ${i + 1}`}
            className={`cell ${mark?.toLowerCase() ?? ""} ${state.winningLine?.includes(i) ? "win" : ""}`}
            disabled={mark !== null || state.status !== "IN_PROGRESS"}
            onClick={() => play(i)}
          >
            {mark && <span>{mark}</span>}
          </button>
        ))}
      </div>
      <button className="primary" onClick={restart}>New game</button>
    </main>
  );
}