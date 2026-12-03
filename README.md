# Python Quest

Python Quest is a browser-based learning adventure where the student helps PIX, a small robot, recover its systems and prepare a mission to Mars. It combines short lessons, varied activities, immediate feedback, and locally saved progress.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```powershell
cd C:\Georges\Python-Quest
npm install
npm run dev
```

The development server prints the local URL. Production assets are built with `npm run build` and can be served as a static site from the web root.

## Learning path

Python Quest now offers two connected campaigns:

1. **Le réveil de PIX** — `print()`, variables, text, and numbers.
2. **La porte des conditions** — `if`, `elif`, and `else`.
3. **La boucle temporelle** — `for`, `range()`, and `while`.
4. **L’atelier de PIX** — functions.
5. **Le cargo spatial** — lists and collections.
6. **Mission Mars** — combining the concepts in a final challenge.
7. **Mathématiques de Seconde** — seven worlds on calculations, percentages, equations, functions, geometry, statistics, and probability.

The Python campaign has 54 activities; the mathematics campaign has 65. Across 119 activities, students complete 80 coding missions (including 13 bosses), 26 questions, and 13 debugging tasks. Starter programs, examples, reference solutions, and accepted variants are exercised by the same Pyodide validation pipeline used by the app. A starter must never pass its own mission; course examples are checked against the activities in their chapter.

Bosses are open-ended synthesis challenges with unlimited attempts; drafts remain saved, and optional progressive support or a different-context practice activity is offered after repeated difficulty. Mistakes never subtract XP or block progress. Learning records and delayed review assignments are stored locally. Interro mode offers timed Python, mathematics, or mixed quizzes. The default uses larger text; reading preferences are saved locally and can be changed at any time.

Python executes locally in a Web Worker; mission code and the Pyodide runtime are not sent to an application backend. The worker can be terminated when code exceeds its time limit. This is a responsiveness measure, **not a security sandbox**: do not run untrusted code or enter secrets. Browser storage is not encrypted.

## Laboratoire de PIX

The optional **Laboratoire de PIX** pilot teaches variables and assignment before or alongside the existing Python missions. Learners begin with one guided instruction and three labelled slots, reuse the pattern with `carburant = 60`, discover line order in a two-line program, then replace a value before writing independent Python that Pyodide executes and inspects. The lab does not replace, complete, or block existing activities.

The editor reveals line reordering only after the learner has built a one-line instruction; inserting a third line is reserved for the overwrite exercise. Guided slots support drag-and-drop and keyboard selection. Lab mastery and progress are stored locally with the rest of the learner save; they do not affect XP.

See [PEDAGOGY.md](PEDAGOGY.md), [ADAPTIVE-LEARNING.md](ADAPTIVE-LEARNING.md), [LEARNING-DATA.md](LEARNING-DATA.md), and [docs/pix-lab.md](docs/pix-lab.md) for the pilot design and data boundaries.

The course catalog opens on a world overview and organizes Python and mathematics worlds into expandable sections. Its 106 atomic course sheets provide a short concept, runnable example, mini-check, common mistake, and takeaway. Examples run in a fresh Python namespace and do not alter the active mission, award XP, or count as mission attempts. Reading a sheet is tracked separately from a learner's self-reported understanding. The review dashboard combines learner-marked topics with adaptive and scheduled recommendations, explains why each topic appears, and supports practice, one-day deferral, or dismissal. Course sheets, review state, active time, drafts, and activity history are saved locally.

Code and quiz activities each have one canonical validation specification. Student stdout/stderr is captured separately; validator output is not sent to the learner terminal. The development-only Activity Inspector is available with `?qa=1`; it can exercise a starter and its reference fixture through the real worker.

Progress and code drafts are saved in browser local storage. Use the export/import buttons in the header to move a JSON progress file between browsers. Imported data is validated and unknown activity IDs are discarded. Reading preferences include Standard/Verdana fonts, three text sizes, three line-spacing and text-spacing levels, and two display densities. The non-stigmatizing “Confort de lecture” preset is optional; preferences do not influence XP, mastery, recommendations, or difficulty. Version 6 saves migrate to version 7 without losing existing progress or drafts.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite server |
| `npm run copy:pyodide` | Copy the pinned Pyodide runtime into `public/pyodide` |
| `npm run typecheck` | Type-check the project |
| `npm run lint` | Run Oxlint |
| `npm test` | Run unit, curriculum, and Pyodide tests |
| `npm run test:lab` | Run the focused PIX Lab tests |
| `npm run inventory` | Regenerate `docs/activity-inventory-after.json` |
| `npm run qa` | Compare the before/after inventory and run all automated QA tests |
| `npm run test:e2e` | Run browser tests (Playwright Chromium required) |
| `npm run test:a11y` | Run the axe-core accessibility browser test |
| `npm run build` | Type-check and create production assets |
| `npm run verify` | Run lint, type-check, inventory QA, all unit/runtime tests, and build |

Pyodide is pinned to 314.0.8. The local runtime assets are copied after dependency installation. If the package version changes, rerun `npm run copy:pyodide`.

## Technical notes

- React and TypeScript provide the interface.
- Pyodide runs in a dedicated Web Worker with a fresh Python namespace for each code or course-example run.
- `input()` reads one supplied line at a time; the input field is shown for activities that need it.
- A worker timeout resets the Python runtime so an infinite loop cannot permanently block the interface.
- `docs/activity-inventory-before.json` is the frozen pre-change baseline; `docs/activity-inventory-after.json` is regenerated by `npm run inventory`.
- See the `docs/` folder for the learning design, course map, adaptive learning rules, QA process, accessibility checks, and privacy notes.
- The production build uses the repository Pages base `/Python-Quest/`; local development remains available from the project root.
- Browser support depends on WebAssembly and Web Workers being enabled.
