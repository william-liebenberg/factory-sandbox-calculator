READY

## Summary

Add the scientific functions of the intake's first slice, with no dependencies: sin, cos, tan, log10, natural log, square root and power (x^y) as pure functions in `src/calculator.js`, a degrees/radians switch that applies to sin, cos and tan, and the controls for them on the existing page. Memory keys and other functions are left out.

## Acceptance criteria

- [ ] `src/calculator.js` exports `sin`, `cos`, `tan` (each `(x, unit = "rad")`, where `unit` is `"deg"` or `"rad"`), `log` (base 10), `ln`, `sqrt` and `power(a, b)`.
- [ ] `sin(90, "deg")` is `1`, `cos(180, "deg")` is `-1`, `cos(90, "deg")` is `0` and `sin(180, "deg")` is `0` exactly (no `6.1e-17` noise; round results to 12 decimal places or equivalent). Radians: `sin(Math.PI / 2)` is `1`.
- [ ] `tan(90, "deg")` (and `tan(270, "deg")`, `tan(Math.PI / 2)` in radians) throws `RangeError`, not a huge number. `tan(45, "deg")` is `1`.
- [ ] An unknown `unit` throws `RangeError`.
- [ ] `log(1000)` is `3`; `ln(Math.E)` is `1`; `log(0)`, `log(-1)`, `ln(0)` and `ln(-1)` throw `RangeError` with a clear message.
- [ ] `sqrt(9)` is `3`; `sqrt(0)` is `0`; `sqrt(-1)` throws `RangeError`.
- [ ] `power(2, 10)` is `1024`; `power(2, -1)` is `0.5`; a result that is `NaN` (for example `power(-8, 0.5)`) or not finite throws `RangeError`.
- [ ] Existing `add`, `multiply`, `divide` and their behavior are unchanged.
- [ ] The page has a degrees/radians switch (default: degrees) and a way to apply sin, cos, tan, log, ln and √ to the first number, and `^` as a two-number operation. Results and errors show in the existing `<output id="result">`, errors by their message, as today.
- [ ] Controls have accessible labels; the second number is not required when a one-number function is chosen.
- [ ] `npm test` and `npm run lint` pass. No dependency is added; `.github/` is not changed.

## Out of scope

- Memory keys (M+, M-, MR, MC).
- Inverse trig, hyperbolic functions, constants (π, e), factorial, other log bases, expression parsing, history, a keypad redesign.

## Approach

- `src/calculator.js`: add `power` and register it in `operations` as `"^"` (so the binary select picks it up). Add the unary functions and export a `functions` map `{ sin, cos, tan, log, ln, "√": sqrt }` (each `(x, unit)`; only the trig ones use `unit`). Convert degrees with `x * Math.PI / 180`; round trig results to 12 decimals to hide float noise; for `tan`, throw `RangeError` when `cos` rounds to 0. Use `RangeError` with messages like "Cannot take the logarithm of a non-positive number", as `divide` does.
- `public/index.html` and `public/app.js`: put the operator select to contain both groups (binary operations and the unary functions, as `<optgroup>`s, or equivalent), add a degrees/radians control (radio pair or select, labeled "Angle unit"), and when a unary function is selected disable and un-require the second input. On submit call `functions[op](a, unit)` or `operations[op](a, b)`; keep the try/catch. Small additions to `public/style.css` only if needed for layout.
- `README.md`: one line mentioning the scientific functions.

## Tests

In `test/calculator.test.js`, using `node:test` and `assert/strict` as now: add a test per new function covering the values and errors listed above (both units for sin, cos, tan; `assert.throws(..., RangeError)` for invalid input), and update "every operation has a symbol" to `["+", "×", "÷", "^"]`, plus one that checks the keys of `functions`. The page is not unit tested (as today); check it by running `npm start`.

## Summary

Spec ready for issue #6, following the intake's scope: pure functions in `src/calculator.js`, a degrees/radians switch and buttons on the page; memory keys left out. No decision needs a person.

<!-- factory-record seq=2 run=47833479794 workflow=Factory spec at=2026-12-07T13:46:52.960Z -->
