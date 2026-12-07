PASS

## Summary

The change adds an exported `percent(part, whole)` that matches the spec: it throws a `RangeError` when `whole` is 0 (including `0/0`), rounds through `round`, and is not registered in `operations` or `functions`. The new test covers every acceptance criterion, and the gate's checks passed.

## Notes

The test import line in `test/calculator.test.js` is now long; lint passed, so this is optional to wrap.

<!-- factory-record seq=7 run=47844555063 workflow=Factory review: code-quick at=2026-12-07T14:44:01.455Z -->
