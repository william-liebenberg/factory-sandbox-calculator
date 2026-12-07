import assert from "node:assert/strict";
import test from "node:test";
import { add, divide, multiply, operations, subtract } from "../src/calculator.js";

test("add", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 0.5), -1.5);
});

test("subtract", () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
  assert.equal(subtract(0.5, 2), -1.5);
});

test("multiply", () => {
  assert.equal(multiply(4, 2.5), 10);
});

test("divide", () => {
  assert.equal(divide(9, 3), 3);
  assert.throws(() => divide(1, 0), RangeError);
});

test("every operation has a symbol", () => {
  assert.deepEqual(Object.keys(operations), ["+", "×", "÷"]);
});
