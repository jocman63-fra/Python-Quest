# Décisions pédagogiques à valider

**À lire en premier.** Ce document résume la proposition et sollicite une revue du propriétaire du projet et d’un enseignant avant toute spécification technique.

## Proposition en une page

Construire le parcours autour de **53 objectifs Python observables**, regroupés en **11 modules** :

1. Lire et afficher
2. Nommer et mémoriser
3. Choisir le type
4. Calculer
5. Comparer
6. Choisir une action
7. Répéter avec contrôle
8. Réutiliser avec une fonction
9. Traiter une collection
10. Déboguer et vérifier
11. Construire un programme

Conserver les **65 fiches Python** existantes et les réutiliser après vérification. Les **41 fiches mathématiques** sont des contextes d’application, pas 41 notions Python de plus. Le **Laboratoire Variables** reste le seul laboratoire existant; les autres familles sont un catalogue d’idées, pas des laboratoires à créer maintenant.

Chaque micro-séquence vise une seule action, montre un exemple représentatif, propose une pratique juste après et fait réapparaître la notion ailleurs. Une progression avec cartes, si utile, mène à une tâche Python sans cartes. Une réussite différée sur un nouvel exemple est une preuve distincte. La durée indicative de 3 à 7 minutes est à tester; ce n’est pas une garantie.

## Choix pédagogiques importants

- L’ordre suit un graphe sans cycle; les prérequis ne sont pas des verrouillages automatiques.
- La correction d’erreurs se pratique tout au long du parcours; le module de débogage approfondit cette pratique sans bloquer la progression.
- Les tuples, dictionnaires approfondis, `None`, `input()`, f-strings, `lambda` et boucles imbriquées sont des extensions ou des contextes de transfert, pas des prérequis du noyau.
- L’alignement avec le programme de Seconde est partiel; aucune conformité complète n’est revendiquée.
- Les validations existantes ne prouvent pas toujours que la structure de programmation annoncée a été utilisée.
- L’adaptation reste explicable, optionnelle et sans pénalité; les preuves de cartes, d’autonomie et de consolidation restent séparées.

## Lacunes relevées

1. Les activités n’ont pas de champ de prérequis structuré.
2. Les fiches ont un seul contrôle de compréhension et les temps affichés proviennent d’une valeur par défaut d’une minute.
3. `gate-if`, `gate-combined`, `loop-counter`, `mars-checklist` et `cargo-count` vérifient un résultat qui ne garantit pas toujours la méthode annoncée.
4. `gate-single` et `gate-else` se recouvrent; `loop-for` accepte une sortie contenant le motif sans exiger seulement trois lignes.
5. Les documents actuels du Laboratoire Variables ne décrivent pas tous le même nombre d’étapes.
6. Aucun essai avec élèves ou enseignant n’a été réalisé dans cette mission; accessibilité, temps, distracteurs et compréhension restent à valider.

## Priorités recommandées

| Priorité | Décision ou travail |
|---|---|
| P0 — avant approbation des exercices | Relire le graphe de compétences et les prérequis; décider quels objectifs constituent le noyau de programmation autonome. |
| P0 — avant réutilisation comme preuve | Marquer pour chaque activité si le contrat vérifie le résultat, la structure utilisée, ou les deux; vérifier les cas alternatifs/bornes. |
| P1 — avant script de cours | Choisir les fiches à garder comme référence et découper les pages denses en séquences d’une idée et d’une pratique. |
| P1 — avant tout nouveau laboratoire | Tester le laboratoire Variables existant et décider si les conditions ou les boucles méritent un prototype séparé; aucune décision de code ici. |
| P1 — avant annonce publique | Faire relire l’alignement avec le programme officiel par un enseignant et confirmer la version du texte réglementaire. |
| P2 — avant adaptation avancée | Choisir si la révision cible 3–7 jours, le calendrier actuel, ou une reprise manuelle; vérifier la perception des suggestions par les élèves. |

## Questions à trancher par l’équipe

