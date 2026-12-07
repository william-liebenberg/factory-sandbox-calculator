BUILT

## Summary

The change from round 1 is already on the PR branch (commit 6a4d57b). It adds `"check": "npm run lint && npm test"` to `package.json` and a README bullet. With `package.json` no longer protected, per the maintainer's feedback, nothing more is needed, so I pushed no new commits. `npm run check` passes: lint is clean and all 13 tests pass.

## Notes

The gate failure in round 1 was only the protected path. Nothing under `.github/` changed.

<!-- factory-record seq=7 run=47849145674 workflow=Factory build at=2026-12-07T15:07:14.998Z -->
