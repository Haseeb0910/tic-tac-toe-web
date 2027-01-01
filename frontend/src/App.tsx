import { useState } from "react";
import { GameEngine } from "../../src/core/engine";
import { strategies } from "../../src/core/ai";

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

  return (
    <main>
      <h1>Tic-Tac-Toe</h1>
      <p role="status">{state.status === "IN_PROGRESS" ? "Your turn" : state.status}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 80px)", gap: 4 }}>
        {state.board.map((mark, i) => (
          <button key={i} aria-label={`Cell ${i + 1}`} style={{ height: 80, fontSize: 32 }} onClick={() => play(i)}>
            {mark}
          </button>
        ))}
      </div>
      <button onClick={restart}>New game</button>
    </main>
  );
}
