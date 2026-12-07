READY

## Summary

Add an npm script `check` to `package.json` that runs `npm run lint && npm test`, and mention it in the README's command list. No dependency, no code change.

## Acceptance criteria

- [ ] `package.json` `scripts` has `"check": "npm run lint && npm test"`, and the existing `start`, `lint` and `test` scripts are unchanged.
- [ ] `npm run check` runs lint first, then the tests, and exits 0 on the current code.
- [ ] `npm run check` exits non-zero without running the tests when lint fails (`&&` ordering).
- [ ] `README.md` mentions `npm run check` as running lint and then the tests, beside the existing `npm test` / `npm run lint` line.
- [ ] No dependency added; `package.json` stays valid JSON; nothing under `.github/` changes.

## Out of scope

- Changing `lint` or `test`, adding linters, formatters or CI changes.
- New tests of calculator code.

## Approach

- `package.json`: add `"check": "npm run lint && npm test"` after `test` in `scripts`.
- `README.md`: add a bullet after the `npm test` one, e.g. "`npm run check` runs `npm run lint` and then `npm test`."

## Tests

No new test file; a script chain is not unit-tested in this project. Verify by running `npm run check` (exit 0) and confirming `npm test` still passes.

<!-- factory-record seq=2 run=47844856625 workflow=Factory spec at=2026-12-07T14:45:19.668Z -->
