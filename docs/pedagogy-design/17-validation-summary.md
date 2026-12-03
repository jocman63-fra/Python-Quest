# Synthèse de validation et décisions à prendre

**Statut :** proposition documentaire terminée, à valider humainement. La phase 2 conserve les 53 objectifs et les 11 modules de la phase 1; elle n’a pas refait l’inventaire et n’a modifié aucune partie de l’application.

## Livrables de la phase 2

| Document | Contenu |
|---|---|
| [10 — Séquences détaillées](./10-detailed-learning-sequences.md) | 40 micro-séquences réparties dans les 11 modules, progression vers le code autonome et remédiations. |
| [11 — Catalogue complet d’exercices](./11-complete-exercise-catalog.md) | 21 fiches au total : les 11 spécifications déjà présentes dans 06, plus 10 nouvelles fiches complètes E12–E21. |
| [12 — Storyboards visuels](./12-visual-exercise-storyboards.md) | 1 référence au Laboratoire Variables existant et 5 propositions de jeux visuels/cartes : calculs, conditions, boucles, fonctions et listes. Le débogage reste textuel. |
| [13 — Évaluations scolaires](./13-school-assessments.md) | 11 mini-évaluations de 5–10 minutes; 7 contrôles de chapitre avec versions A/B (14 sujets de 15–25 minutes); 3 contrôles blancs de 30–45 minutes notés /20. |
| [14 — Corrigés et barèmes](./14-assessment-answer-keys.md) | Réponses, codes de référence, points, crédit partiel et critères d’évaluation par compétence. |
| [15 — Matrice de couverture](./15-competency-coverage-matrix.md) | Une ligne par objectif : reconnaissance, manipulation pertinente, compréhension, transfert, code autonome et révision différée. |
| [16 — Contrôle qualité](./16-pedagogical-quality-gate.md) | Portes avant approbation, essais humains, accessibilité et toute implémentation ultérieure. |
| [17 — Cette synthèse](./17-validation-summary.md) | Comptes, limites, décisions et responsables à confirmer. |

### Chiffres contrôlés

- **53/53 objectifs** sont conservés; les identifiants de la carte précédente et ceux de la matrice correspondent exactement.
- **11/11 modules** restent dans l’ordre conçu. Les compétences Python restent distinctes des apprentissages mathématiques et des deux campagnes existantes.
- **21 spécifications d’exercices** au total; ce nombre résulte de la couverture, pas d’un quota par objectif.
- **6 briefs visuels au total** : le Laboratoire Variables existant et cinq idées futures. Seul le laboratoire Variables existe aujourd’hui; les autres ne sont pas implémentés.
- **28 évaluations** sont proposées : 11 mini-évaluations, 14 sujets de chapitre (7 paires A/B) et 3 contrôles blancs.

## Contrôle des solutions Python

Vérification locale avec **Python 3.12.10** :

- Les **51 exemples de solution exécutables** ont été lancés : 10 blocs de solution des exercices de phase 1, 10 solutions des nouvelles fiches E12–E21, 30 blocs de corrigés et l’exemple inline E01.
- Les sorties annoncées et des cas de frontière, présence/absence, liste vide et branches alternatives ont été comparés.
- Le code de départ volontairement mal indenté de E21 a déclenché l’`IndentationError` attendu; il ne s’agit pas d’une solution.
- Le contrôle automatisé a réussi **59 vérifications** combinant inventaires, couverture, solutions, sorties et scénarios. Aucun résultat n’a été extrapolé aux élèves.

**Limite :** cette exécution contrôle les extraits documentés et les cas associés; elle ne teste pas le logiciel Python Quest, les activités existantes, l’éditeur de production ou le comportement d’élèves. Aucun essai avec un enseignant ou des élèves n’a été réalisé. Les validations manuelles proposées dans les dossiers restent nécessaires.

## Revue critique intégrée

