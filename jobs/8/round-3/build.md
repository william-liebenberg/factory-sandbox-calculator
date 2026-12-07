BUILT

## Summary

Round 3 fixes the gate failure, and the PR diff now only changes `public/app.js`, `public/index.html`, `public/style.css`, `src/history.js` and `test/history.test.js`. The PR was still behind `main`: the changes to `.github/factory/config.json` shown in the diff came from main's newer commit "Sandbox E2E: auto-merge medium-risk jobs". It also still carried older `src/calculator.js` and `test/calculator.test.js` changes.

I merged `origin/main` into the branch, took main's versions of those two files and resolved the conflict in `public/app.js`. The history panel behaves as before, including one-number functions such as `√(9) = 3`.

Tests: `npm test` passes (20 tests) and `npm run lint` passes. Diff against main has no `.github/` or `package.json` entries.

## Notes

- Not done: the spec asks `npm run lint` to also check `src/history.js`. That needs an edit to `package.json`, a protected path, so a person should add `&& node --check src/history.js` to the `lint` script.
- The DOM wiring was not run in a browser here.

<!-- factory-record seq=7 run=47842391317 workflow=Factory build at=2026-12-07T14:35:40.810Z -->
