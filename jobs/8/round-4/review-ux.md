PASS

## Summary

The history panel does what the spec promises. Each submit adds an entry, errors such as division by zero are listed, the newest entry comes first, and an empty state ("No calculations yet") shows until the first calculation. The list is built with `textContent`, and the existing result output is unchanged. The panel is a `section` with an `h2` heading and an `ol#history` list, so it is readable by screen readers. Round 3 had no review files, so there were no earlier findings to check.

## Notes

- The spec asked for `npm run lint` to also check `src/history.js`. That needs a `package.json` edit, which is a protected path, so a person should add it if wanted.
- The unit (`unit`) is not shown in a history entry for unary functions. The spec does not ask for it, so this is only a note.

<!-- factory-record seq=12 run=47846619203 workflow=Factory review: ux at=2026-12-07T14:57:42.688Z -->
