# Activités orange

Une activité orange reste compréhensible ou exécutable, mais bénéficie d’une
amélioration. Les propositions ne sont pas intégrées dans le jeu.

## Activités de production

| ID / priorité | Problème observé (résumé, non citation littérale) | Proposition de consigne | Impact |
|---|---|---|---|
| `cargo-boss` · P1 | Le contexte promet aussi de signaler les réserves faibles; le but détaillé, la référence et les tests ne vérifient que la somme des quantités. | **Si le contrat actuel est intentionnel :** « Écris `bilan(stock)`, qui reçoit une liste de quantités et renvoie leur somme. Pour une liste vide, renvoie `0`. » Si l’alerte de réserve faible est bien l’objectif, définir son seuil, son résultat et ses cas de test lors d’une validation ultérieure. | Éviter qu’un boss récompense une solution qui ne répond qu’à une partie de la mission annoncée. |
| `math-numbers-square-root` · P2 | Exemple disponible peu relié à la longueur recherchée. | « Le carré de la distance vaut 144 unités². Calcule sa longueur positive en unités avec `math.sqrt()`. » | Séparer la relation mathématique, la grandeur et l’unité. |
| `math-equations-short` · P2 | L’exemple ne montre pas directement le calcul demandé. | « Calcule `2 * (x + 3)` pour `x = 4`, puis affecte le résultat à `expression`. » | Clarifier l’évaluation de l’expression sans confondre priorité et contexte. |
| `math-geometry-midpoint` · P2 | L’exemple est peu aligné sur le calcul du milieu; l’ordre du tuple doit rester explicite. | « Pour deux points A et B, calcule séparément la moyenne de leurs abscisses et celle de leurs ordonnées; renvoie le tuple du milieu dans cet ordre. » | Renforcer le lien entre coordonnées, calcul et ordre du résultat. |
| `math-geometry-translation` · P2 | L’exemple illustre une transformation différente de la translation demandée. | « Ajoute les composantes correspondantes du vecteur `(3, 4)` au point `(2, -1)` et stocke le point image dans `image`. » | Éviter une comparaison qui enseigne une autre opération. |
| `math-statistics-frequency` · P2 | L’exemple est moins direct que les données de succès et d’essais de l’activité. | « Un événement a été observé 12 fois sur 40 essais. Calcule sa fréquence observée sous forme décimale : succès divisés par essais. » | Rendre le numérateur et le dénominateur immédiatement reconnaissables. |

La page QA présente l’énoncé réellement affiché depuis le code à côté de la
proposition. Les descriptions de cette table sont des résumés d’audit, pas des
citations exactes.

## Laboratoire Variables — six exercices locaux

Ces exercices sont inclus séparément des 119 activités de production. Les
validations structurelles des six solutions passent; les améliorations
ci-dessous portent surtout sur des aides qui révèlent parfois l’action à
effectuer. Elles ne constituent pas une demande de modifier le laboratoire.

| Étape / priorité | Point de vigilance | Proposition à relire |
|---|---|---|
| 1 · P1 | L’aide décrit exactement la position des trois cartes; le rappel et la réponse sont confondus. | « PIX doit garder 100 unités d’énergie. Assemble une instruction avec le nom `energie` et la valeur 100, puis teste-la. Rappel : le nom est à gauche de `=`. » |
| 2 · P2 | Le rappel répète le patron entier de l’affectation alors que le transfert porte sur un nouveau nom. | « Le réservoir a besoin de 60 unités. Crée la variable `carburant`, puis vérifie la valeur mémorisée. Rappel : une affectation associe un nom à une valeur. » |
| 3 · P1 | L’aide donne l’ordre correct des deux instructions. | « PIX doit mémoriser 80 unités avant de les afficher. Ordonne les deux instructions, puis teste-les. Rappel : Python lit de haut en bas. » |
| 4 · P1 | L’aide nomme la ligne à placer juste avant l’affichage et réduit la prédiction à une vérification. | « La réserve passe de 80 à 50 avant l’affichage. Place les trois instructions et prédis la valeur affichée. Rappel : une nouvelle affectation remplace la valeur courante. » |
| 5 · P2 | L’aide répète la valeur et le nom exacts à entrer dans les champs. | « Complète les deux affectations pour mémoriser le carburant et les batteries. Rappel : le nom est avant `=`, la valeur après. » |
| 6 · P2 | L’aide de syntaxe est très directe pour une étape intitulée autonomie. | « Crée `niveau` avec la valeur 3, puis exécute ton instruction. » Garder l’aide de syntaxe accessible sur demande, si cette autonomie est l’objectif. |

### Conditions de validation du laboratoire

- Conserver une aide disponible : l’audit n’impose pas de retirer tout soutien.
- Vérifier que les indices sont progressifs et ne donnent pas la réponse complète
  avant la première tentative.
- Mesurer la compréhension par observation humaine; un test de composant ne
  valide pas la qualité de l’indice.
- Le statut de ces propositions reste **Proposition IA — à valider
  humainement**.
