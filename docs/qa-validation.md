# QA and validation

## Automated content checks

`npm run qa` regenerates the after-inventory, verifies it against the frozen baseline, then runs the full Vitest suite. The suite:

- checks that all 119 activity IDs and their order remain unchanged;
- validates each starter and reference solution with the shared Pyodide execution function;
- checks accepted variants and ensures every starter fails its own mission;
- checks course examples execute independently and do not solve activities in their chapter;
- checks every quiz’s accepted and rejected response;
- checks all boss fixtures and local progress migrations;
- verifies that validator stdout/stderr is not included in the learner’s output.

## Browser checks

With Chrome available, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable and run `npm run test:e2e`. `npm run test:a11y` runs the axe-core and responsive checks. The browser suite covers all 13 worlds, Pyodide input, the first mission, boss retries, course example isolation, progress saving, and the development-only Activity Inspector.

`npm run verify` runs lint, type-check, QA, and the production build. Playwright is a separate command so that a missing browser is reported explicitly rather than silently skipped.

## Inventory

`docs/activity-inventory-before.json` is the pre-change baseline. `docs/activity-inventory-after.json` is generated from live campaign and test-fixture data. Do not edit the after-file by hand; run `npm run inventory`.
