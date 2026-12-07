READY

## Summary

Round the result of `add`, `subtract`, `multiply` and `divide` in `src/calculator.js` to 12 significant digits, so `add(0.1, 0.2)` returns `0.3`. The divide-by-zero `RangeError` stays. No dependencies, no UI change.

## Acceptance criteria

- [ ] `add(0.1, 0.2) === 0.3`.
- [ ] `subtract(0.3, 0.1) === 0.2` (raw result is `0.19999999999999998`).
- [ ] `multiply(0.1, 3) === 0.3` (raw result is `0.30000000000000004`).
- [ ] `divide(1, 3) === 0.333333333333` (12 significant digits).
- [ ] Results that are already exact are unchanged: `add(2, 3) === 5`, `subtract(3, 5) === -2`, `multiply(4, 2.5) === 10`, `divide(9, 3) === 3`.
- [ ] Rounding is to significant digits, not decimal places: `multiply(123456789, 1000.123456789)` keeps 12 significant digits, and small results such as `multiply(1e-10, 3e-10)` keep their significant digits.
- [ ] `divide(1, 0)` still throws `RangeError`.
- [ ] Every operation returns a number (not a string), and `0`, `-0`, `Infinity` and `NaN` inputs do not break the rounding.
- [ ] `operations` keeps its keys `+`, `×`, `÷`; `public/app.js` is unchanged.
- [ ] `npm test` and `npm run lint` pass.

## Out of scope

- Changing the display (`public/app.js`, `index.html`) or adding a `−` entry to `operations`.
- Making rounding configurable, or rounding inputs.
- New operations, new dependencies, or any change under `.github/`.

## Approach

In `src/calculator.js`, add a small non-exported helper `round(value)` that returns `Number(value.toPrecision(12))`. `toPrecision` and `Number` already handle 0, -0, Infinity, NaN and exponent notation. Wrap the return value of `add`, `subtract`, `multiply` and `divide` with it. In `divide`, keep the zero check before the division. Add a one-line comment saying why the results are rounded.

## Tests

In `test/calculator.test.js`, extend the existing `add`, `subtract`, `multiply` and `divide` tests (keep the existing assertions) with the cases from the acceptance criteria: `add(0.1, 0.2)`, `subtract(0.3, 0.1)`, `multiply(0.1, 3)`, `divide(1, 3)`, a case that shows significant digits rather than decimal places (a large and a tiny result), and an exact result left unchanged. Use `assert.equal`, as the file does.

<!-- factory-record seq=2 run=47835390950 workflow=Factory spec at=2026-12-07T14:00:12.941Z -->
