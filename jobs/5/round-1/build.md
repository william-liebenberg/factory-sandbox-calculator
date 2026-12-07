BUILT

## Summary

Added an exported `percent(part, whole)` to `src/calculator.js`. It returns `part / whole * 100` rounded with `round`, and throws `RangeError("Cannot take a percentage of zero")` when `whole` is 0, including `percent(0, 0)`. It is not in `operations` or `functions`, and `public/` is untouched. Added a `percent` test in `test/calculator.test.js` covering all the acceptance criteria. `npm test` passes (13 tests) and `npm run lint` passes.

## Notes

The change is small and mirrors `divide`. The working tree also had changes to `.github/` and `.gitignore` that I did not make; they were left out of the commit.

<!-- factory-record seq=5 run=47843085611 workflow=Factory build at=2026-12-07T14:38:43.923Z -->
