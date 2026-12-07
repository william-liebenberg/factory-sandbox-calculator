import { operations } from "/src/calculator.js";

const form = document.getElementById("calculator");
const operator = document.getElementById("operator");
const result = document.getElementById("result");

for (const symbol of Object.keys(operations)) operator.add(new Option(symbol, symbol));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  try {
    result.value = String(operations[operator.value](a, b));
  } catch (error) {
    result.value = error.message;
  }
});
