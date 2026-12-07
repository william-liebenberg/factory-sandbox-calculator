import assert from "node:assert/strict";
import test from "node:test";
import {
  add, cos, divide, functions, ln, log, multiply, operations, percent, power, sin, sqrt, subtract, tan,
} from "../src/calculator.js";

test("add", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 0.5), -1.5);
  assert.equal(add(0.1, 0.2), 0.3);
  assert.equal(add(Infinity, 1), Infinity);
  assert.ok(Number.isNaN(add(NaN, 1)));
  assert.equal(add(-0, 0), 0);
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

test("percent", () => {
  assert.equal(percent(25, 200), 12.5);
  assert.equal(percent(50, 50), 100);
  assert.equal(percent(0, 5), 0);
  assert.equal(percent(-1, 4), -25);
  assert.equal(percent(0.3, 3), 10);
  assert.equal(percent(1, 3), 33.3333333333);
  assert.throws(() => percent(1, 0), RangeError);
  assert.throws(() => percent(0, 0), RangeError);
});

test("every operation has a symbol", () => {
  assert.deepEqual(Object.keys(operations), ["+", "×", "÷", "^"]);
});

test("sin", () => {
  assert.equal(sin(90, "deg"), 1);
  assert.equal(sin(180, "deg"), 0);
  assert.equal(sin(Math.PI / 2), 1);
  assert.equal(sin(Math.PI / 2, "rad"), 1);
  assert.throws(() => sin(1, "grad"), RangeError);
});

test("cos", () => {
  assert.equal(cos(180, "deg"), -1);
  assert.equal(cos(90, "deg"), 0);
  assert.equal(cos(0), 1);
  assert.throws(() => cos(1, "grad"), RangeError);
});

test("tan", () => {
  assert.equal(tan(45, "deg"), 1);
  assert.equal(tan(Math.PI / 4), 1);
  assert.throws(() => tan(90, "deg"), RangeError);
  assert.throws(() => tan(270, "deg"), RangeError);
  assert.throws(() => tan(Math.PI / 2), RangeError);
  assert.throws(() => tan(1, "grad"), RangeError);
});

test("log and ln", () => {
  assert.equal(log(1000), 3);
  assert.equal(ln(Math.E), 1);
  for (const fn of [log, ln]) {
    assert.throws(() => fn(0), RangeError);
    assert.throws(() => fn(-1), RangeError);
  }
});

test("sqrt", () => {
  assert.equal(sqrt(9), 3);
  assert.equal(sqrt(0), 0);
  assert.throws(() => sqrt(-1), RangeError);
});

test("power", () => {
  assert.equal(power(2, 10), 1024);
  assert.equal(power(2, -1), 0.5);
  assert.throws(() => power(-8, 0.5), RangeError);
  assert.throws(() => power(10, 1000), RangeError);
  assert.throws(() => power(0, -1), RangeError);
});

test("every function has a name", () => {
  assert.deepEqual(Object.keys(functions), ["sin", "cos", "tan", "log", "ln", "√"]);
});
