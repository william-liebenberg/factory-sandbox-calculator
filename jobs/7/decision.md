APPROVE

## Summary

The change does what issue #7 asked. `src/calculator.js` gets a private `round` helper (`Number(value.toPrecision(12))`) that wraps the results of `add`, `subtract`, `multiply` and `divide`. The zero check in `divide` still runs before the division, and `operations` is unchanged. The diff touches only `src/calculator.js` and `test/calculator.test.js`: no `.github/`, no `public/`, no new dependencies.

The tests extend the existing ones with the acceptance cases: 0.1+0.2, 0.3-0.1, 0.1*3, 1/3, a large result, a tiny result, Infinity, NaN and zero.

The gate passed (`npm test`, `npm run lint`), and the code review of round 1 passed. Its only note was that there is no explicit `-0` assertion, which the spec does not require.

No escalation trigger applies: no auth, payments, CI, schema or dependency change. The rounding is the exact behavior the issue requested, not a new product decision.

<!-- factory-record seq=6 run=47839666757 workflow=Factory approve at=2026-12-07T14:19:15.423Z -->
