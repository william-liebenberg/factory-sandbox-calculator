// The operations of the calculator. Each takes two numbers and returns a number.

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  if (b === 0) throw new RangeError("Cannot divide by zero");
  return a / b;
}

export const operations = { "+": add, "×": multiply, "÷": divide };
