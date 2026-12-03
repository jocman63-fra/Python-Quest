# PIX Variables Lab V1

## Scope and boundaries

The pilot teaches variables and assignment only. It lives in `src/lab/` and is launched optionally from the application. It does not replace or complete any of the existing activities, alter their validators, award XP, or introduce a backend.

The UI consists of:

- `VariableLab.tsx`: six-stage learner journey, accessible dialog, Python execution, and lab progress reporting;
- `BlockBuilder.tsx`: three guided slots with optional drag-and-drop, keyboard selection, card removal, and a bounded session undo/redo history;
- `LabCard.tsx`: the shared semantic card registry and renderer used by the available-card bank and program lines;
- `PixelMemory.tsx`: current variable name, content, type, prior value, and optional energy meter;
- `labModel.ts`: card factories, Python generation, identifier checking, evidence progression, and delayed consolidation rules;
- `variableLab.css`: responsive layout, focus treatment, centralized card family color/shape/border tokens, and reduced-motion rules.

The lab uses the shared browser Pyodide worker through an execution-only API. It does not pass lab code through activity validators. Python success is checked against the actual inspected variable in the execution namespace. The worker and runtime remain shared with the existing engine; this is not a security sandbox.

## Python Stack interaction

The first exercise asks for one instruction using three labelled slots: name, give, and content. The `carburant = 60` transfer task repeats the same one-line pattern with a new name. Reordering controls appear with a two-line program; insertion of a third line is reserved for the overwrite exercise. Every operation has a keyboard-operable control. Generated code preserves line boundaries, and multi-line missions execute through Pyodide so the trace, console, and memory reflect the runtime state.

## Progression and saved data

The six active stages are `discover`, `transfer`, `understand`, `overwrite`, `partial`, and `autonomous`. The old `assemble` step is retained only as legacy progress history; a completed legacy assembly maps to the new first build step, while a completed discovery quiz alone does not skip it. The derived mastery states preserve recognition and assembly history without treating an old quiz as a new build.

Stage attempts, active time, cards used, conceptual-error counts, hints, contexts, and success timestamps are held in `VariableLabProgress` and included under `Progress.labProgress`. Editor undo/redo snapshots are session-only and are not saved. Schema version 7 migration preserves existing saves. A distinct `outils = 5` challenge becomes due 24 hours after autonomous success; only passing this different context records consolidation.

## Editorial and human validation

Automated editorial checks cover every active stage: prompt length, no more than one new concept, first-use definitions for jargon, actionable error feedback, observable outcomes, decreasing help, a new-name transfer, and independent Python only at the end. The interaction and browser suites cover success/error feedback, transfer, keyboard controls, card recovery, undo/redo, row ordering and insertion, persistence, and responsive/accessibility behavior. Each card family has a shared category label, color token, shape token, and border token; color is never the only identifying signal.

Before release, review the lab with learners and educators using this eight-question grid. Record observations separately from saved mastery/progress; do not treat these answers as learner statistics.

| # | Human test question |
| --- | --- |
| 1 | Before placing a card, can the learner say what PIX needs and identify the three available cards? |
| 2 | Can the learner complete the first instruction using clicks or drag-and-drop without seeing line-management controls? |
| 3 | After the run, can the learner point to the name, `=`, and the stored value in `energie = 100`? |
| 4 | Can the learner reuse the same pattern for `carburant = 60` without copying the first variable name? |
| 5 | When the two-line program is out of order, can the learner move the assignment above `print` and explain what changed? |
| 6 | Can the learner insert the third line only in the overwrite exercise and predict the final value before running it? |
| 7 | As prompts and cards are reduced, can the learner still complete the partial-help task without being given the final Python answer? |
| 8 | Can the learner write and run Python independently, using keyboard-only interaction at 320 px and 200% zoom if needed? |

Passing automated checks does not prove that a child understands the concept. Human observation and discussion are still required.

## Accessibility and responsive behavior

Cards are labelled with their category and content. Mouse/touch drag is optional; keyboard users can select a slot, place or remove a card, undo or redo edits, reorder rows, and navigate to the run action. Memory changes are announced. The dialog closes with Escape and returns focus to its opener. The layout collapses to a single column on narrow screens and honors reduced motion and inherited reading preferences.

## Validation

Run `npm run test:lab`, `npm run qa`, `npm run verify`, `npm run test:e2e -- --workers=1`, `npm run test:a11y`, and `npm run build`. Browser coverage should include the complete lab journey, keyboard assembly and row operations, Pyodide inspection, persistence, the 320 px viewport, and 200% zoom.
