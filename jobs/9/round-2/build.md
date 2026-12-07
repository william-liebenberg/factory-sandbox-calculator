BLOCKED

## Summary

The spec cannot be built as written. Its core requirement is a new `check` script in `package.json`. But `package.json` is listed in `protected_paths` in `.github/factory/config.json`, so the gate fails any round that changes it. That is what happened in round 1.

I could not satisfy both the spec and the gate, so I delivered no commits. Round 1's change is still on the branch and would fail the gate again.

A person needs to decide one of these:
- Add the `"check": "npm run lint && npm test"` script to `package.json` by hand.
- Remove `package.json` from `protected_paths`.
- Close the issue.

## Notes

The README-only part of the change is possible, but it would document a script that doesn't exist. I did not do it.

<!-- factory-record seq=5 run=47847819119 workflow=Factory build at=2026-12-07T15:01:30.156Z -->
