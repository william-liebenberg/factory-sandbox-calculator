APPROVE

## Summary

The change adds `"check": "npm run lint && npm test"` to `package.json` and a README bullet saying `npm run check` runs lint and then the tests. The diff is just those two files. The existing `start`, `lint` and `test` scripts are unchanged, no dependency was added, and nothing under `.github/` changed.

All acceptance criteria are met. The gate passed, running `npm run check` with lint clean and 13 of 13 tests passing. The code-quick review passed with no notes. The risk is low and none of the escalation conditions apply.

<!-- factory-record seq=10 run=47851393506 workflow=Factory approve at=2026-12-07T15:17:37.989Z -->
