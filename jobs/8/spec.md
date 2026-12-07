READY

## Summary

Add a history panel under the calculator showing the last 10 calculations of the page session, newest first, as `a op b = result`. Each submit adds an entry, errors included (e.g. `5 ÷ 0 = Cannot divide by zero`). History is in memory only. The list logic goes in a small, testable module `src/history.js`; `public/app.js` and `public/index.html` render it.

## Acceptance criteria

- [ ] `src/history.js` exports `createHistory(limit = 10)` returning an object with `add(entry)` and `entries()`.
- [ ] `entries()` returns entries newest first; after adding 11 entries it returns 10, with the oldest dropped.
- [ ] `entries()` returns a copy; changing it does not change the history.
- [ ] `formatEntry({ a, op, b, result })` returns `"a op b = result"`, e.g. `formatEntry({a: 6, op: "÷", b: 3, result: "2"})` is `"6 ÷ 3 = 2"`. It is exported from `src/history.js`.
- [ ] A successful calculation adds an entry whose result is `String(value)`.
- [ ] A failing calculation (`5 ÷ 0`) adds an entry whose result is the error message (`5 ÷ 0 = Cannot divide by zero`).
- [ ] `public/index.html` has a history section under the `<output>`, with a heading ("History") and an ordered or unordered list (`id="history"`). When empty, it shows a short placeholder such as "No calculations yet" (hidden or replaced after the first entry).
- [ ] The list re-renders after each submit and is built with `textContent` (no `innerHTML`).
- [ ] The existing result output and behaviour are unchanged.
- [ ] No dependency is added. `npm run lint` also checks `src/history.js`. `npm test` and `npm run lint` pass.

## Out of scope

Persistence across reloads (localStorage), a clear button, click-to-reuse of entries, number formatting changes, and changes to `src/calculator.js`.

## Approach

- New `src/history.js` (browser and Node compatible, ES module, no DOM access): `createHistory(limit = 10)` and `formatEntry`. Keep the array newest-first (`unshift`, then truncate to `limit`).
- `public/app.js`: import from `/src/history.js` (the server already serves `src/`). Create one history; in the submit handler compute the result string in the existing try/catch, set `result.value`, call `history.add({ a, op: operator.value, b, result })`, then call a `renderHistory()` that clears the list and appends one `<li>` per entry with `textContent = formatEntry(entry)`.
- `public/index.html`: add `<section aria-labelledby="history-title">` with `<h2 id="history-title">History</h2>` and `<ol id="history"></ol>`, plus the empty-state text.
- `public/style.css`: minimal styling (list padding, smaller font, muted empty text) to match the card.
- `package.json`: add `&& node --check src/history.js` to the `lint` script.
- The numbers are shown as entered via `Number(...)`, i.e. `String(a)`.

## Tests

Add `test/history.test.js` (node --test, `node:assert/strict`, like `test/calculator.test.js`):
- `formatEntry` for a success and for an error entry (`5 ÷ 0 = Cannot divide by zero`).
- Newest first ordering after 3 adds.
- Limit: 11 adds leave 10 entries, oldest dropped; a custom limit is honoured.
- `entries()` returns a copy.
- Empty history gives `[]`.
The DOM wiring is checked by hand with `npm start`: do a calculation, divide by zero, make 11 calculations.

<!-- factory-record seq=2 run=47838543168 workflow=Factory spec at=2026-12-07T14:14:18.999Z -->
