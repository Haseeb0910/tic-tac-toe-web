// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "../frontend/src/App";

beforeEach(() => { vi.spyOn(Math, "random").mockReturnValue(0); }); // heads
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const button = (name: string) => screen.getByRole("button", { name });
const cell = (n: number) => button(`Cell ${n}`) as HTMLButtonElement;
const marks = (m: string) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => cell(n).textContent === m);

test("player marks X and computer answers with O", () => {
  render(<App />);
  fireEvent.click(button("hard"));
  fireEvent.click(cell(1));
  expect(cell(1).textContent).toBe("X");
  expect(cell(5).textContent).toBe("O");
});

test("computer starts when the toss is tails", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.9);
  render(<App />);
  expect(screen.getByText(/computer starts/)).toBeTruthy();
  expect(marks("O")).toHaveLength(1);
});

test("changing difficulty starts a new game", () => {
  render(<App />);
  fireEvent.click(cell(1));
  fireEvent.click(button("easy"));
  expect(marks("X")).toHaveLength(0);
  expect(button("easy").getAttribute("aria-pressed")).toBe("true");
});

test("a finished game shows the result and offers another", () => {
  render(<App />);
  fireEvent.click(button("hard"));
  // always taking the first empty cell loses against hard
  for (let n = 1; n <= 9; n++) fireEvent.click(cell(n));
  expect(screen.getByRole("status").textContent).toBe("Computer wins");
  expect(cell(9).disabled).toBe(true);
  fireEvent.click(button("Play again"));
  expect(marks("X")).toHaveLength(0);
  expect(button("New game")).toBeTruthy();
});
