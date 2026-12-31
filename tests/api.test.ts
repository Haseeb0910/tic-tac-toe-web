import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../src/server/app";
import { createRepository } from "../src/server/db";

const newApp = () => createApp(createRepository(":memory:"));
const game = {
  sessionId: "s1", gameId: "g1", difficulty: "hard", humanMark: "X",
  result: "DRAW", moves: 9, timestamp: "2026-12-31T10:00:00Z",
};

describe("server", () => {
  it("saves a game once", async () => {
    const app = newApp();
    await request(app).post("/api/games").send(game).expect(201);
    const again = await request(app).post("/api/games").send(game).expect(200);
    expect(again.body.hard.draws).toBe(1);
  });

  it("rejects bad data", async () => {
    await request(newApp()).post("/api/games").send({ ...game, difficulty: "expert" }).expect(400);
  });

  it("shows statistics", async () => {
    const res = await request(newApp()).get("/api/stats").expect(200);
    expect(Object.keys(res.body)).toEqual(["easy", "medium", "hard"]);
  });

  it("answers the health check", async () => {
    await request(newApp()).get("/api/health").expect(200);
  });
});