# Catalogue de conception des laboratoires visuels

**Statut :** catalogue de propositions, pas une autorisation de développement. Le Laboratoire Variables existant reste le seul laboratoire. Aucun nouveau laboratoire, composant, validateur ou format de sauvegarde n’est demandé par ce document.

## 1. Règles communes de conception

- Une idée nouvelle par étape; une seule action demandée par consigne.
- Expressions sur une ligne horizontale; instructions en lignes verticales; imbrication avec indentation visible.
- Une carte conserve la même famille sémantique, forme et couleur partout. La couleur n’est jamais l’unique repère; chaque carte a un libellé explicite et un texte alternatif.
- Les contrôles clavier sont équivalents aux manipulations pointeur. Prévoir retirer une carte, annuler, rétablir et recommencer.
- Présenter les fonctions de l’éditeur au moment où elles deviennent nécessaires, pas toutes à la première activité.
- Les résultats visuels montrent les valeurs et le flux d’exécution observés; ils ne prétendent pas reproduire la mémoire interne réelle de Python.
- Toute réussite par cartes est marquée comme guidée. Elle ne donne pas une preuve d’autonomie Python.
- Les aides diminuent progressivement sans retirer le code de l’élève et sans pénalité.
- Tester compréhension, clavier, lecteur d’écran, zoom, contraste et reflow avec des personnes concernées; une checklist automatique seule ne valide pas l’accessibilité.

## 2. Existant — Variables

| Champ de conception | État actuel |
|---|---|
| Objectif | Associer un nom à une valeur, lire et remplacer cette valeur, puis écrire une affectation Python sans cartes. |
| Situation de PIX | Mémoriser l’énergie, le carburant et le niveau. |
| Matériel | Cartes `variable`, `assignment`, `value`, puis carte `action` pour `print`; lignes de programme verticales; panneau de mémoire. |
| Assemblage | `energie = 100`; ordonner ensuite `energie = 80`, `energie = 50`, `print(energie)`. |
| Résultat visible | Nom, contenu, type, valeur précédente et sortie `50` dans l’exercice de remplacement. |
| Aides / erreurs | Placer nom à gauche et valeur à droite; feedback explicite pour ordre, remplacement et `=` / `==`; clavier, retrait et historique. |
| Transition | Remplacer les cartes par champs partiels, puis par `niveau = 3` écrit sans cartes. |
| Révision | Essai indépendant distinct `outils = 5`, dû 24 heures après le succès autonome dans le modèle actuel. |
| Source | [`docs/pix-lab.md`](../pix-lab.md), [`src/lab/variableLabExercises.ts`](../../src/lab/variableLabExercises.ts), [`src/lab/labModel.ts`](../../src/lab/labModel.ts). |

Ce pilote est optionnel et ne remplace ni ne valide une activité ordinaire. Le réviser avec un enseignant et des élèves; ne pas généraliser son moteur aux autres notions dans le cadre de cette conception.

## 3. Laboratoires futurs à étudier — pas à créer maintenant

| Priorité / famille | Objectif et situation de PIX | Cartes / structure envisagée | Résultat et erreurs à rendre visibles | Passage vers Python seul |
|---|---|---|---|---|
| P1 — Comparaisons et conditions | Décider si un sas s’ouvre selon badge et énergie. L’élève prévoit les deux issues avant l’exécution. | Cartes de valeurs, comparateurs, booléens, `if`, `else`, puis `elif`; expressions horizontales, lignes verticales indentées. Introduire `and` dans un second exercice, pas dès la première scène. | Montrer le test évalué et la branche exécutée. Erreurs : `=` au lieu de `==`, condition inversée, `else` mal associé, indentation incorrecte. Tester badge valide/invalide et seuil de part et d’autre. | Compléter un code partiel, puis écrire une décision avec deux entrées différentes sans cartes. |
| P1 — Boucles | Envoyer trois impulsions ou parcourir une liste d’étapes. | Cartes `for`, variable de tour, `in`, valeurs de `range`; lignes verticales indentées; la borne finale de `range` a un repère textuel « exclue ». Introduire `while` dans une séquence séparée avec compteur évolutif. | Tracer un tour à la fois, valeur courante et sortie cumulée. Erreurs : un tour de trop, borne mal comprise, compteur non modifié, condition d’arrêt impossible. | Écrire un `for` autonome, puis choisir entre `for` et `while` dans une situation nouvelle. |
| P1 — Fonctions | Créer un outil PIX qui reçoit des mesures et renvoie un résultat. | Cartes `def`, nom, paramètres, appel, arguments, `return`, parenthèses et ponctuation; panneau de passage « entrées → corps → valeur renvoyée ». Ne pas fusionner `print` et `return`. | Afficher les arguments reçus, la variable locale pendant l’appel et la valeur renvoyée. Erreurs : définition jamais appelée, paramètre/argument inversés, oubli de `return`, indentation. | Remplir une signature partielle, puis écrire une fonction sans cartes et la tester sur deux entrées. |
| P2 — Listes et parcours | Vérifier une réserve d’oxygène ou calculer le nombre d’éléments d’une liste. | Cartes crochets, valeurs, virgule, index, `append`, `len`, `for`; panneau de liste ordonnée et focus sur l’élément courant. Ne pas introduire dictionnaires et tuples dans la première séquence. | Montrer la liste avant/après et l’index effectivement lu. Erreurs : index à partir de 1, index hors limites, confusion entre ajout et remplacement, longueur confondue avec dernier index. | Écrire un parcours puis une recherche dans une liste différente, sans cartes. |
| P2 — Débogage raisonné | Réparer un affichage ou un calcul de PIX sans recevoir la correction. | Pas nécessairement des cartes de syntaxe : étapes « observer le message → formuler une hypothèse → modifier une chose → relancer le test ». Un seul défaut introduit à la fois. | Garder le résultat observé et le résultat attendu côte à côte. Feedback explique l’indice et la cause plausible, sans donner la solution dès le premier essai. | Lire un message réel dans un extrait textuel, corriger puis tester un cas voisin. |

Les rangs P1/P2 expriment une priorité de conception, pas une décision de développement. Le laboratoire de débogage pourrait être une interaction légère plutôt qu’un nouvel éditeur de code visuel; le médium doit être choisi après une validation d’usage.

## 4. Contenu storyboard — où un visuel apporte un gain

| Moment | Médium proposé | Priorité | Pourquoi |
|---|---|---|---|
| Transformation d’une variable après deux affectations | Animation courte ou panneau de mémoire en évolution | À étudier | Rend visible le changement temporel; une image fixe peut suffire si le contrôle est lisible. |
| Plusieurs branches possibles | Petit schéma de flux avec résultat texte | À étudier | Rend les branches et les sorties alternatives comparables. |
| Trace d’une boucle | Animation progressive d’une seule itération répétée | À étudier | La progression dans le temps est difficile à montrer dans un paragraphe seul. |
| Paramètre, argument, valeur renvoyée | Schéma entrées-sortie | À étudier | Clarifie une relation à plusieurs parties, sans montrer la mémoire interne comme littérale. |
| Énoncé, consigne, correction, aide | Texte riche, blocs courts, code lisible | — | L’élève doit relire à son rythme; l’illustration n’ajoute pas nécessairement d’information. |
| Exercices de calcul et quiz | Texte, tableau ou code | — | Éviter d’ajouter un visuel décoratif qui augmente la charge. |

**Ordre de production ultérieur :** valider le système visuel du laboratoire Variables; seulement ensuite étudier l’animation des conditions, des boucles puis le schéma de fonctions. La plupart des scènes doivent rester en texte et code.
