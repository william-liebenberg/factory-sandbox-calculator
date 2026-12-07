import assert from "node:assert/strict";
import test from "node:test";
import { add, divide, multiply, operations, subtract } from "../src/calculator.js";

test("add", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 0.5), -1.5);
  assert.equal(add(0.1, 0.2), 0.3);
  assert.equal(add(Infinity, 1), Infinity);
  assert.ok(Number.isNaN(add(NaN, 1)));
  assert.ok(Object.is(add(-0, -0), -0));
});

test("subtract", () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
  assert.equal(subtract(0.5, 2), -1.5);
  assert.equal(subtract(0.3, 0.1), 0.2);
});

test("multiply", () => {
  assert.equal(multiply(4, 2.5), 10);
  assert.equal(multiply(0.1, 3), 0.3);
  assert.equal(multiply(123456789, 1000.123456789), 123472030579);
  assert.equal(multiply(1e-10, 3e-10), 3e-20);
});

test("divide", () => {
  assert.equal(divide(9, 3), 3);
  assert.equal(divide(1, 3), 0.333333333333);
  assert.throws(() => divide(1, 0), RangeError);
});

test("every operation has a symbol", () => {
  assert.deepEqual(Object.keys(operations), ["+", "×", "÷"]);
});
