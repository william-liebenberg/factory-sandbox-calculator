// A bounded, newest-first list of calculations. No DOM access.

export function createHistory(limit = 10) {
  let items = [];
  return {
    add(entry) {
      items.unshift(entry);
      items = items.slice(0, limit);
    },
    entries() {
      return [...items];
    },
  };
}

export function formatEntry({ a, op, b, result }) {
  if (b === undefined) return `${op}(${a}) = ${result}`;
  return `${a} ${op} ${b} = ${result}`;
}
