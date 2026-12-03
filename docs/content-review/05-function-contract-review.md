# Audit des fonctions, paramètres et valeurs renvoyées

## Périmètre

**41 activités** sont signalées comme liées aux fonctions pour cet audit :
activité dont la solution de référence définit une fonction, compétence
principale/secondaire liée aux fonctions ou retours/paramètres, ou question de
quiz portant sur une fonction. Les critères se recouvrent; ce nombre ne signifie
pas que 41 activités demandent toutes de définir une fonction.

Dans l’inventaire courant, **32 solutions de référence contiennent une
définition `def`**. Trois quiz interrogent explicitement les fonctions, les
paramètres ou `return`; d’autres questions et activités sont rattachées à ces
notions via leurs compétences. Les lignes ci-dessous sont rapprochées des
fiches, validations, fixtures, variantes et cas de test. Un cas « non vérifié »
n’est jamais compté comme une réussite.

## Contrats de fonctions repérés

| ID | Forme / notion vérifiée | Résultat et cas observés | Statut |
|---|---|---|---|
| `loop-boss` | `compter(durees)`; liste en entrée | Somme; trois cas dont liste vide | Aligné |
| `function-define` | `double(n)`; un paramètre | Double de 4 et 0 | Aligné |
| `function-quiz` | Sens de `return` | Valeur réutilisable, distincte de `print` | Aligné |
| `function-greet` | `saluer(nom)`; un argument texte | Appels avec Mina et PIX | Aligné |
| `function-predict` | Appel `ajouter(4)` | Résultat 7 | Aligné |
| `function-temperature` | `celsius_vers_kelvin(c)` | Deux valeurs d’entrée testées | Aligné |
| `function-debug-indent` | `cube(n)`; indentation | `cube(3) == 27` | Aligné |
| `function-max` | `meilleure(a,b)` | Trois cas, égalité comprise | Aligné |
| `function-message` | `message_etat(nom)` | Deux appels; message renvoyé | Aligné |
| `function-boss` | `diagnostic(energie)` | Quatre valeurs, seuil compris | Aligné |
| `cargo-boss` | `bilan(stock)` | Somme sur plusieurs listes | Orange : l’alerte promise par le contexte n’est pas contractualisée ni testée |
| `mars-function` | `distance_totale(etapes)` | Deux appels dont liste vide | Aligné |
| `mars-crew` | `compter_equipage(noms)` | Nombre de noms, liste vide testée | Aligné |
| `mars-boss` | `atterrissage(etapes,energie)` | Quatre cas, liste vide comprise | Aligné |
| `math-numbers-prime` | `est_premier(n)` | 29, 49, 1 et −3; booléen | Aligné |
| `math-numbers-boss` | `partager(n,capacite)`; deux paramètres | `(29,4)→(7,1)`, `(20,5)→(4,0)`, `(0,3)→(0,0)` | **Rouge P0 :** test utilisateur; rôles des entrées, sens des valeurs renvoyées et ordre doivent être explicites |
| `math-percentages-boss` | Fonction d’évolution de taux | Deux cas d’évolutions successives | Aligné |
| `math-equations-solve` | Fonction pour `ax+b=0` | `a=0` → `None`; contrat mentionne les paramètres | Aligné |
| `math-equations-factorisation` | Fonction de différence de carrés | x=7 → 40 | Aligné |
| `math-equations-boss` | Fonction de résolution sur entiers | Solution unique, zéro solution et aucune | Aligné |
| `math-functions-affine` | `f(x)=2x+3` | Deux appels | Aligné |
| `math-functions-return` | Quiz sur le retour | Distinguer valeur réutilisable et affichage | Aligné |
| `math-functions-table` | Fonction et parcours d’entrées | 11 valeurs ordonnées | Aligné |
| `math-functions-prediction` | Appel d’une fonction quadratique | x=2 → 3 | Aligné |
| `math-functions-debug-inverse` | Fonction avec domaine interdit | x=0 → `None`, x=4 → 0,25 | Aligné |
| `math-functions-sqrt-domain` | Fonction racine et domaine | x<0 → `None`, sinon racine carrée | Aligné |
| `math-functions-quadratic` | Fonction quadratique | Maximum 5 en x=2 sur l’intervalle demandé | Aligné |
| `math-functions-short` | Calcul d’un maximum | `[2,5,3,4]` → 5 | Aligné |
| `math-functions-lambda-bonus` | Fonction anonyme | Appels sur 0 et 7 | Aligné |
| `math-functions-boss` | Fonctions de coût A/B | A à 5; égalité à 6; B à 7 | Aligné |
| `math-geometry-midpoint` | Fonction et tuple de coordonnées | Moyennes x/y dans cet ordre | Orange : contrat compréhensible, exemple à réaligner |
| `math-geometry-distance` | Fonction distance | Deux couples de points | Aligné |
| `math-geometry-parallel` | Fonction de comparaison des pentes | Booléen; droites non verticales | Aligné |
| `math-geometry-boss` | Fonction de test d’un parallélogramme | Cas vrai et faux | Aligné |
| `math-statistics-mean` | Fonction moyenne | Liste vide → `None` | Aligné |
| `math-statistics-median` | Fonction médiane | Effectifs pair/impair et vide | Aligné |
| `math-statistics-quartiles` | Fonction quartiles | Convention de rangs; effectif 1 et vide | Aligné |
| `math-statistics-boss` | Fonction de synthèse | Moyenne, médiane, min, max, étendue | Aligné |
| `math-probability-frequency` | Fonction de fréquence | Liste vide → `None` | Aligné |
| `math-probability-boss` | Fonction de simulation | Essais ≤0 → `None`; fréquence dans [0,1] | Aligné |

Cette liste contient 41 activités uniques. Les activités telles que
`math-numbers-rounding-functions` et les quiz inclus uniquement par étiquette
de compétence figurent aussi au registre d’activités, même si elles ne
définissent pas une fonction dans leur réponse de référence.

## Contrôles de contrat appliqués

Pour chaque activité applicable, la revue a vérifié :

- si la tâche demande de définir, appeler ou réparer une fonction;
- le nom de la fonction et le rôle de ses paramètres;
- la nature et les contraintes des entrées;
- si le résultat est affiché ou renvoyé;
- le nombre, le type et l’ordre des valeurs renvoyées;
- si le validateur et la solution testent le même contrat;
- si les cas couvrent des entrées distinctes, seuils et valeurs limites utiles.

### Point de décision : `partager`

Le seul contrat de fonction confirmé comme insuffisamment explicite par un
retour d’élève est celui du boss `math-numbers-boss`. Voir la proposition
complète, sans code solution, dans [03 — Activités rouges](./03-red-activities.md).
Un test de validation peut prouver que la réponse renvoyée a la bonne forme;
il ne prouve pas que le texte a enseigné ou expliqué le contrat.

### Distinction `return` / `print`

Les contrôles incluent notamment `function-quiz`, `mars-short` et
`math-functions-return`; les exemples fonctionnels montrent des valeurs
réutilisables. L’activité `math-numbers-boss` doit éviter toute confusion entre
le tuple renvoyé par la fonction et l’affichage en console.

## Limites

- Le décompte de 41 est une définition d’audit fondée sur référence, étiquettes
  et quiz; il n’est pas un décompte de 41 objectifs de fonction autonomes.
- Les performances réelles des élèves et la compréhension des mots
  « paramètre », « argument » et « valeur renvoyée » ne sont pas mesurées ici.
- Aucun contrat de production ne doit être changé avant validation humaine.
