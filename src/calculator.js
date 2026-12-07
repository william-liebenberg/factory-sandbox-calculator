// The operations of the calculator. Each takes two numbers and returns a number.

// Round to 12 significant digits to hide floating-point noise like 0.1 + 0.2.
function round(value) {
  return Number(value.toPrecision(12));
}

export function add(a, b) {
  return round(a + b);
}

export function subtract(a, b) {
  return round(a - b);
}

export function multiply(a, b) {
  return round(a * b);
}

export function divide(a, b) {
  if (b === 0) throw new RangeError("Cannot divide by zero");
  return round(a / b);
}

export const operations = { "+": add, "×": multiply, "÷": divide };
