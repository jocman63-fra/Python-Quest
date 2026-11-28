# Accessibility and responsive checks

The app uses labelled controls, semantic headings, visible feedback regions, keyboard-operable choices, and responsive layouts. Settings are available as a modal with keyboard focus on open, a focus loop, Escape-to-close, and focus restoration to the opener.

## Reading preferences

The locally saved settings offer:

- Reading font: Standard system sans-serif or Verdana.
- Text size: Normal, Grande, or Très grande.
- Line spacing: Standard, Aéré, or Très aéré.
- Text spacing: Standard, Confort, or Large.
- Display density: Standard or Confort.
- Presets: Par défaut, Confort de lecture, and Personnalisé.

The comfort preset is optional and available to every learner. Settings affect presentation only; they are not used in XP, attempts, mastery, recommendations, difficulty, or quiz scoring. Version 4 saves migrate to version 5 while preserving learning history, course progress, completions, and drafts.

Reading fonts are local system stacks; no web font or CDN is requested. Luciole is not bundled because no local font asset or verified distribution license is present in the project. Python editors, course examples, and terminals keep an explicit monospace stack and are excluded from reading font/paragraph spacing changes. Code remains selectable and editable; terminal output can scroll when needed.

Long instructional prose is left-aligned and constrained to a readable line length. Feedback uses distinct success/help blocks. The layout supports responsive reflow and does not apply text justification.

## Automated and manual checks

Automated axe-core checks run at 320×568, 768×1024, 1366×768, and 1920×1080. Playwright also tests WCAG 1.4.12 text-spacing overrides at those sizes, settings persistence and keyboard operation, activity/course/toolbox states, no horizontal overflow at 320 px, and the editor/action at 200% zoom. See [TESTING.md](../TESTING.md) for commands and coverage.

Automated checks do not replace manual keyboard, screen-reader, browser zoom, and real-device review.
