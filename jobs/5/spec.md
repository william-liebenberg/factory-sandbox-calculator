READY

## Summary

Add an exported `percent(part, whole)` function to `src/calculator.js` that returns what percent `part` is of `whole`, i.e. `part / whole * 100`, rounded to 12 significant digits like `add`/`divide`. A zero `whole` throws a `RangeError` instead of returning `Infinity`/`NaN`.

## Acceptance criteria

- [ ] `percent(25, 200)` returns `12.5`.
- [ ] `percent(1, 0)` throws `RangeError` with a clear message ("Cannot take a percentage of zero").
- [ ] `percent(0, 0)` also throws `RangeError` (not `NaN`).
- [ ] `percent(50, 50)` returns `100`; `percent(0, 5)` returns `0`; `percent(-1, 4)` returns `-25`.
- [ ] Float noise is hidden: `percent(0.3, 3)` returns `10`, and `percent(1, 3)` returns `33.3333333333`.
- [ ] `percent` is a named export of `src/calculator.js`.
- [ ] `operations` and `functions` are unchanged (the existing test on `operations` keys still passes), so the page behaves as before.
- [ ] `npm test` and `npm run lint` pass.

## Out of scope

- Any change to `public/` (no button, no key, no entry in `operations` or `functions`). A UI control would be a separate issue.
- Changes to other operations, new dependencies, README changes.

## Approach

In `src/calculator.js`, add next to `divide`:

```js
export function percent(part, whole) {
  if (whole === 0) throw new RangeError("Cannot take a percentage of zero");
  return round((part / whole) * 100);
}
```

It is not registered in `operations` or `functions`.

## Tests

In `test/calculator.test.js`, import `percent` and add a `test("percent", ...)` after `divide`, covering each criterion above: the `12.5` example, 100, 0, negative, float noise, and `assert.throws(() => percent(1, 0), RangeError)` and the same for `percent(0, 0)`.

## Summary of decisions

The issue is clear after the author's clarifying comment; no person decision is needed.

<!-- factory-record seq=4 run=47842102342 workflow=Factory spec at=2026-12-07T14:32:01.386Z -->
