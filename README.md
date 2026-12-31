# Tic-Tac-Toe Web App

Software Engineering term project, PUCIT (BSDSF24M).

## Run it
```bash
npm install
npm test       # run all checks
npm start      # server on http://localhost:3000
npx tsx src/core/play.ts   # play in the terminal
```

## Folders
- `src/core`: game rules and computer player (no server needed)
- `src/server`: saves results and returns statistics
- `tests`: automatic checks

## For the frontend

### Game
```ts
import { GameEngine } from "../../src/core/engine";
import { strategies } from "../../src/core/ai";

const game = new GameEngine("X");      // who starts
game.makeMove(4);                      // cells 0-8; returns null or an error
const state = game.getState();         // board, turn, status, winningLine
const cell = strategies.hard.chooseMove(state); // easy, medium, hard
game.makeMove(cell);                   // apply the computer's move
```
Ask for a computer move only while `status` is `IN_PROGRESS`.
For a hint, use `strategies.hard.chooseMove(state)`.

### Server
| Request | Use |
|---|---|
| `POST /api/games` | Save a finished game against the computer |
| `GET /api/stats` | Statistics for all levels |
| `GET /api/stats?difficulty=hard` | Statistics for one level |
| `GET /api/health` | Check the server is running |

Body for `POST /api/games` (`result` is from the human player's side):
```json
{
  "sessionId": "abc", "gameId": "unique-per-game", "difficulty": "hard",
  "humanMark": "X", "result": "DRAW", "moves": 9,
  "timestamp": "2026-12-31T10:00:00Z"
}
```
Replies: 201 saved, 200 already saved, 400 bad data, 503 database problem.

In the frontend's `vite.config.ts`, add this so `/api` reaches the server:
```ts
server: { proxy: { "/api": "http://localhost:3000" } }
```

## Still to do (frontend)
Board and screens, scoreboard, undo, keyboard play, sound, help page, coin toss.