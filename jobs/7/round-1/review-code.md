PASS

## Summary

The change meets the spec. `src/calculator.js` has a private `round` helper (`Number(value.toPrecision(12))`) that wraps the results of `add`, `subtract`, `multiply` and `divide`. The zero check in `divide` still runs before the division, and `operations` is unchanged. Nothing under `public/` or `.github/` changed.

The tests extend the existing ones with the spec cases: 0.1+0.2, 0.3-0.1, 0.1*3, 1/3, a large result, a tiny result, Infinity, NaN and zero. The existing assertions are kept and none was weakened. The 12-digit large-result value (123472030579) is correct, and the added cases would fail without the rounding.

## Notes

- Not every acceptance case is asserted: `divide(1, 3)` and `multiply(0.1, 3)` are, but there is no explicit test for `-0` results (the builder explains why, and the spec only requires that `-0` does not break the rounding).

<!-- factory-record seq=5 run=47838822160 workflow=Factory review: code at=2026-12-07T14:15:00.010Z -->
