import { functions, operations } from "/src/calculator.js";

const form = document.getElementById("calculator");
const operator = document.getElementById("operator");
const second = document.getElementById("b");
const result = document.getElementById("result");

for (const symbol of Object.keys(operations)) {
  document.getElementById("binary").append(new Option(symbol, symbol));
}
for (const name of Object.keys(functions)) {
  document.getElementById("unary").append(new Option(name, name));
}

function updateSecond() {
  const unary = operator.value in functions;
  second.disabled = unary;
  second.required = !unary;
}

operator.addEventListener("change", updateSecond);
updateSecond();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const a = Number(document.getElementById("a").value);
  const b = Number(second.value);
  const unit = form.elements.unit.value;
  try {
    result.value = String(
      operator.value in functions ? functions[operator.value](a, unit) : operations[operator.value](a, b),
    );
  } catch (error) {
    result.value = error.message;
  }
});
