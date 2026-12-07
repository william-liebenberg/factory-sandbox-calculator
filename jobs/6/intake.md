ACCEPT
Risk: medium
Surfaces: ui
Slug: add-scientific-functions

## Summary

First slice of the scientific calculator, built with no dependencies:
- New pure functions in `src/calculator.js` with tests: sin, cos, tan, log (base 10), natural log, square root, and power (x^y). Invalid input (log of zero or a negative number, square root of a negative number) is rejected with a clear error.
- A degrees/radians switch that applies to sin, cos and tan.
- Buttons for these functions and the switch on the page, reusing the existing display.

Left out, for issues of their own: memory keys (M+, M-, MR, MC) and any other functions such as inverse trig or constants.

<!-- factory-record seq=1 run=47832617794 workflow=Factory intake at=2026-12-07T13:42:01.732Z -->
