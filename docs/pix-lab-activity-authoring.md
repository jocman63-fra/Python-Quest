# PIX Lab activity authoring

The lab is intentionally a single Variables pilot, not a generic visual-programming platform. Do not add conditions, loops, functions, lists, or a block marketplace as part of this pilot.

## Existing block families

Each block has a stable local ID, family, accessible label, and Python code:

- `variable`: a simple identifier such as `energie`;
- `assignment`: `=`, described as giving a value;
- `value`: a number or quoted string such as `100` or `"PIX"`;
- `action`: an optional action such as `print(energie)`.

Labels must remain explicit; color and shape are supplementary. New examples must use distinct contexts and should not reveal an autonomous answer in a starter or hint.

## Editorial review

- Keep each mission heading at 25 words or fewer and express one central learning goal.
- Explain new terms in the interface before relying on them in a task.
- Provide specific success and error feedback; avoid showing the answer to an autonomous challenge.
- Include a worked example, a transfer task with a new name/context, and a distinct block-free autonomous task.
- Never use color as the only way to distinguish a block family; preserve an equivalent keyboard action for every pointer action.
- Treat automated checks as structural evidence only. They cannot establish that a child understood or can explain the concept; include observation and discussion in human review.

## Adding a future lab activity

1. Define the learning goal and the evidence required before adding UI.
2. Keep the visual model in the lab and avoid editing existing activity validators.
3. Use a new context to check transfer rather than repeating the same name/value pair.
4. Add unit coverage for incomplete and incorrect assembly, generated Python, feedback, mastery gates, and saved-data normalization.
5. For autonomous work, execute with the shared worker and inspect the resulting Python state; do not substitute a regex-only success check.
6. Add keyboard and Playwright coverage, including 320 px and 200% zoom, before exposing a new entry point.
7. Update `PEDAGOGY.md`, `ADAPTIVE-LEARNING.md`, `LEARNING-DATA.md`, `ACCESSIBILITY.md`, and `TESTING.md` when the learning or data contract changes.

Do not generalize the pilot into a cross-concept engine until a later, separately scoped design has demonstrated a need.
