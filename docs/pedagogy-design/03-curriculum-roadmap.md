# Feuille de route pédagogique recommandée

**Statut :** proposition à relire et valider humainement; aucun module nouveau n’est implémenté.

## 1. Intention et choix de progression

Le parcours vise un débutant qui doit passer de la lecture d’instructions à l’écriture autonome de petits programmes. L’ordre suit les dépendances des idées et non le seul ordre des activités actuelles. Les mathématiques fournissent des contextes de transfert; ce parcours ne prétend pas constituer le programme complet de mathématiques de Seconde.

La réduction didactique s’applique à chaque courte séquence : trois idées essentielles au maximum, un exemple représentatif, une action observable. Cela ne limite pas le curriculum entier à trois notions.

Chaque micro-séquence (cible indicative : 3 à 7 minutes, à vérifier avec des élèves) suit :

1. un accroche courte qui rend le problème concret;
2. une seule idée nouvelle avec un exemple différent de l’évaluation;
3. une pratique immédiatement après cette idée;
4. un résumé de deux points et une action;
5. une reprise ultérieure, dans un autre contexte, idéalement 3 à 7 jours après.

Une notion qui nécessite plusieurs idées devient plusieurs micro-séquences minces. La durée est une hypothèse de conception, pas une mesure. Une activité de Parsons peut être l’étape guidée, mais ne tient pas lieu de programmation autonome.

## 2. Modules

| Ordre | Module proposé | Résultat visé | Notions | Réutilisation existante | Priorité |
|---:|---|---|---|---|---|
| 1 | Lire et afficher | Exécuter quelques instructions, lire l’ordre et afficher un résultat. | EX01–EX04 | `sheet-pix-print`, `sheet-pix-text-quotes`, `sheet-pix-common-errors`; `pix-hello`, `pix-print-quiz` | P0 |
| 2 | Nommer et mémoriser | Créer, lire et mettre à jour une variable; expliquer sa valeur actuelle. | V01–V05 | `sheet-pix-create-variable`, `sheet-pix-assignment`, `sheet-pix-print-variable`, `sheet-pix-assignment-display`; Laboratoire Variables; `pix-status`, `pix-predict` | P0 |
| 3 | Choisir le type | Représenter texte, nombres et états booléens; convertir lorsque nécessaire. | T01–T05 | `sheet-pix-int-float`, `sheet-pix-str-type`, `sheet-pix-booleans`, `sheet-pix-conversions`; `pix-battery` | P1 |
| 4 | Calculer | Construire des expressions et contrôler opérateurs, quotient, reste et priorités. | CALC01–CALC04 | `sheet-pix-basic-operators`; chapitre math `Nombres et calculs`; `math-numbers-order`, `math-numbers-division` | P1 |
| 5 | Comparer | Produire et combiner des résultats vrai/faux. | LOG01–LOG04 | `sheet-gate-equals`, `sheet-gate-comparisons`, `sheet-gate-true-false`, `sheet-gate-and/or/not`; `gate-multi` | P1 |
| 6 | Choisir une action | Écrire des branches complètes, ordonnées et indentées. | IF01–IF04 | `sheet-gate-if`, `sheet-gate-if-else`, `sheet-gate-elif`, `sheet-gate-indentation`; `gate-if`, `gate-elif`, `gate-boss` | P1 |
| 7 | Répéter avec contrôle | Utiliser `for`/`range`, compter, accumuler puis choisir `while` avec un arrêt vérifiable. | LOOP01–LOOP06 | `sheet-loop-*`; `loop-for`, `loop-counter`, `loop-total`, `loop-while` | P1 |
| 8 | Réutiliser avec une fonction | Définir, appeler et tester une fonction à paramètres; distinguer `return` de `print`. | FUNC01–FUNC07 | `sheet-functions-*`; monde Atelier; exercices fonctionnels de Mission Mars | P1 |
| 9 | Traiter une collection | Créer et parcourir une liste, lire/modifier un élément, rechercher une valeur. | COLL01–COLL06 | `sheet-collections-*`; `cargo-list`, `cargo-append`, `cargo-count`, `cargo-manifest` | P1 |
| 10 | Déboguer et vérifier | Lire les erreurs, formuler une hypothèse et tester une correction sur plusieurs cas. | DBG01–DBG04 | `sheet-pix-common-errors`, `sheet-mars-read-errors`, `sheet-mars-test-stepwise`, `sheet-mars-debugging`; activités `*-debug-*` | P0 |
| 11 | Construire un programme | Décomposer, choisir les outils nécessaires, écrire sans cartes et justifier des tests. | INT01–INT04 | `sheet-mars-decompose`, `sheet-mars-test-stepwise`, monde Mission Mars et boss de fonction | P0 |

