import assert from "node:assert/strict";
import test from "node:test";
import { createHistory, formatEntry } from "../src/history.js";

test("formatEntry formats a success", () => {
  assert.equal(formatEntry({ a: 6, op: "÷", b: 3, result: "2" }), "6 ÷ 3 = 2");
});

test("formatEntry formats an error", () => {
  const entry = { a: 5, op: "÷", b: 0, result: "Cannot divide by zero" };
  assert.equal(formatEntry(entry), "5 ÷ 0 = Cannot divide by zero");
});

test("empty history gives []", () => {
  assert.deepEqual(createHistory().entries(), []);
});

test("entries are newest first", () => {
  const history = createHistory();
  for (const a of [1, 2, 3]) history.add({ a });
  assert.deepEqual(history.entries().map((e) => e.a), [3, 2, 1]);
});

test("default limit of 10 drops the oldest", () => {
  const history = createHistory();
  for (let a = 1; a <= 11; a++) history.add({ a });
  const entries = history.entries();
  assert.equal(entries.length, 10);
  assert.equal(entries[0].a, 11);
  assert.equal(entries[9].a, 2);
});

test("a custom limit is honoured", () => {
  const history = createHistory(2);
  for (let a = 1; a <= 3; a++) history.add({ a });
  assert.deepEqual(history.entries().map((e) => e.a), [3, 2]);
});

test("entries returns a copy", () => {
  const history = createHistory();
  history.add({ a: 1 });
  history.entries().push({ a: 2 });
  assert.equal(history.entries().length, 1);
});

test("formatEntry shows a one-number function as op(a)", () => {
  assert.equal(formatEntry({ a: 9, op: "√", result: "3" }), "√(9) = 3");
});
