# Privacy and local data

- Python code executes in the browser in a Web Worker. It is not sent to an application backend.
- Progress, drafts, course examples, review markers, and learning signals are stored in browser `localStorage`.
- Nothing in this feature sends progress to analytics or a remote service.
- Exported progress is JSON; imported data is validated and unknown activity/course IDs are discarded.
- The save migration advances the record to version 7, preserves recognized activities and drafts, and drops obsolete `bossLives` data.
- Browser storage is not encrypted. Do not put secrets or personal data in mission code or progress exports.

Users can clear browser storage or export a progress file. Clearing storage removes local progress; exports should be handled like any other personal file.
