# Copilot instructions

## Scope and learning integrity

- Keep changes inside `C:\Georges\Python-Quest` unless the user explicitly changes scope.
- Preserve the real browser-side Pyodide execution path and its worker boundaries.
- Do not place solutions in starters, examples, or visible feedback; preserve the inventory and canonical validators unless curriculum changes are explicitly requested.
- Never use attempts, errors, time, or reading preferences to penalize learners or infer a diagnosis.
- Reading settings may affect presentation only, never learning records, XP, mastery, recommendations, difficulty, or quiz scoring.

## Accessibility

- Keep long reading content left-aligned and readable at 320 px, 200% zoom, and WCAG 1.4.12 text-spacing overrides.
- Keep code editors, examples, and terminals monospace and selectable; do not apply reading typography or paragraph spacing to code.
- Prefer local system fonts. Do not fetch web fonts or add a CDN dependency. Do not bundle Luciole unless a local asset and its distribution license have been verified.
- Keep settings preview, labels, keyboard focus, Escape behavior, and saved preferences accessible.
- Add focused Playwright and axe-core coverage for new learner-facing interface states.

## Validation

Before delivery, run `npm run qa`, `npm run verify`, `npm run test:e2e`, `npm run test:a11y`, and `npm run build` when feasible. Report exact commands and observed outcomes; do not claim a browser or audit passed unless it ran.

Do not commit or push unless explicitly requested.
