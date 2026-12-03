# Learning data and the PIX Lab

Python Quest stores progress in the browser's local storage. The save is not encrypted, is not synchronized to a server, and is not sent as telemetry. Browser storage can be cleared or inspected by someone with access to the browser profile.

The save format moves from version 6 to version 7 to add the optional `labProgress` section. Version 6 and earlier supported saves retain their existing XP, completed activity IDs, drafts, course records, reading preferences, and review data during migration. Invalid or unknown lab records are normalized or discarded without rejecting valid existing progress.

## PIX Lab records

For each completed or attempted lab stage, `labProgress` stores only the information needed to resume and review learning:

- attempt count and visible active time;
- block families/code fragments used (not pointer movement);
- counts of defined conceptual error categories;
- hints used;
- success, autonomous evidence, and success timestamp;
- a short learning context identifier.

The delayed consolidation record stores its due timestamp, variant ID, attempt count, and success time. The lab does not save full autonomous source code, and reading preferences do not affect lab mastery or recommendations. No medical profile or diagnosis is created.

Use the existing export/import and clear-progress controls for the complete local save. Import normalization must preserve all recognized legacy progress while filtering malformed lab data.