- **Objectifs et progression :** formulations observables, séparation entre compréhension et autonomie, reprises différées distinctes. Les nouveaux exercices et évaluations renvoient à chaque objectif; aucun identifiant n’est ajouté ou supprimé.
- **Réduction didactique :** les séquences détaillées isolent une action nouvelle et la font pratiquer immédiatement. Les regroupements d’objectifs dans un même exercice intégré ne remplacent pas leur apprentissage séquencé.
- **Microlearning :** les durées sont des cibles, non des mesures; chaque notion doit réapparaître plus tard dans un contexte différent.
- **Storyboard :** les visuels sont réservés aux transformations et relations difficiles à suivre. Les cartes restent un soutien facultatif et la voie textuelle reste complète.
- **Évaluation :** les sujets sont originaux, comportent des cas de frontière et distinguent logique, syntaxe, sortie et autonomie. Le crédit partiel évite les doubles pénalités.
- **Risque d’équivalence :** les formes A/B sont parallèles par intention et par objectifs, mais leur équivalence de difficulté et de durée n’a pas été démontrée. Elles ne doivent pas être présentées comme validées ou interchangeables sans revue et essai.
- **Risque d’usage scolaire :** un environnement Python local exécutable est supposé. Si la classe utilise des contrôles papier, des ressources différentes ou des chapitres différents, sujets et regroupements devront être adaptés.
- **Alignement :** la conception reste un recoupement partiel avec le programme de Seconde; elle ne revendique ni couverture complète ni conformité institutionnelle.

## Décisions à prendre et responsables

| Décision | Proposition actuelle | Responsable | Pourquoi / conséquence |
|---|---|---|---|
| Regroupement des contrôles de chapitre | Sept domaines alignés aux modules : M1–3, M4, M5–6, M7, M8, M9, M10–11; deux sujets par domaine. | Enseignant + propriétaire du projet | Le brief ne précise pas les chapitres scolaires. Si les découpages locaux diffèrent, réorganiser les sujets sans changer les 53 objectifs. |
| Conditions des contrôles | Éditeur Python local standard, sans Internet; exécution permise. Les contrôles blancs sont sans cartes, aides ni indices. | Enseignant | Confirmer les équipements, règles, aménagements et modalités de surveillance réels avant passation. |
| Durée et versions A/B | 5–10, 15–25 et 30–45 minutes comme cibles; A/B conçues parallèles, pas équivalentes validées. | Enseignant / évaluateur | Chronométrer et comparer les formes; adapter la longueur ou les barèmes si les élèves n’ont pas le temps prévu. |
| Révisions espacées | Cible de 3–7 jours sur de nouveaux exemples. | Enseignant + propriétaire produit | Vérifier si le calendrier d’usage le permet; planifier manuellement si le produit ne sait pas programmer cette reprise. |
| Futurs jeux visuels | Tester d’abord conditions et boucles; calcul, fonctions et listes restent des options à justifier par le gain observé. | Propriétaire produit + accessibilité | Aucun laboratoire futur ne doit être développé sans décision et essai séparés; valider une alternative sans couleur et sans cartes. |
| Validité scolaire | Revue humaine du vocabulaire, du niveau, des attentes de classe et des aménagements. | Enseignant | Les ressources de référence et ce dossier ne suffisent pas à déclarer une conformité officielle. |
| Autorisation de développement | Ne pas implémenter par défaut; demander une approbation distincte après les portes qualité. | Propriétaire du projet | Cette phase livre des documents et n’autorise pas une modification applicative. |

## État final et limites

| Domaine | État |
|---|---|
| Objectifs/modules et matrice | Couverture documentaire complète : 53 objectifs, 11 modules. |
| Exercices et corrigés | Références proposées; code de solution exécuté comme indiqué ci-dessus. |
| Évaluations scolaires | 11 mini, 14 formes de chapitre et 3 contrôles blancs documentés; durées et A/B non validées avec des élèves. |
| Laboratoires visuels | Un laboratoire existant référencé; cinq jeux de cartes futurs présentés comme propositions uniquement. |
| Cours, activités, progression et application | Non modifiés; les campagnes Python et mathématiques restent séparées. |
| Revue humaine / pilote / accessibilité | Non réalisés; requis avant approbation pédagogique ou développement. |
| Dépendances / publication / commits | Aucune dépendance installée, publication, commit ou push effectué dans cette phase. |

## Documents de référence de la phase 1

- [01 — Audit de l’existant](./01-current-state-audit.md)
- [02 — Carte des compétences](./02-competency-map.md)
- [03 — Feuille de route](./03-curriculum-roadmap.md)
- [04 — Alignement des cours](./04-lessons-alignment.md)
- [05 — Catalogue des laboratoires visuels](./05-visual-labs-catalog.md)
- [06 — Spécifications d’exercices](./06-exercise-specifications.md)
- [07 — Plan d’apprentissage adaptatif](./07-adaptive-learning-plan.md)
- [08 — Revue de qualité pédagogique](./08-pedagogical-quality-review.md)
- [09 — Décisions à valider](./09-decisions-for-validation.md)
