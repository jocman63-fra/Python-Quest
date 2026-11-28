# Known limitations

- Mission validators and reference fixtures are shipped with the client-side app. They are separated from learner output and ordinary lesson content, but they are **not secret** and must not be treated as secure server-side grading.
- A Web Worker timeout protects interface responsiveness; it is not a security sandbox. Run only code the learner intends to execute.
- Progress is local to the current browser profile unless exported and imported manually. Local storage is not encrypted.
- Active-time tracking is an approximation based on visibility, focus, and recent interaction.
- Automated axe-core and Playwright coverage does not replace manual assistive-technology testing.
- The QA Inspector and reference-solution view are available only in the Vite development server with `?qa=1`; they are not student features.
