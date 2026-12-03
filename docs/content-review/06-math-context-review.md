# Audit des activités mathématiques

## Périmètre et méthode

L’inventaire contient **65 activités mathématiques**, réparties en sept mondes
(10, 9, 10, 10, 8, 10 et 8 activités), dont sept boss. Les données, résultats
et solutions ont été rapprochés des fiches de cours, des validations et des
fixtures de référence. Les tests existants sont identifiés, mais leur présence
ou leur passage ne prouve pas à lui seul la qualité pédagogique.

Les abréviations `G`, `O`, `R` signifient Vert, Orange, Rouge. Pour les 58 lignes
vertes, l’inspection n’a relevé ni ambiguïté majeure ni discordance dans le
contrat examiné; les détails de leurs données, actions, résultats et rappels
figurent dans la matrice complète [02](./02-complete-activity-audit.md). Les
sept lignes O/R sont détaillées dans [03](./03-red-activities.md) et
[04](./04-orange-activities.md).

## Matrice exhaustive — 65 activités

| Monde | ID — titre | Données / notion et résultat contrôlé | Classe |
|---|---|---|---|
| Nombres et calculs | `math-numbers-parity` — Énergie paire ou impaire | 24 unités → booléen pair | G |
| Nombres et calculs | `math-numbers-order` — Priorités opératoires | `3 + 2 ** 3 * 2` → 19 | G |
| Nombres et calculs | `math-numbers-divisors` — Inventaire des diviseurs | 12 → liste ordonnée de ses diviseurs | G |
| Nombres et calculs | `math-numbers-division` — Quotient et reste | 37 réparti par 5 → 7 et 2 | G |
| Nombres et calculs | `math-numbers-debug-abs` — Capteur sous zéro | −8 unités → valeur absolue 8 | G |
| Nombres et calculs | `math-numbers-square-root` — Distance au carré | 144 unités² → longueur positive 12 unités | O · P2 |
| Nombres et calculs | `math-numbers-prime` — Vérifier un nombre premier | Fonction testée sur 29, 49, 1 et −3 | G |
| Nombres et calculs | `math-numbers-rounding` — Arrondir une mesure | 1,256 → arrondi au centième | G |
| Nombres et calculs | `math-numbers-rounding-functions` — Bonus : arrondis utiles | 3,7; 3,2; π → arrondis inférieur, supérieur, usuel | G |
| Nombres et calculs | `math-numbers-boss` — Répartir le matériel | `partager(n, capacite)` → boîtes complètes et reste; contrat utilisateur insuffisamment explicite | R · P0 |
| Pourcentages et grandeurs | `math-percentages-discount` — Réduction du ravitaillement | 80 crédits, −15 % → 68 crédits | G |
| Pourcentages et grandeurs | `math-percentages-coefficient` — Coefficient multiplicateur | +20 % → coefficient 1,2 | G |
| Pourcentages et grandeurs | `math-percentages-successive` — Deux évolutions | 100, −10 %, puis +10 % → 99 | G |
| Pourcentages et grandeurs | `math-percentages-prediction` — Estimer une part | 20 % de 150 unités → 30 unités | G |
| Pourcentages et grandeurs | `math-percentages-debug-speed` — Vitesse du rover | 36 km en 3 h → 12 km/h | G |
| Pourcentages et grandeurs | `math-percentages-input` — Entrée du tableau de bord | 150 km / 2 h → 75 km/h | G |
| Pourcentages et grandeurs | `math-percentages-short` — Réduction rapide | Baisse de 20 % → coefficient 0,8 | G |
| Pourcentages et grandeurs | `math-percentages-fstring` — Bonus : message de facturation | 12,5 € → message formaté | G |
| Pourcentages et grandeurs | `math-percentages-boss` — Budget du voyage | Évolutions successives; 100 → 99 et 250 → 270 | G |
| Calcul littéral et équations | `math-equations-candidate` — Vérifier une valeur | `3x + 5 = 20`, `x=5` → vrai | G |
| Calcul littéral et équations | `math-equations-substitution` — Substitution | `2x − 7 = 11` → x=9 | G |
| Calcul littéral et équations | `math-equations-search` — Chercher dans un intervalle | −10 à 10; `4x + 3 = 11` → `[2]` | G |
| Calcul littéral et équations | `math-equations-prediction` — Borne de range | `range(2,8)` → dernier entier 7 | G |
| Calcul littéral et équations | `math-equations-debug-expression` — Expression du capteur | x=3; `2x+1` → 7 | G |
| Calcul littéral et équations | `math-equations-solve` — Résoudre ax + b = 0 | Fonction; cas `a=0` → `None` | G |
| Calcul littéral et équations | `math-equations-identity` — Tester une identité | −3 à 3 → booléen d’identité | G |
| Calcul littéral et équations | `math-equations-factorisation` — Bonus : différence de carrés | x de −5 à 5; x=7 → 40 | G |
| Calcul littéral et équations | `math-equations-short` — Développer une expression | x=4; `2(x+3)` → 14 | O · P2 |
| Calcul littéral et équations | `math-equations-boss` — Retrouver les paramètres | `ax+b=c` → solutions entières ordonnées | G |
| Fonctions | `math-functions-affine` — Premier modèle | `f(x)=2x+3`; `f(5)=13`, `f(−2)=−1` | G |
| Fonctions | `math-functions-return` — Image et fonction | Distinguer une valeur renvoyée et affichée | G |
| Fonctions | `math-functions-table` — Tableau de valeurs | x de −5 à 5 → 11 images | G |
| Fonctions | `math-functions-prediction` — Image par une parabole | `x²−1`, x=2 → 3 | G |
| Fonctions | `math-functions-debug-inverse` — Protéger l’inverse | `1/x`; x=0 → `None`, x=4 → 0,25 | G |
| Fonctions | `math-functions-sqrt-domain` — Domaine de la racine | x<0 → `None`, sinon racine carrée | G |
| Fonctions | `math-functions-quadratic` — Explorer une trajectoire | −x²+4x+1 sur −5..5 → maximum 5 en x=2 | G |
| Fonctions | `math-functions-short` — Maximum observé | `[2,5,3,4]` → maximum 5 | G |
| Fonctions | `math-functions-lambda-bonus` — Bonus : fonction express | Fonction double par lambda | G |
| Fonctions | `math-functions-boss` — Comparer deux forfaits | Coût fixe / unitaire; A à 5, égalité à 6, B à 7 | G |
| Géométrie repérée | `math-geometry-midpoint` — Milieu du segment | A,B → moyennes des coordonnées et tuple | O · P2 |
| Géométrie repérée | `math-geometry-slope` — Coefficient directeur | variation verticale 6 / horizontale 3 → 2 | G |
| Géométrie repérée | `math-geometry-distance` — Distance entre deux points | Coordonnées → deux distances de 5 | G |
| Géométrie repérée | `math-geometry-translation` — Translation | (2,−1) + (3,4) → (5,3) | O · P2 |
| Géométrie repérée | `math-geometry-debug-alignment` — Alignement des balises | A(0,0), B(2,2), C(4,4) → `alignes` vrai | R · P0 |
| Géométrie repérée | `math-geometry-parallel` — Comparer deux directions | Pentes de droites non verticales → booléen | G |
| Géométrie repérée | `math-geometry-short` — Distance de référence | (0,0) à (3,4) → 5 | G |
| Géométrie repérée | `math-geometry-boss` — Reconnaître un parallélogramme | Milieux des diagonales; cas vrai et faux | G |
| Statistiques | `math-statistics-mean` — Temps moyen | 4,5,9 min → 6 min; vide → `None` | G |
| Statistiques | `math-statistics-outlier` — Moyenne ou médiane ? | Série avec valeur extrême → médiane | G |
| Statistiques | `math-statistics-median` — Valeur centrale | Impair, pair et vide; médiane usuelle | G |
| Statistiques | `math-statistics-frequency` — Fréquence | 12 succès / 40 essais → 0,3 | O · P2 |
| Statistiques | `math-statistics-debug-range` — Parcours des mesures | `[1,2,3,4]` → somme 10 | G |
| Statistiques | `math-statistics-quartiles` — Quartiles documentés | Convention de rangs explicite, y compris effectif 1 et vide | G |
| Statistiques | `math-statistics-weighted` — Moyenne pondérée | 12×3 et 18×2 → 14,4 min | G |
| Statistiques | `math-statistics-compare` — Comparer deux séries | Moyennes égales; étendues 2 et 6 | G |
| Statistiques | `math-statistics-short` — Étendue | 6,8,13,15 → 9 | G |
| Statistiques | `math-statistics-boss` — Comparer deux équipes | Moyenne, médiane, min, max, étendue | G |
| Probabilités et simulations | `math-probability-frequency` — Fréquence observée | 2 parmi 4 → 0,5; vide → `None` | G |
| Probabilités et simulations | `math-probability-coin` — Univers d’une pièce | Pièce équilibrée → 1/2 | G |
| Probabilités et simulations | `math-probability-dice` — Deux dés | Somme 7 : 6/36 → 1/6 | G |
| Probabilités et simulations | `math-probability-prediction` — Simulation répétée | 48 succès / 100 → 0,48 | G |
| Probabilités et simulations | `math-probability-debug-bound` — Borne du dé | Tirage de 1 à 6 inclus | G |
| Probabilités et simulations | `math-probability-simulate` — Simuler une pièce | 100 lancers, graine 17 → fréquence reproductible | G |
| Probabilités et simulations | `math-probability-short` — Fréquence et pourcentage | 48 / 100 → 48 % | G |
| Probabilités et simulations | `math-probability-boss` — Estimer le risque | Essais ≤0 → `None`; résultat entre 0 et 1 | G |

## Synthèse

- **58 Vertes**, **5 Orange**, **2 Rouges**.
- Les cinq Orange concernent un exemple peu aligné sur l’opération ou les
  données, pas une erreur mathématique de référence identifiée.
- Les deux Rouges sont de nature différente : un contrat insuffisamment
  explicite observé auprès d’un élève (`math-numbers-boss`) et une contradiction
  starter/validation/référence (`math-geometry-debug-alignment`).
- Les tests de contenu confirment l’inventaire et les références; aucun correctif
  de production n’est réalisé pendant cette passe.
