BUILT

## Summary

Added `sin`, `cos`, `tan` (deg/rad, 12-decimal rounding, `RangeError` where tan is undefined or the unit is unknown), `log`, `ln`, `sqrt`, `power` (`^` in `operations`) and a `functions` map to `src/calculator.js`. The page has a "Angle unit" radio pair (default degrees), grouped operation options, and the second input is disabled and not required for one-number functions. README updated. Tests added for every function. `npm test` (12 pass) and `npm run lint` pass.

## Notes

The working tree had pre-existing changes to `.github/` and `.gitignore` that are not mine; I did not commit them. The page was not run in a browser.

<!-- factory-record seq=3 run=47834359809 workflow=Factory build at=2026-12-07T13:53:02.083Z -->
