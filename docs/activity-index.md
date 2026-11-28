# Activity index

The curriculum baseline contains **119 activities**. The baseline file records their stable IDs and order; the generated after-file also records the canonical validation, starters, examples, accepted variants, and test-only reference solutions.

| Campaign / chapter | Activities |
| --- | ---: |
| Python — Le réveil de PIX | 9 |
| Python — La porte des conditions | 9 |
| Python — La boucle temporelle | 9 |
| Python — L’atelier de PIX | 9 |
| Python — Le cargo spatial | 9 |
| Python — Mission Mars | 9 |
| Mathématiques — Nombres et calculs | 10 |
| Mathématiques — Pourcentages et grandeurs | 9 |
| Mathématiques — Équations | 10 |
| Mathématiques — Fonctions | 10 |
| Mathématiques — Géométrie | 8 |
| Mathématiques — Statistiques | 10 |
| Mathématiques — Probabilités | 8 |

| Type | Count |
| --- | ---: |
| Code missions | 80 |
| Questions | 26 |
| Debugging | 13 |
| Bosses (included in code missions) | 13 |

| Canonical validation mode | Count |
| --- | ---: |
| stdout | 3 |
| variable | 46 |
| function | 42 |
| behavior | 2 |
| quiz | 26 |

All 13 bosses list supporting secondary skills. Other activities retain an empty secondary-skill list where the task focuses on one primary skill.

The QA gate compares IDs in order, not just totals. Existing activity IDs are kept stable so local drafts, completions, and learning records continue to resolve.

- Frozen baseline: [activity-inventory-before.json](./activity-inventory-before.json)
- Generated inventory: [activity-inventory-after.json](./activity-inventory-after.json)
- Regenerate and validate: `npm run qa`
