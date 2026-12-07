APPROVE

## Summary

The change adds sin, cos, tan, log (base 10), ln, √ and power (`^`) to `src/calculator.js`. It adds a degrees/radians switch (default degrees) and grouped operation options on the page. The second number is disabled and not required for one-number functions. The README has a line about the new functions. Existing `add`, `multiply` and `divide` are unchanged.

I read the whole diff against `main`: no dependency is added, `.github/` is untouched, and nothing touches auth, payments, CI, schemas or other sensitive areas. Every acceptance criterion in the spec is met. The code review passed after calling the functions directly. The gate passed, with `npm test` (12 tests) and `npm run lint`. The UI and UX reviews passed.

Notes for the maintainer:
- No reviewer could run the page in a browser, so the layout at 1280 px and 390 px is unchecked. Run `npm start` and look once.
- Optional polish from the reviewers: hide the angle unit control for operations where it does nothing, and rename the fieldset `id="unit"` so it does not clash with the radios' `name="unit"`.
- As the intake decided, memory keys (M+, M-, MR, MC) from the issue are left out for a separate issue.

<!-- factory-record seq=6 run=47836638331 workflow=Factory approve at=2026-12-07T14:04:30.930Z -->
