BUILT

## Summary

Added a private `round(value)` helper (`Number(value.toPrecision(12))`) in `src/calculator.js` and wrapped the results of `add`, `subtract`, `multiply` and `divide` with it. The zero check in `divide` stays before the division. Extended the existing tests with the acceptance cases: 0.1+0.2, 0.3-0.1, 0.1*3, 1/3, a large result, a tiny result, Infinity, NaN and zero.

`npm test` passes (5 tests) and `npm run lint` passes.

## Notes

`toPrecision` turns `-0` into `0`, so the tests do not assert that `-0` is preserved. The spec only asks that `-0` does not break the rounding. Nothing under `.github/` or `public/` changed.

<!-- factory-record seq=3 run=47836823289 workflow=Factory build at=2026-12-07T14:09:47.752Z -->
