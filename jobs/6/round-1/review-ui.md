PASS

## Summary

The scientific functions and the angle switch match the spec. I checked every listed value by calling `src/calculator.js` directly: `sin`/`cos` in degrees and radians (including exact `0` and `1` results), `tan` errors at 90° and 270°, `tan(45°)` is 1, unknown units throw `RangeError`, `log`, `ln`, `sqrt` and `power` return the expected values, and invalid input throws `RangeError` with a clear message. `npm test` (12 pass) and `npm run lint` pass.

I could not finish the browser check. Requests to the local server on loopback were refused by the sandbox permission layer, so I did not see the page render at 1280 px or 390 px. The page code (`public/index.html`, `public/app.js`) was read, not run. The read-through found no defects: the second number is disabled and not required for one-number functions, the angle switch defaults to degrees, and results and errors go to the existing `<output id="result">`.

## Notes

- Browser check still needed on a person's machine: `npm start`, then confirm the layout at both widths, keyboard focus order and the labels of the new controls.
- The server was stopped after the attempt. No files were changed.

<!-- factory-record seq=5 run=47835627332 workflow=Factory review: ui at=2026-12-07T13:59:19.139Z -->
