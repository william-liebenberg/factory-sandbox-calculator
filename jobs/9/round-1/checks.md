FAIL

## Summary

The pull request changes protected paths, which the factory never merges:

- `package.json`

Undo these changes: restore each file as it is on the base branch. A change there needs a person (`protected_paths` in .github/factory/config.json).

<!-- factory-record seq=4 run=47847677110 workflow=Factory gate at=2026-12-07T14:55:51.301Z -->
