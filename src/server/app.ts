import express, { type ErrorRequestHandler } from "express";
import type { Level } from "../core/ai";
import type { Repository } from "./db";

const LEVELS: Level[] = ["easy", "medium", "hard"];
const isLevel = (v: unknown): v is Level => LEVELS.includes(v as Level);
const isText = (v: unknown) => typeof v === "string" && v.length > 0 && v.length <= 100;

export function createApp(repo: Repository) {
  const app = express();
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/games", (req, res) => {
    const g = req.body ?? {};
    const valid =
      isText(g.sessionId) && isText(g.gameId) && isText(g.timestamp) &&
      isLevel(g.difficulty) && ["X", "O"].includes(g.humanMark) &&
      ["WIN", "DRAW", "LOSS"].includes(g.result) &&
      Number.isInteger(g.moves) && g.moves >= 5 && g.moves <= 9;
    if (!valid) {
      res.status(400).json({ error: "INVALID_PAYLOAD" });
      return;
    }
    const created = repo.save(g);
    res.status(created ? 201 : 200).json({ [g.difficulty]: repo.totals(g.difficulty) });
  });

  app.get("/api/stats", (req, res) => {
    const { difficulty } = req.query;
    if (difficulty !== undefined && !isLevel(difficulty)) {
      res.status(400).json({ error: "UNKNOWN_DIFFICULTY" });
      return;
    }
    const levels = isLevel(difficulty) ? [difficulty] : LEVELS;
    res.json(Object.fromEntries(levels.map((l) => [l, repo.totals(l)])));
  });

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    console.error(err);
    if (err.status === 400 || err.status === 413) {
      res.status(err.status).json({ error: "BAD_REQUEST" });
    } else {
      res.status(503).json({ error: "STATISTICS_UNAVAILABLE" });
    }
  };
  app.use(onError);

  return app;
}