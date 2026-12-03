# Comparaison avant / après

Toutes les formulations « après » sont des propositions IA, non appliquées et
à valider humainement. La page QA charge le contenu « avant » directement depuis
les catalogues de production; ce document conserve les cas à arbitrer et leurs
propositions pour faciliter la revue.

## Activités de production

| ID | Avant : constat vérifiable | Après : proposition de clarification | Statut |
|---|---|---|---|
| `math-numbers-boss` | L’objectif actuel demande `partager(n, capacite)` et le retour `(nombre_de_boites, reste)`, avec capacité positive, mais le test utilisateur signale que le rôle des paramètres, le sens et l’ordre du résultat ne sont pas compris sans ambiguïté. | PIX range des objets dans des boîtes de même capacité. Écris `partager` avec `n`, le nombre d’objets, et `capacite`, le nombre maximal par boîte. Renvoie dans cet ordre le nombre de boîtes complètes et le nombre d’objets restants. Exemple : 17 objets et une capacité de 5 donnent `(3, 2)`. `capacite` est un entier strictement positif. | Rouge · P0 · décision humaine requise |
| `math-geometry-debug-alignment` | Le starter emploie `lignes`, alors que validation et référence attendent `alignes`; la référence est elle-même incohérente. | Les trois balises sont A(0, 0), B(2, 2) et C(4, 4). Corrige le programme pour qu’il indique dans `alignes` si les trois points sont sur une même droite. Teste le résultat. | Rouge · P0 · aligner aussi les artefacts de validation avant toute intégration |
| `cargo-boss` | Le contexte promet de compter les unités et de signaler les réserves faibles; l’objectif et les tests vérifient seulement la somme. | Si la somme est le contrat voulu : « Écris `bilan(stock)`, qui reçoit une liste de quantités et renvoie leur somme. Pour une liste vide, renvoie `0`. » Si l’alerte faible fait partie de l’objectif, définir son seuil, son résultat et ses tests avant de reformuler. | Orange · P1 · arbitrage de périmètre |
| `math-numbers-square-root` | Le but demande d’utiliser `math.sqrt()` et d’affecter `12` à `racine`; la relation entre le carré, la longueur positive et l’unité mérite d’être explicitée. | Le carré de la distance vaut 144 unités². Calcule sa longueur positive en unités avec `math.sqrt()`. | Orange · P2 |
| `math-equations-short` | L’introduction donne `2(x + 3)` pour `x = 4`, mais le but ne nomme que `expression`; le starter montre l’expression à calculer. | Calcule `2 * (x + 3)` pour `x = 4`, puis affecte le résultat à `expression`. | Orange · P2 |
| `math-geometry-midpoint` | Le but nomme `milieu(A, B)` et demande un tuple; l’exemple doit mieux aligner moyennes de coordonnées et ordre du résultat. | Pour deux points A et B, calcule séparément la moyenne de leurs abscisses et celle de leurs ordonnées; renvoie le tuple du milieu dans cet ordre. | Orange · P2 |
| `math-geometry-translation` | Le but demande l’image du point après translation; l’exemple disponible illustre une transformation différente. | Ajoute les composantes correspondantes du vecteur `(3, 4)` au point `(2, -1)` et stocke le point image dans `image`. | Orange · P2 |
| `math-statistics-frequency` | L’introduction fournit 12 observations sur 40 essais; l’exemple est moins direct que ces deux données. | Un événement a été observé 12 fois sur 40 essais. Calcule sa fréquence observée sous forme décimale : succès divisés par essais. | Orange · P2 |

## Laboratoire Variables — six exercices locaux

Ces exercices sont présentés séparément des 119 activités de production. Les
propositions portent sur le dosage des aides, pas sur les validations
structurelles qui passent.

| Étape | Avant : vigilance | Après : proposition à valider |
|---|---|---|
| 1 | L’aide indique exactement la position des trois cartes; rappel et réponse se confondent. | PIX doit garder 100 unités d’énergie. Assemble une instruction avec le nom `energie` et la valeur 100, puis teste-la. Rappel : le nom est à gauche de `=`. |
| 2 | Le rappel répète le patron entier de l’affectation alors que le transfert porte sur un nouveau nom. | Le réservoir a besoin de 60 unités. Crée la variable `carburant`, puis vérifie la valeur mémorisée. Rappel : une affectation associe un nom à une valeur. |
| 3 | L’aide donne l’ordre correct des deux instructions. | PIX doit mémoriser 80 unités avant de les afficher. Ordonne les deux instructions, puis teste-les. Rappel : Python lit de haut en bas. |
| 4 | L’aide nomme la ligne à placer juste avant l’affichage et réduit la prédiction à une vérification. | La réserve passe de 80 à 50 avant l’affichage. Place les trois instructions et prédis la valeur affichée. Rappel : une nouvelle affectation remplace la valeur courante. |
| 5 | L’aide répète la valeur et le nom exacts à entrer dans les champs. | Complète les deux affectations pour mémoriser le carburant et les batteries. Rappel : le nom est avant `=`, la valeur après. |
| 6 | L’aide de syntaxe est directe pour une étape intitulée autonomie. | Crée `niveau` avec la valeur 3, puis exécute ton instruction. Garder l’aide de syntaxe accessible sur demande si l’autonomie est l’objectif. |

## Références de détail

- [Activités rouges](./03-red-activities.md) : preuve et décisions pour les deux cas P0.
- [Activités orange](./04-orange-activities.md) : contexte des six activités orange et du laboratoire.
- [Audit complet](./02-complete-activity-audit.md) : couverture des 119 activités et des six exercices locaux.

**Important :** aucune proposition de ce document ne doit être intégrée au jeu
avant validation humaine explicite.
