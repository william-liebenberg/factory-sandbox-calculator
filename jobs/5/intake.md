ACCEPT
Risk: low
Surfaces: none
Slug: add-percent-function

## Summary

Add an exported `percent(part, whole)` function to `src/calculator.js` that returns what percent `part` is of `whole` (`part / whole * 100`), rounded like the other operations.

- `percent(25, 200)` returns `12.5`.
- `percent(1, 0)` throws a `RangeError` with a clear message, the same way `divide` does, instead of returning `Infinity`.
- Tests are added in `test/calculator.test.js`.

Left out: a button or any other change to the page in `public/`. The issue asks only for the function. A UI control would be a separate issue if wanted.

<!-- factory-record seq=3 run=47841200605 workflow=Factory intake at=2026-12-07T14:27:09.681Z -->
