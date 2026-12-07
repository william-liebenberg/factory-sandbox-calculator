APPROVE

## Summary

The change adds an exported `percent(part, whole)` to `src/calculator.js`. It returns `part / whole * 100` rounded through `round`. It throws `RangeError("Cannot take a percentage of zero")` when `whole` is 0, including `percent(0, 0)`. The diff touches only `src/calculator.js` and `test/calculator.test.js`. Nothing in `.github/`, `package.json` or `public/` changed. `operations` and `functions` are unchanged.

Every acceptance criterion of the spec is covered by the new `percent` test. The gate passed `npm test` and `npm run lint`, and the code-quick review passed. Its only note was an optional wrap of a long import line. The change stays within the intake's scope, and none of the escalation conditions apply (no auth, money, CI, schema, dependency or product decision).

<!-- factory-record seq=8 run=47845439448 workflow=Factory approve at=2026-12-07T14:49:11.316Z -->
