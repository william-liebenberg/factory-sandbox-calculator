READY

## Summary

Add an exported `subtract(a, b)` to `src/calculator.js` that returns `a - b`, with a test in `test/calculator.test.js` in the style of the existing operations. It is not added to `operations` or the page.

## Acceptance criteria

- [ ] `subtract` is a named export of `src/calculator.js`, defined as `export function subtract(a, b) { return a - b; }`.
- [ ] `subtract(5, 3)` equals `2`.
- [ ] `subtract(3, 5)` equals `-2`.
- [ ] `subtract(0.5, 2)` equals `-1.5`.
- [ ] `operations` is unchanged; the existing test "every operation has a symbol" still passes with keys `["+", "×", "÷"]`.
- [ ] `npm test` and `npm run lint` pass.
- [ ] No files other than `src/calculator.js` and `test/calculator.test.js` change. No dependencies are added. Nothing under `.github/` changes.

## Out of scope

- Adding `subtract` to `operations`, choosing a symbol for it, and any change under `public/` (the issue defers these).
- Input validation or any change to `add`, `multiply` or `divide`.

## Approach

In `src/calculator.js`, add `subtract` after `add`, in the same style (plain function, no comments needed). Leave the `operations` export untouched.

## Tests

In `test/calculator.test.js`:
- Add `subtract` to the import from `../src/calculator.js`.
- Add `test("subtract", ...)` with `assert.equal` for `subtract(5, 3) === 2`, `subtract(3, 5) === -2` and `subtract(0.5, 2) === -1.5`.
- Leave the `operations` test as it is.

<!-- factory-record seq=2 run=47830510288 workflow=Factory spec at=2026-12-07T13:30:53.022Z -->