`sheet-gate-input-result`, les chapitres mathématiques, les fiches `tuple`/dictionnaire et les contenus `None`, f-string et `lambda` restent des extensions ou contextes de transfert. Ils ne deviennent pas des prérequis du parcours noyau par défaut.

## 3. Progression de maîtrise proportionnée

Toutes les notions n’ont pas besoin de sept exercices distincts. Utiliser les étapes seulement quand elles apportent une preuve utile :

| Preuve | Format typique | À ne pas conclure |
|---|---|---|
| Reconnaître | Repérer nom, valeur, bloc ou sortie dans un court extrait. | La reconnaissance ne prouve pas l’écriture. |
| Manipuler | Ordonner ou assembler des éléments dans un contexte guidé. | Des cartes bien placées ne prouvent pas la maîtrise du Python écrit. |
| Comprendre | Prédire une valeur ou expliquer une branche avant exécution. | Une réponse correcte à un seul exemple ne prouve pas le transfert. |
| Transférer | Réutiliser l’idée avec un nouveau nom, une autre entrée ou une autre histoire. | Changer seulement l’étiquette tout en gardant la réponse visible n’est pas un vrai transfert. |
| Réduire l’aide | Compléter un code partiel avec moins d’indices. | Moins d’indices n’est pas automatiquement une évaluation indépendante. |
| Programmer seul | Écrire et exécuter sans cartes ni solution, avec les prérequis annoncés. | Un seul passage réussi ne signifie pas maîtrise durable. |
| Consolider | Résoudre après un délai un problème différent, sans rappeler la solution. | Une activité due ou ouverte ne vaut pas réussite. |

Variables, affichage et opérations simples peuvent utiliser une courte reconnaissance puis une production indépendante. `while`, fonctions composées, accumulation et débogage demandent plusieurs exemples et plusieurs cas de test. L’aide s’estompe sans retirer le code de l’élève ni punir les erreurs.

## 4. Alignement officiel : limite de l’affirmation

Le programme français de Seconde cité dans l’audit demande notamment de choisir des types entiers, booléens, flottants et chaînes, d’écrire affectations, séquences, conditions, formules et boucles simples, et de lire/comprendre/modifier des programmes plus complexes. Les ressources Éduscol précisent que la compréhension prime sur la technicité syntaxique et décrivent le passage possible de blocs à Python textuel.

Cette feuille de route couvre des recoupements pertinents, pas la totalité du programme officiel, des mathématiques de Seconde ni toutes les compétences d’algorithmique attendues à l’école. La profondeur de chaque recoupement doit être vérifiée par un enseignant avant toute mention de conformité.

## 5. Conflits entre méthodes et arbitrages

| Tension | Arbitrage proposé |
|---|---|
| La réduction didactique demande au plus trois essentiels; la carte comporte 53 objectifs. | Le plafond de trois s’applique à chaque courte séquence, pas à tout le curriculum. |
| Une fiche de référence peut rassembler plusieurs éléments; le microlearning exige une idée et une pratique immédiate. | Garder les fiches complètes comme référence, puis découper leur apprentissage en scènes distinctes, chacune suivie de sa pratique. |
| Un exercice visuel peut être motivant et faciliter l’entrée; l’objectif final est le code autonome. | Utiliser le visuel seulement comme échafaudage optionnel, retirer progressivement l’aide et évaluer séparément l’écriture de Python. |
| Une représentation mémoire par « boîte » est intuitive, mais peut laisser croire qu’une variable est une boîte réelle. | La présenter comme modèle simplifié, montrer le nom/la valeur et revenir aux affectations; éviter toute affirmation sur l’implémentation interne de Python. |
| La storyboard peut encourager à illustrer chaque scène; la plupart des exercices sont mieux servis par du texte et du code. | Réserver les visuels aux relations, transformations d’état et séquences difficiles à suivre. L’accessibilité et le gain doivent être testés. |

## 6. Ordre de conception avant tout développement

1. Faire relire les 53 objectifs et le graphe; lever les dépendances contestées.
2. Choisir les fiches existantes à réutiliser et distinguer cours, pratique guidée, transfert et autonomie.
3. Faire valider les objectifs et les critères de réussite par un enseignant et des élèves représentatifs.
4. Finaliser les exercices écrits et leurs solutions; examiner objectifs et validation côte à côte.
5. Valider les séquences visuelles et textes en test de compréhension.
6. Décider ensuite seulement si une modification applicative est utile. Ce document n’autorise pas cette modification.
