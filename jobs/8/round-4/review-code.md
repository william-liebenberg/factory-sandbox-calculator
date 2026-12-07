PASS

## Summary

The change meets the spec: `src/history.js` has `createHistory` (newest first, limit, copy) and `formatEntry`. `app.js` adds an entry for successes and errors and re-renders with `textContent`. `index.html` has the History section with its placeholder. There are no new dependencies. `npm test` passes (20 tests). The unary `op(a)` format is a reasonable fit for the functions now on main, and it has a test.

## Notes

- `npm run lint` does not check `src/history.js`. The spec asks for this, but `package.json` is a protected path, so the omission is accepted. A person can add `&& node --check src/history.js` later.
- For unary functions that take a unit (the `unit` radio), the history entry does not show the unit, so `sin(90) = 1` could be degrees or radians. This is not in the spec, so it is not a blocker.
- The DOM wiring has no automated test, as the spec says.

<!-- factory-record seq=12 run=47846614280 workflow=Factory review: code at=2026-12-07T14:54:21.219Z -->
