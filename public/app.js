import { operations } from "/src/calculator.js";
import { createHistory, formatEntry } from "/src/history.js";

const form = document.getElementById("calculator");
const operator = document.getElementById("operator");
const result = document.getElementById("result");
const historyList = document.getElementById("history");
const historyEmpty = document.getElementById("history-empty");
const history = createHistory();

for (const symbol of Object.keys(operations)) operator.add(new Option(symbol, symbol));

function renderHistory() {
  const entries = history.entries();
  historyList.replaceChildren(
    ...entries.map((entry) => {
      const item = document.createElement("li");
      item.textContent = formatEntry(entry);
      return item;
    }),
  );
  historyEmpty.hidden = entries.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  try {
    result.value = String(operations[operator.value](a, b));
  } catch (error) {
    result.value = error.message;
  }
  history.add({ a, op: operator.value, b, result: result.value });
  renderHistory();
});
