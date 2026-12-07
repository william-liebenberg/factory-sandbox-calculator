// The operations of the calculator. Each takes two numbers and returns a number.
// The functions take one number (and an angle unit for the trigonometric ones).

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

export function percent(part, whole) {
  if (whole === 0) throw new RangeError("Cannot take a percentage of zero");
  return round((part / whole) * 100);
}

export function power(a, b) {
  const result = a ** b;
  if (!Number.isFinite(result)) throw new RangeError("Result is not a finite number");
  return result;
}

export const operations = { "+": add, "×": multiply, "÷": divide, "^": power };

// Rounds away float noise such as 6.1e-17; "+ 0" turns -0 into 0.
function clean(x) {
  return Math.round(x * 1e12) / 1e12 + 0;
}

function toRadians(x, unit) {
  if (unit === "rad") return x;
  if (unit === "deg") return (x * Math.PI) / 180;
  throw new RangeError('Unknown angle unit, use "deg" or "rad"');
}

export function sin(x, unit = "rad") {
  return clean(Math.sin(toRadians(x, unit)));
}

export function cos(x, unit = "rad") {
  return clean(Math.cos(toRadians(x, unit)));
}

export function tan(x, unit = "rad") {
  const radians = toRadians(x, unit);
  if (clean(Math.cos(radians)) === 0) throw new RangeError("Tangent is undefined at this angle");
  return clean(Math.tan(radians));
}

export function log(x) {
  if (!(x > 0)) throw new RangeError("Cannot take the logarithm of a non-positive number");
  return clean(Math.log10(x));
}

export function ln(x) {
  if (!(x > 0)) throw new RangeError("Cannot take the logarithm of a non-positive number");
  return clean(Math.log(x));
}

export function sqrt(x) {
  if (x < 0) throw new RangeError("Cannot take the square root of a negative number");
  return Math.sqrt(x);
}

export const functions = { sin, cos, tan, log, ln, "√": sqrt };
