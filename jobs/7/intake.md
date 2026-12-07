ACCEPT
Risk: medium
Surfaces: none
Slug: round-results-12-digits

## Summary

Round the result of every operation in `src/calculator.js` (add, subtract, multiply, divide) to 12 significant digits, so `add(0.1, 0.2)` returns `0.3`. Add tests covering the rounding of `add`, `multiply` and `divide` (and `subtract`, since it is covered by "every operation"). The divide-by-zero error stays as it is. No dependencies are added.

Risk is medium because it changes the numeric results that the page and other callers rely on. The change shows only as cleaner numbers in the existing display, so there is no UI work.

<!-- factory-record seq=1 run=47834527403 workflow=Factory intake at=2026-12-07T13:52:26.904Z -->
