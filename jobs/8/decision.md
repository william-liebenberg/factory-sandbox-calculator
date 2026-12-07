APPROVE

## Summary

The change adds a history panel under the calculator. `src/history.js` provides `createHistory` (newest first, limit 10, `entries()` returns a copy) and `formatEntry` (`a op b = result`, and `op(a) = result` for unary functions). `public/app.js` records every submit, errors included, and re-renders the list with `textContent`. `public/index.html` has the History section with an empty-state line, and `public/style.css` adds minimal styling. `test/history.test.js` has 5 tests covering the new module.

The diff touches only these 5 files. It changes no auth, money, CI or config, no `.github/`, no `package.json`, no dependency, and no public API. It follows maintainer feedback 1: round 4 changed no code.

Verification: the gate passed (`npm test`, 20 tests, and `npm run lint`). The code, UX and UI reviewers all passed.

Notes for a person (none blocking):
- `npm run lint` does not check `src/history.js`. The spec asked for `&& node --check src/history.js` in `package.json`, a protected path, so it was left out. A person can add it.
- A history entry for a unary function does not show the unit (degrees or radians), so `sin(90) = 1` is ambiguous. The spec does not ask for the unit.
- The reviewers could not check the layout in a browser. The DOM wiring has no automated test, as the spec says.

<!-- factory-record seq=13 run=47848202563 workflow=Factory approve at=2026-12-07T15:02:43.496Z -->
