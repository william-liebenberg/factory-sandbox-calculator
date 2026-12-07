PASS

## Summary

The scientific functions page flow works as the spec asks. The operator select groups the two-number operations and the one-number functions, the second number is disabled and not required for one-number functions, the degrees/radians switch defaults to degrees, and errors show in the existing output by message. Labels, the fieldset legend and native controls keep it keyboard-reachable with accessible names.

## Notes

- The "Angle unit" control is shown even when `+`, `log` or `√` is selected, where it has no effect. Hiding it for those operations would be clearer, but the spec does not require it.
- `form.elements.unit` works because the radios share `name="unit"`, but the fieldset also has `id="unit"`, so the name matches two elements. Renaming the fieldset id (for example `angle-unit`) would remove the ambiguity.

<!-- factory-record seq=5 run=47835622732 workflow=Factory review: ux at=2026-12-07T13:58:11.208Z -->
