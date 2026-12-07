APPROVE

## Summary

Adds an exported `subtract(a, b)` returning `a - b` to `src/calculator.js`, with a `subtract` test (5-3, 3-5, 0.5-2) in `test/calculator.test.js`. All acceptance criteria are met: `operations` is unchanged, only those two files differ from `main`, no dependencies were added, and nothing under `.github/` changed. The gate passed (`npm test`, `npm run lint`) and the code-quick review passed with no problems. Nothing touches auth, money, CI, schemas or dependencies, and no product decision was made.

<!-- factory-record seq=6 run=47833375782 workflow=Factory approve at=2026-12-07T13:46:26.289Z -->
