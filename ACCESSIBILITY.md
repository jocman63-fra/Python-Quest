# Accessibility

Python Quest offers optional reading and display controls to all learners. They are presentation preferences, not learner classifications.

## Reading controls

- **Police de lecture:** Standard system sans-serif or Verdana.
- **Taille du texte:** Normale, Grande, Très grande.
- **Interligne:** Standard, Aéré, Très aéré.
- **Espacement du texte:** Standard, Confort, Large.
- **Densité d’affichage:** Standard or Confort.
- **Préréglages:** Par défaut, Confort de lecture, Personnalisé.

Changes are previewed live and saved locally. Applying any option must not modify XP, completions, attempts, mastery, review assignments, recommendations, difficulty, or quiz results. Settings time is excluded from active mission time. Existing version 4 saves migrate to version 5 without losing learner data; legacy `bossLives` remains discarded.

## Fonts and code

Reading text uses local system fonts only. Standard resolves through the operating system sans-serif stack; Verdana is offered as a local alternative. No remote font or CDN is used. Luciole is not included because this repository contains no local Luciole asset or verified distribution license.

Python editors, course examples, code samples, and terminal output use an explicit monospace stack. Reading font and paragraph-spacing preferences must not change code font family or introduce wrapping that alters code content. Code remains selectable; long output may scroll inside its own terminal.

## Layout and interaction

Long prose is left-aligned, readable in a constrained measure, and presented without justification. Success and help feedback use distinct, readable blocks. Settings are keyboard operable, receive focus when opened, keep Tab navigation within the modal, close with Escape, and return focus to the opener.

The UI must remain usable with WCAG 1.4.12 text-spacing overrides, 200% browser zoom, and narrow 320 px viewports. The browser test suite exercises code, quiz, debugging, boss, course, toolbox, settings, and review surfaces. Automated axe-core checks do not replace manual screen-reader, keyboard, and device testing.

See [docs/accessibility.md](docs/accessibility.md) and [TESTING.md](TESTING.md) for the detailed implementation and validation notes.
