PASS

## Summary

The change meets every acceptance criterion. The functions, rounding, `RangeError` cases, `^` in `operations`, `functions` map, page controls (degrees default, second input disabled and not required for one-number functions), README and tests are all there. No dependency is added and `.github/` is untouched. The page was not run in a browser; I read its code only.

## Notes

- `log` and `ln` round to 12 decimals, so a result very close to zero (for example `ln(1.0000000000001)`) is rounded. This is harmless.

<!-- factory-record seq=5 run=47835618117 workflow=Factory review: code at=2026-12-07T13:58:27.669Z -->
