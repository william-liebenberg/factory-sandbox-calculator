BUILT

## Summary

Round 2 fixes the gate failure: the PR no longer touches `.github/` or `package.json`, and I removed the stray `.claude/` and `.gitignore` changes. I merged `origin/main` (scientific functions) and resolved the conflict in `public/app.js`. The history now also handles one-number functions, shown as `√(9) = 3`. Tests: `npm test` passes (20 tests, one added); every file was checked with `node --check`. The final diff against main is only `public/app.js`, `public/index.html`, `public/style.css`, `src/history.js` and `test/history.test.js`.

## Notes

- Not done: the spec asks `npm run lint` to cover `src/history.js`. That means editing `package.json`, which is a protected path, so a person should add `&& node --check src/history.js` to the `lint` script.
- The DOM wiring was not run in a browser here.

<!-- factory-record seq=5 run=47840956062 workflow=Factory build at=2026-12-07T14:28:03.537Z -->
