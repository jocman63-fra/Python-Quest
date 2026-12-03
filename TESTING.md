# Testing

## Commands

```powershell
npm run qa
npm run verify
npm run test:lab
npm run test:e2e
npm run test:a11y
npm run build
```

`npm run verify` runs lint, type-checking, activity inventory QA, unit/runtime tests, and the production build. `npm run qa` checks the 119-activity inventory and runs Vitest. `npm run test:lab` runs the focused lab model, interface, and Python execution tests. `npm run test:a11y` runs the axe-core Playwright suite; `npm run test:e2e` covers browser behavior.

For installed Chrome on Windows:

```powershell
$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run test:e2e
npm run test:a11y
```

## Accessibility coverage

The Playwright suite checks:

- axe-core at 320×568, 768×1024, 1366×768, and 1920×1080.
- WCAG 1.4.12 line-height, paragraph-spacing, letter-spacing, and word-spacing overrides at all four sizes.
- Settings preview, local persistence, keyboard focus, Tab wrapping, Escape close, and opener focus restoration.
- That changing settings does not change XP, completions, attempts, or mastery, and settings time does not accumulate as mission time.
- Code, quiz, debugging, boss, course, toolbox, and review states.
- No horizontal page overflow at 320 px; the editor and primary action remain available at 200% zoom.
- The PIX Lab builder can be operated with keyboard controls, announces memory changes, and supports drag-and-drop without requiring it.
- The PIX Lab journey checks variable recognition, block ordering, memory values, Python execution, save persistence, and return to the existing adventure.

Unit tests validate version 6-to-7 save migration, preservation of learner progress, and normalization of invalid preference values and lab data. The Playwright suite also checks the running app with its browser-side Pyodide runtime.

Automated checks do not replace manual keyboard, screen-reader, browser zoom, contrast, and physical-device review.
