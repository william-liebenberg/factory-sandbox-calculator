PASS

## Summary

Round 1 review of issue #3 (add `subtract`). The change matches the spec: `subtract(a, b)` returns `a - b` as a named export of `src/calculator.js`, with a `subtract` test covering 5-3, 3-5 and 0.5-2 in `test/calculator.test.js`. `operations` is unchanged, only the two allowed files differ from `origin/main`, and nothing under `.github/` or `package.json` changed. I ran `npm test` (5 tests, all pass) and `npm run lint` (passes).

## Notes

- `subtract` is not in `operations` and has no page entry, as the spec requires. A later issue can add it.

<!-- factory-record seq=5 run=47832521740 workflow=Factory review: code-quick at=2026-12-07T13:41:32.291Z -->
