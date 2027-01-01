// @vitest-environment jsdom
import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "../frontend/src/App";

afterEach(cleanup);
const cell = (n: number) => screen.getByRole("button", { name: `Cell ${n}` });

test("player marks X and computer answers with O", () => {
  render(<App />);
  fireEvent.click(cell(1));
  expect(cell(1).textContent).toBe("X");
  expect(cell(5).textContent).toBe("O");
});

test("new game clears the board", () => {
  render(<App />);
  fireEvent.click(cell(1));
  fireEvent.click(screen.getByRole("button", { name: "New game" }));
  expect(cell(1).textContent).toBe("");
});
