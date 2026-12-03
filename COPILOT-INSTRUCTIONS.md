# Copilot instructions

## Scope and learning integrity

- Keep changes inside `C:\Georges\Python-Quest` unless the user explicitly changes scope.
- Preserve the real browser-side Pyodide execution path and its worker boundaries.
- Do not place solutions in starters, examples, or visible feedback; preserve the inventory and canonical validators unless curriculum changes are explicitly requested.
- Keep the optional PIX Variables Lab isolated under `src/lab/`; do not change existing activity IDs, validators, expected answers, or progression when extending the lab.
- Keep visual block success separate from autonomous Python evidence and delayed consolidation. Never award XP or mark an existing mission complete from a lab result.
- Never use attempts, errors, time, or reading preferences to penalize learners or infer a diagnosis.
- Reading settings may affect presentation only, never learning records, XP, mastery, recommendations, difficulty, or quiz scoring.

## Accessibility

- Keep long reading content left-aligned and readable at 320 px, 200% zoom, and WCAG 1.4.12 text-spacing overrides.
- Keep code editors, examples, and terminals monospace and selectable; do not apply reading typography or paragraph spacing to code.
- Prefer local system fonts. Do not fetch web fonts or add a CDN dependency. Do not bundle Luciole unless a local asset and its distribution license have been verified.
- Keep settings preview, labels, keyboard focus, Escape behavior, and saved preferences accessible.
- Add focused Playwright and axe-core coverage for new learner-facing interface states.
- Ensure every block drag interaction has a keyboard equivalent and test the lab with reading preferences, 320 px layout, 200% zoom, and reduced motion.

## Validation

Before delivery, run `npm run qa`, `npm run verify`, `npm run test:lab`, `npm run test:e2e`, `npm run test:a11y`, and `npm run build` when feasible. Report exact commands and observed outcomes; do not claim a browser or audit passed unless it ran.

Do not commit or push unless explicitly requested.
