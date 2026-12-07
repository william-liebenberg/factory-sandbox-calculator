BUILT

## Summary

Added the `check` script (`npm run lint && npm test`) to `package.json` and a README bullet. `npm run check` passes (lint, then 12 tests, exit 0). No dependency or `.github/` change.

## Notes

`&&` ordering gives the lint-failure behaviour; not run with a broken file. A `.gitignore` change in the workspace was not mine and was not committed.

<!-- factory-record seq=3 run=47845720428 workflow=Factory build at=2026-12-07T14:55:12.360Z -->
