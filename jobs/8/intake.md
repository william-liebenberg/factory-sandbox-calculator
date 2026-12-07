ACCEPT
Risk: medium
Surfaces: ui
Slug: add-history-panel

## Summary

Add a history panel under the calculator in `public/` that lists the last 10 calculations of the current page session, newest first, formatted as `a op b = result`. It updates after each calculation. Errors such as division by zero are listed too (for example `5 ÷ 0 = Cannot divide by zero`). Older entries drop off after 10. History lives in memory only and is gone on reload. Where practical, keep the history logic small and testable in its own module with tests; no dependencies.

Left out: persistence across reloads, a clear button, and click-to-reuse of entries (separate issues if wanted).

<!-- factory-record seq=1 run=47837634252 workflow=Factory intake at=2026-12-07T14:09:13.659Z -->
