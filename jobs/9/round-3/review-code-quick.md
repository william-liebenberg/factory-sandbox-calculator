PASS

## Summary

The round-3 change is correct. `package.json` adds `"check": "npm run lint && npm test"` after `test`, leaving `start`, `lint` and `test` unchanged. The README gains a bullet saying `npm run check` runs lint and then the tests. No dependency was added and nothing under `.github/` changed. `npm run check` exits 0 here, with lint clean and 13 of 13 tests passing. The `&&` ordering means lint failure stops before tests run.

## Notes

Round 2 had no review of its own, so there were no earlier findings to check.

<!-- factory-record seq=9 run=47850302117 workflow=Factory review: code-quick at=2026-12-07T15:13:03.805Z -->