1. Le résultat final prioritaire est-il l’écriture autonome de programmes généraux, ou la capacité à utiliser Python pour résoudre des problèmes mathématiques de Seconde ? Le dossier propose le premier comme noyau et le second comme transfert.
2. `input()` doit-il faire partie du noyau, ou rester une extension après les types et conversions ?
3. Les tuples, dictionnaires, `None`, f-strings et `lambda` sont-ils des objectifs autonomes de l’application ou seulement des notions de transfert mathématique ?
4. Quelles activités actuelles peuvent être réutilisées telles quelles après examen humain, et lesquelles doivent être respecifiées avant une prochaine phase de développement ?
5. Quel délai de révision est réaliste dans le produit et dans le cadre d’usage réel ? Le code actuel a un échéancier en nombre d’activités pour certaines révisions et 24 h pour le laboratoire Variables.
6. Quels enseignants, élèves et besoins de lecture doivent participer aux tests; comment leurs observations seront-elles consignées sans les confondre avec les données adaptatives ?
7. La convention de durée d’une micro-séquence (3–7 minutes) convient-elle au contexte d’utilisation, ou faut-il la mesurer avant de l’adopter ?

## Prêt à relire / pas encore prêt

| État | Éléments |
|---|---|
| **Conçu** | 53 objectifs, 11 modules, graphe de prérequis, inventaires existants, 11 spécifications complètes, catalogue de labs futurs, plan adaptatif. |
| **Relu pédagogiquement par IA** | Cohérence interne, surcharge, évaluation, transfert, autonomie, accessibilité et alignement déclaratif examinés; écarts documentés dans la revue critique. |
| **À valider humainement** | Progression, niveau de langage, exercices et solutions, objectifs officiels, durée, aide, accessibilité et décisions de périmètre. |
| **Approuvé** | Aucun élément. |
| **Développé** | Aucun changement de fonctionnalité n’a été effectué. |
| **Testé techniquement** | Les spécifications et documents n’ont pas été implémentés; aucun test applicatif n’a été lancé. |
| **Testé avec un utilisateur** | Aucun test utilisateur n’a été réalisé. |

## Sources de référence

- Programme de mathématiques de Seconde : [Ministère de l’Éducation nationale](https://www.education.gouv.fr/sites/default/files/document/Programme%20de%20math%C3%A9matiques%20de%20seconde%20g%C3%A9n%C3%A9rale%20et%20technologique-248118.pdf).
- Ressources de programmation : [Éduscol — préambule Algorithmique et programmation](https://eduscol.education.gouv.fr/sites/default/files/document/ra19lyceegt2-1mathpreambule-algorithmique-programmation1172340pdf-84183.pdf) et [Édubase — 5 TP pour apprendre Python en 2nde](https://edubase.eduscol.education.fr/fiche/17486).
- Accessibilité cognitive : [W3C WAI — contenu clair et compréhensible](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/).
- Parsons et accessibilité : [Haynes-Magyar, ACM SIGCSE 2024](https://par.nsf.gov/biblio/10518160-neurodiverse-programmers-accessibility-parsons-problems-exploratory-multiple-case-study).
- Objectifs : [Bloom, University of Waterloo](https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/blooms-taxonomy); [ABCD, University of Connecticut](https://cetl.uconn.edu/resources/design-your-course/developing-learning-objectives/).
- Sémantique du langage : [Python Tutorial](https://docs.python.org/3/tutorial/), utilisé comme référence technique et non comme cours débutant.

## Fichiers de conception créés

- [`01-current-state-audit.md`](./01-current-state-audit.md)
- [`02-competency-map.md`](./02-competency-map.md)
- [`03-curriculum-roadmap.md`](./03-curriculum-roadmap.md)
- [`04-lessons-alignment.md`](./04-lessons-alignment.md)
- [`05-visual-labs-catalog.md`](./05-visual-labs-catalog.md)
- [`06-exercise-specifications.md`](./06-exercise-specifications.md)
- [`07-adaptive-learning-plan.md`](./07-adaptive-learning-plan.md)
- [`08-pedagogical-quality-review.md`](./08-pedagogical-quality-review.md)
- [`09-decisions-for-validation.md`](./09-decisions-for-validation.md)
