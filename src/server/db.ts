import { DatabaseSync } from "node:sqlite";
import type { Level } from "../core/ai";

export interface GameRecord {
  sessionId: string;
  gameId: string;
  difficulty: Level;
  humanMark: "X" | "O";
  result: "WIN" | "DRAW" | "LOSS";
  moves: number;
  timestamp: string;
}

export function createRepository(file = "ttt.db") {
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS games (
    gameId TEXT PRIMARY KEY, sessionId TEXT, difficulty TEXT,
    humanMark TEXT, result TEXT, moves INTEGER, timestamp TEXT)`);

  return {
    // returns false if this game was already saved
    save(g: GameRecord) {
      const info = db
        .prepare("INSERT OR IGNORE INTO games VALUES (?, ?, ?, ?, ?, ?, ?)")
        .run(g.gameId, g.sessionId, g.difficulty, g.humanMark, g.result, g.moves, g.timestamp);
      return Number(info.changes) === 1;
    },
    totals(level: Level) {
      const count = (result: string) =>
        Number(db
          .prepare("SELECT COUNT(*) AS n FROM games WHERE difficulty = ? AND result = ?")
          .get(level, result)!.n);
      const wins = count("WIN"), draws = count("DRAW"), losses = count("LOSS");
      const total = wins + draws + losses;
      return { wins, draws, losses, winRate: total ? Math.round((wins / total) * 100) : 0 };
    },
    close: () => db.close(),
  };
}

export type Repository = ReturnType<typeof createRepository>;