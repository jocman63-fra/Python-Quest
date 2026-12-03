# Audit pédagogique de l’existant

**Statut :** inventaire documentaire et analyse préliminaire par IA. À relire humainement; non approuvé.
**Périmètre inspecté :** activités, cours, compétences, révisions et Laboratoire Variables existants. Aucun code ni contenu existant n’a été modifié.

## 1. Résultats vérifiés

Les comptes proviennent des données de contenu et de l’inventaire généré, pas des seuls chiffres du brief.

| Périmètre | Résultat |
|---|---:|
| Activités totales | 119 |
| Aventure Python | 54, soit 6 mondes de 9 activités |
| Activités mathématiques utilisant Python | 65, réparties en 7 chapitres |
| Activités de code | 80 |
| Quiz | 26 |
| Activités de débogage | 13 |
| Boss | 13, déjà compris dans les 80 activités de code |
| Fiches de cours uniques | 106 : 65 Python et 41 mathématiques |
| Pages de cours synthétiques | 13 : 6 Python et 7 mathématiques |
| Alias `skillLessons` | 13; ils dérivent des 13 pages de cours et ne sont pas 13 cours supplémentaires |

Répartition des activités :

| Monde / chapitre | Nombre | Contenu dominant |
|---|---:|---|
| Le réveil de PIX | 9 | Affichage, texte, variables, nombres |
| La porte des conditions | 9 | Comparaisons, booléens, branches |
| La boucle temporelle | 9 | `for`, `range`, compteurs, `while` |
| L’atelier de PIX | 9 | Fonctions, paramètres, `return` |
| Le cargo spatial | 9 | Listes, index, dictionnaires |
| Mission Mars | 9 | Réutilisation et intégration |
| Nombres et calculs | 10 | Opérateurs, divisibilité, racines |
| Pourcentages et grandeurs | 9 | Taux, conversions, saisie |
| Équations | 10 | Égalité, recherche, fonctions |
| Fonctions | 10 | Fonctions mathématiques et Python |
| Géométrie | 8 | Coordonnées, tuples, distances |
| Statistiques | 10 | Listes, indicateurs, cas vides |
| Probabilités | 8 | Simulation, listes, boucles, hasard |

Sources locales de référence : [`docs/activity-index.md`](../activity-index.md), [`docs/activity-inventory-after.json`](../activity-inventory-after.json), [`src/content/worlds.ts`](../../src/content/worlds.ts), [`src/content/mathWorlds.ts`](../../src/content/mathWorlds.ts), [`src/content/python-course-sheets.ts`](../../src/content/python-course-sheets.ts), [`src/content/math-course-sheets.ts`](../../src/content/math-course-sheets.ts), [`src/content/courses.ts`](../../src/content/courses.ts).

## 2. Contrats et limites de l’existant

- Une activité possède un identifiant, un objectif formulé, une compétence principale, un type et une validation. Les boss peuvent aussi déclarer des compétences secondaires.
- Le type `ActivityBase` ne contient pas de champ de prérequis. Les prérequis visibles dans la progression sont donc inférés du parcours, pas déclarés activité par activité.
- Les champs de micro-leçon et d’exemple sont facultatifs. Leur absence dans une activité ne prouve pas qu’aucun enseignement n’existe : les fiches du monde sont le support associé à vérifier.
- Les 106 fiches ont une intention, un concept, une syntaxe, un exemple, une erreur fréquente, un rappel et un contrôle de compréhension à choix. Les prérequis ne sont pas structurés dans leur modèle.
- Le helper commun fixe `estimatedMinutes` à **1 minute** pour chaque fiche Python et mathématique. Cette valeur est une valeur par défaut du modèle, pas une durée observée.
- Les tests de contenu vérifient notamment que les starters échouent, que les solutions de référence passent et que les exemples ne résolvent pas directement les missions. Ces résultats prouvent des contrats techniques, pas l’apprentissage, la clarté d’une consigne ni l’autonomie réelle.
- L’application suit des tentatives, erreurs, indices, succès guidé/autonome et révisions. Une activité marquée « maîtrisée » signifie qu’elle a passé sa validation; cela ne prouve pas une maîtrise générale de la compétence.
- Le Laboratoire Variables est le seul laboratoire visuel existant et reste un pilote optionnel. Ses réussites autonomes et sa consolidation différée sont distinctes des missions ordinaires.

## 3. Activités Python : objectifs annoncés et preuve actuelle

`Prérequis explicites : aucun pour toutes les activités` signifie que le schéma ne stocke pas de prérequis. Le graphe proposé est dans [`02-competency-map.md`](./02-competency-map.md). Les niveaux de code sont `guided`, `application`, `mastery` et `boss`; les quiz affichent leur format.

| ID — titre | Objectif / notion annoncée | Difficulté | Ce que vérifie actuellement le contrat | Point de vigilance |
|---|---|---|---|---|
| `pix-hello` — Premier signal | Afficher exactement « Bonjour PIX ». | guidée | Sortie standard exacte. | Vérifie une première instruction, pas encore l’écriture autonome d’un programme. |
| `pix-status` — État du système | Créer `pix_etat = "actif"` et l’afficher. | guidée | Valeur de variable et présence du texte. | L’objectif porte sur variable et affichage; prérequis non déclarés. |
| `pix-print-quiz` — Vérification rapide | Choisir une instruction `print` valide. | quiz simple | Réponse `print("Salut")`. | Reconnaissance, pas production de code. |
| `pix-label` — Étiquette de PIX | Combiner `prefixe` et `nom` dans `message`. | application | Valeur `message == "Salut PIX"` et texte attendu. | Le contenu enseigné et l’usage de concaténation doivent être reliés à une fiche explicite. |
| `pix-predict` — Prédiction d’écran | Prédire la sortie d’une variable texte. | quiz prédiction | Choix « veille ». | Bonne vérification de compréhension, mais un seul cas. |
| `pix-debug-case` — Répare le signal | Corriger `Print` pour afficher le message. | débogage | Sortie attendue. | Vérifie le résultat, pas la verbalisation de la cause. |
| `pix-battery` — Charge de secours | Additionner `niveau_initial` et `recharge`. | application | Valeur `niveau_final == 100` et sortie. | Le résultat est contrôlé; l’usage de `+` est cohérent avec l’objectif. |
| `pix-console` — Console autonome | Créer et afficher une variable texte. | maîtrise | Valeur exacte et texte présent. | « Autonome » est une difficulté de parcours, pas une mesure de transfert différé. |
| `pix-boss` — Réveil complet | Combiner affectations, calcul, texte et affichage. | boss | Deux variables et une sortie contenant le message. | Compétence secondaire déclarée : conditions. Le contrat ne vérifie pas exactement la sortie. |
| `gate-if` — Badge d’accès | Avec un badge vrai, afficher « SAS OUVERT ». | guidée | Badge vrai et texte présent. | Le contrat n’exige pas l’emploi d’un `if` ni l’absence de sortie si le badge est faux. |
| `gate-single` — Chemin de secours | Avec un badge faux, afficher une consigne. | guidée | Badge faux et texte présent. | Presque le même scénario que `gate-else`; ne teste pas les deux branches. |
| `gate-else` — Mode de secours | Si le badge est faux, afficher « ACCÈS REFUSÉ ». | guidée | Badge faux et texte présent. | Chevauche `gate-single`; le contrat ne teste pas l’autre branche. |
| `gate-elif` — Trois niveaux d’alerte | Pour voyant orange, créer `decision = "patienter"`. | application | Valeur de la variable. | Ne force pas à traiter vert et rouge malgré le scénario annoncé. |
| `gate-multi` — Contrôle des opérateurs | Distinguer `and` et `or`. | quiz multiple | Deux affirmations correctes. | Reconnaissance; une mise en pratique reste nécessaire. |
| `gate-debug-colon` — Répare le verrou | Corriger les deux-points et l’indentation. | débogage | Variable et présence du texte. | Le résultat est vérifié, mais la cause précise n’est pas observée. |
| `gate-combined` — Deux autorisations | Afficher « GO » seulement si les deux conditions sont vraies. | application | Conditions vraies et texte présent. | Les conditions opposées ne sont pas testées; un affichage inconditionnel peut satisfaire le cas fourni. |
| `gate-predict` — Prédiction du sas | Prédire la branche d’un `if/else`. | quiz prédiction | Choix « bas ». | Un seul cas vrai/faux. |
| `gate-boss` — Boss · Sas de sortie | Combiner badge, énergie, niveau et décision. | boss | État des entrées, décision et texte présent. | Compétence secondaire : bases Python. Une seule configuration est décrite dans le contrat. |
| `loop-for` — Répéter un signal | Afficher « bip » trois fois avec `for`. | guidée | La séquence attendue est recherchée dans la sortie. | Le mode « contient » n’impose pas exactement trois affichages; les sorties supplémentaires ne sont pas exclues. |
| `loop-range` — Lecture du chronomètre | Compter les valeurs de `range(4)`. | quiz simple | Choix « 4 : 0, 1, 2, 3 ». | Reconnaissance; pratique sur des bornes différentes nécessaire. |
| `loop-counter` — Compte les secondes | Construire `[1, 2, 3, 4]` avec une boucle et `range`. | guidée | Valeur exacte de la liste `secondes`. | Le contrat ne distingue pas une liste construite par boucle d’une liste écrite en dur. |
| `loop-predict` — Prédiction temporelle | Prédire la dernière valeur de `range(2, 5)`. | quiz prédiction | Choix `4`. | Un seul cas. |
| `loop-total` — Additionne les secondes | Accumuler les valeurs de `durees` dans `total`. | application | Valeur de la variable résultat. | Vérifier les cas d’entrée et le traitement d’une liste vide dans les specs futures. |
| `loop-debug` — Débloque le compte à rebours | Réparer une boucle pour atteindre zéro. | débogage | Variable et sortie attendues. | La progression d’état doit être expliquée, pas seulement la sortie finale. |
| `loop-while` — Attends le bon signal | Faire évoluer `cycle` jusqu’à 3 avec `while`. | application | Valeur finale. | Un seul état initial; les erreurs de non-terminaison méritent des exemples sûrs. |
| `loop-navigation` — Trace la route | Créer `[0, 2, 4, 6]` avec `for`. | maîtrise | Valeur exacte de `route`. | Comme pour `loop-counter`, la structure demandée n’est pas nécessairement vérifiée. |
| `loop-boss` — Boss · Relance le temps | `compter(durees)` renvoie la somme de plusieurs listes. | boss | Tests de fonction. | Compétences secondaires : fonctions et collections; plusieurs cas constituent une preuve plus solide. |
| `function-define` — Premier outil | Créer `double(n)` avec un résultat réutilisable. | guidée | Deux appels, dont `double(0)`. | Bon usage de plusieurs cas; l’objectif devrait rendre explicite `return`. |
| `function-quiz` — Les pièces d’une fonction | Identifier un élément d’une fonction. | quiz simple | Choix correspondant à `return`. | Reconnaissance seulement. |
| `function-greet` — Salutation personnalisée | `saluer(nom)` renvoie un texte. | guidée | Vérification du résultat de fonction. | Ajouter un autre prénom dans le transfert. |
| `function-predict` — Prédis le résultat | Prédire la valeur renvoyée par une fonction. | quiz prédiction | Choix `7`. | Un seul appel. |
| `function-temperature` — Convertisseur de bord | `celsius_vers_kelvin(c)` renvoie `c + 273`. | application | Plusieurs appels de fonction. | Le nom et le sens de conversion doivent rester cohérents avec la formule choisie. |
| `function-debug-indent` — Répare le module | Corriger l’indentation de `cube(3)`. | débogage | Résultat de fonction. | Résultat contrôlé; explication de la relation indentation/bloc à recueillir en observation. |
| `function-max` — Choisis la meilleure énergie | `meilleure(a, b)` renvoie la plus grande valeur. | application | Appels de fonction. | Prévoir égalité et valeurs négatives dans la couverture des cas. |
| `function-message` — Message automatique | `message_etat(nom)` construit un message. | maîtrise | Résultat de fonction. | Transfert à évaluer avec un autre format de message. |
| `function-boss` — Boss · Outils de PIX | `diagnostic(energie)` choisit entre deux retours. | boss | Plusieurs appels de fonction. | Compétence secondaire : conditions; ajouter les valeurs frontières dans la revue des tests. |
| `cargo-list` — Liste de départ | Créer une liste ordonnée de trois éléments. | guidée | Contenu et ordre de la liste. | Aucun prérequis explicite; carte mentale simple possible. |
| `cargo-index-quiz` — Index du cargo | Reconnaître l’index du premier élément. | quiz simple | Choix `0`. | Ajouter ensuite une lecture réelle d’index. |
| `cargo-append` — Ajoute une réserve | Ajouter un élément à la fin avec `append`. | guidée | État de la liste. | L’effet de mutation doit être visible après exécution. |
| `cargo-multiple` — Capacité de chargement | Reconnaître deux propriétés des collections. | quiz multiple | Deux réponses correctes. | Mélange plusieurs structures; distinguer clairement liste et dictionnaire dans le feedback. |
| `cargo-dictionary` — Fiche de la réserve | Construire un dictionnaire avec des champs nommés. | application | Valeur de la variable dictionnaire. | Dictionnaire classé comme notion secondaire par rapport aux listes dans la progression recommandée. |
| `cargo-debug-index` — Répare l’étiquette | Corriger l’accès à une liste. | débogage | Variable et résultat attendus. | Un seul index; l’erreur visée doit être nommée dans le feedback. |
| `cargo-count` — Compte les caisses | Calculer `len(reserves)`. | application | Valeur égale à `4`. | Le contrat vérifie le résultat, pas l’emploi de `len`. |
| `cargo-manifest` — Manifeste autonome | Créer une liste dans le bon ordre. | maîtrise | Liste exacte. | Maîtrise de tâche seulement; prévoir un nouveau contexte sans les mêmes éléments. |
| `cargo-boss` — Boss · Cargo prêt | `bilan(stock)` renvoie la somme, y compris pour `[]`. | boss | Plusieurs appels, dont liste vide. | Compétences secondaires : boucles et fonctions; bon cas limite explicite. |
| `mars-status` — Annonce de départ | Créer et afficher un texte. | guidée | Valeur et sortie. | Réinvestissement utile, mais proche des exercices d’introduction. |
| `mars-predict` — Prédiction de trajectoire | Prédire la dernière valeur d’une boucle. | quiz prédiction | Choix `3`. | Révision du concept dans un nouveau contexte. |
| `mars-checklist` — Étapes de navigation | Créer `[1, 2, 3]` avec une boucle. | guidée | Valeur exacte de la liste. | Le contrat ne vérifie pas l’emploi d’une boucle; même écart que `loop-counter`. |
| `mars-short` — Vocabulaire Python | Écrire le mot-clé qui renvoie une valeur. | quiz réponse courte | Réponse `return`. | Réponse lexicale, pas usage dans du code. |
| `mars-function` — Calcul de distance | Additionner une liste dans une fonction. | application | Appels de fonction. | Les données et le cas vide doivent être explicités dans les exemples de transfert. |
| `mars-debug-types` — Répare l’afficheur | Corriger un problème de type/affichage. | débogage | Variable et résultat attendus. | Le contrat ne montre pas à lui seul si l’élève distingue texte et nombre. |
| `mars-launch` — Contrôle autonome | Définir une autorisation à partir d’un seuil. | maîtrise | Variable booléenne. | Un seuil fixe ne teste pas le comportement de part et d’autre du seuil. |
| `mars-crew` — Compte l’équipage | Renvoyer le nombre de noms reçus. | application | Appels de fonction. | Inclure une liste vide et un autre nombre d’éléments en transfert. |
| `mars-boss` — Boss · Arrivée sur Mars | Fonction combinant étapes, énergie et décision. | boss | Plusieurs appels de fonction. | Compétences secondaires : conditions, boucles, fonctions et collections; couverture large, à vérifier par observation. |

## 4. Activités mathématiques : périmètre et vérification

Ces 65 activités sont conservées comme contexte d’application mathématique. Elles ne sont pas comptées comme 65 nouveaux concepts Python. Les prérequis explicites ne sont pas stockés dans leur schéma.

| ID — titre | Objectif annoncé | Difficulté | Validation |
|---|---|---|---|
| `math-numbers-parity` — Énergie paire ou impaire | Créer un booléen de parité avec `%`. | guidée | variable |
| `math-numbers-order` — Priorités opératoires | Calculer `3 + 2 ** 3 * 2`. | guidée | variable |
| `math-numbers-divisors` — Inventaire des diviseurs | Lister les diviseurs positifs dans l’ordre. | application | variable |
| `math-numbers-division` — Quotient et reste | Prédire quotient et reste. | quiz prédiction | quiz |
| `math-numbers-debug-abs` — Capteur sous zéro | Corriger un calcul de valeur absolue. | débogage | variable |
| `math-numbers-square-root` — Distance au carré | Utiliser `math.sqrt()` et obtenir 12. | application | fonction |
| `math-numbers-prime` — Vérifier un nombre premier | Tester les diviseurs jusqu’à la racine carrée. | maîtrise | fonction |
| `math-numbers-rounding` — Arrondir une mesure | Prédire `round(1.256, 2)`. | quiz réponse courte | quiz |
| `math-numbers-rounding-functions` — Bonus : arrondis utiles | Utiliser `floor`, `ceil` et `round`. | application | variable |
| `math-numbers-boss` — Répartir le matériel | Renvoyer nombre de boîtes et reste. | boss | fonction |
| `math-percentages-discount` — Réduction du ravitaillement | Calculer un prix après réduction. | guidée | fonction |
| `math-percentages-coefficient` — Coefficient multiplicateur | Traduire une hausse en coefficient. | guidée | fonction |
| `math-percentages-successive` — Deux évolutions | Appliquer deux coefficients successifs. | application | fonction |
| `math-percentages-prediction` — Estimer une part | Prédire un nombre d’unités. | quiz prédiction | quiz |
| `math-percentages-debug-speed` — Vitesse du rover | Corriger un calcul de vitesse. | débogage | fonction |
| `math-percentages-input` — Entrée du tableau de bord | Lire deux valeurs avec `input()`, convertir, calculer. | application | fonction |
| `math-percentages-short` — Réduction rapide | Saisir un coefficient de réduction. | quiz réponse courte | quiz |
| `math-percentages-fstring` — Bonus : message de facturation | Formater une f-string. | application | variable |
| `math-percentages-boss` — Budget du voyage | Appliquer deux taux dans une fonction. | boss | fonction |
| `math-equations-candidate` — Vérifier une valeur | Tester une valeur candidate. | guidée | variable |
| `math-equations-substitution` — Substitution | Choisir une solution. | quiz simple | quiz |
| `math-equations-search` — Chercher dans un intervalle | Construire une liste de solutions entières. | application | variable |
| `math-equations-prediction` — Borne de range | Prédire la dernière valeur parcourue. | quiz prédiction | quiz |
| `math-equations-debug-expression` — Expression du capteur | Corriger une expression. | débogage | variable |
| `math-equations-solve` — Résoudre `ax + b = 0` | Renvoyer une solution ou `None`. | maîtrise | fonction |
| `math-equations-identity` — Tester une identité | Comparer des expressions sur plusieurs entiers. | maîtrise | variable |
| `math-equations-factorisation` — Bonus : différence de carrés | Tester numériquement une identité. | application | fonction |
| `math-equations-short` — Développer une expression | Calculer avec des parenthèses. | guidée | variable |
| `math-equations-boss` — Retrouver les paramètres | Chercher des solutions entières dans un intervalle. | boss | fonction |
| `math-functions-affine` — Premier modèle | Programmer `f(x) = 2x + 3`. | guidée | fonction |
| `math-functions-return` — Image et fonction | Reconnaître le rôle de `return`. | quiz simple | quiz |
| `math-functions-table` — Tableau de valeurs | Calculer une liste d’images. | application | fonction |
| `math-functions-prediction` — Image par une parabole | Prédire une image. | quiz prédiction | quiz |
| `math-functions-debug-inverse` — Protéger l’inverse | Traiter le cas `x == 0`. | débogage | fonction |
| `math-functions-sqrt-domain` — Domaine de la racine | Renvoyer `None` si l’entrée est négative. | maîtrise | fonction |
| `math-functions-quadratic` — Explorer une trajectoire | Explorer une grille et trouver un maximum. | maîtrise | variable |
| `math-functions-short` — Maximum observé | Choisir la hauteur maximale. | guidée | variable |
| `math-functions-lambda-bonus` — Bonus : fonction express | Utiliser `lambda`. | application | fonction |
| `math-functions-boss` — Comparer deux forfaits | Comparer des coûts avec plusieurs paramètres. | boss | fonction |
| `math-geometry-midpoint` — Milieu du segment | Renvoyer le milieu sous forme de tuple. | guidée | fonction |
| `math-geometry-slope` — Coefficient directeur | Reconnaître une pente. | quiz simple | quiz |
| `math-geometry-distance` — Distance entre deux points | Calculer une distance. | application | fonction |
| `math-geometry-translation` — Translation | Ajouter un vecteur aux coordonnées. | guidée | variable |
| `math-geometry-debug-alignment` — Alignement des balises | Corriger un calcul de colinéarité/alignement. | débogage | variable |
| `math-geometry-parallel` — Comparer deux directions | Comparer les pentes. | maîtrise | fonction |
| `math-geometry-short` — Distance de référence | Saisir une longueur. | quiz réponse courte | quiz |
| `math-geometry-boss` — Reconnaître un parallélogramme | Comparer les milieux des diagonales. | boss | fonction |
| `math-statistics-mean` — Temps moyen | Calculer une moyenne et traiter une liste vide. | guidée | fonction |
| `math-statistics-outlier` — Moyenne ou médiane ? | Choisir un indicateur moins sensible à une valeur extrême. | quiz simple | quiz |
| `math-statistics-median` — Valeur centrale | Trier une copie puis calculer la médiane. | application | fonction |
| `math-statistics-frequency` — Fréquence | Calculer une fréquence décimale. | guidée | variable |
| `math-statistics-debug-range` — Parcours des mesures | Corriger une accumulation. | débogage | variable |
| `math-statistics-quartiles` — Quartiles documentés | Renvoyer des quartiles ou `None`. | maîtrise | fonction |
| `math-statistics-weighted` — Moyenne pondérée | Calculer une moyenne avec effectifs. | application | variable |
| `math-statistics-compare` — Comparer deux séries | Calculer moyennes et étendues. | maîtrise | variable |
| `math-statistics-short` — Étendue | Saisir une étendue. | quiz réponse courte | quiz |
| `math-statistics-boss` — Comparer deux équipes | Renvoyer des statistiques dans un dictionnaire. | boss | fonction |
| `math-probability-frequency` — Fréquence observée | Calculer une fréquence, traiter liste vide. | guidée | fonction |
| `math-probability-coin` — Univers d’une pièce | Choisir une probabilité. | quiz simple | quiz |
| `math-probability-dice` — Deux dés | Compter des cas favorables parmi 36. | application | fonction |
| `math-probability-prediction` — Simulation répétée | Calculer la fréquence des succès. | guidée | variable |
| `math-probability-debug-bound` — Borne du dé | Corriger les bornes d’un tirage aléatoire. | débogage | comportement |
| `math-probability-simulate` — Simuler une pièce | Simuler 100 lancers avec une graine. | maîtrise | fonction |
| `math-probability-short` — Fréquence et pourcentage | Saisir une fréquence en pourcentage. | quiz réponse courte | quiz |
| `math-probability-boss` — Estimer le risque | Simuler une fréquence, traiter essais invalides. | boss | fonction |

## 5. Écarts entre objectif et preuve

Constats documentaires, sans proposition de correction du code dans cette mission :

1. `gate-if`, `gate-single`, `gate-else` et `gate-combined` testent essentiellement des entrées fixées et la présence d’une sortie. Les contrats visibles ne démontrent pas les deux branches ni la condition « seulement si ».
2. `gate-single` et `gate-else` ont des scénarios très proches; à examiner pour éviter une répétition sans progression distincte.
3. `loop-for` demande trois affichages, mais sa sortie est validée en mode « contient ». `loop-counter` et `mars-checklist` vérifient la liste finale, pas le fait que `range` ou une boucle ait été utilisé.
4. `cargo-count` vérifie le résultat `4`, pas l’utilisation de `len(reserves)`.
5. Les quiz à choix et réponses courtes attestent surtout la reconnaissance/rappel; ils ne remplacent pas une tâche de transfert ou de programmation.
6. Plusieurs missions de maîtrise testent une seule valeur ou un contexte fixe. Les boss de fonction ont en général plusieurs appels, ce qui donne une meilleure couverture fonctionnelle, mais ne prouve pas à lui seul une compréhension durable.
7. Les fiches de cours concentrent parfois plusieurs notions dans une seule page, par exemple `for`/`range`/`while`, ou types et conversions. Elles ont chacune un seul contrôle de compréhension déclaré. Les pages d’intégration couvrent plusieurs notions sans prérequis détaillés.
8. Les notions `tuple`, dictionnaire, `None`, `input()`, f-strings, `lambda`, `math.sqrt`, `floor` et `ceil` existent déjà surtout dans des exercices mathématiques. Elles sont utiles comme transfert spécialisé, mais ne doivent pas devenir des prérequis du parcours Python de base sans décision explicite.

## 6. Références utilisées

- Ministère de l’Éducation nationale, [Programme de mathématiques de la classe de seconde générale et technologique](https://www.education.gouv.fr/sites/default/files/document/Programme%20de%20math%C3%A9matiques%20de%20seconde%20g%C3%A9n%C3%A9rale%20et%20technologique-248118.pdf). Les attendus cités portent notamment sur types `int`/`bool`/`float`/chaîne, affectation, séquence, condition, boucles `for`/`while`, calculs et lecture/modification de programmes. Vérifier la version applicable au moment d’une publication.
- Éduscol, [Ressource « Algorithmique et programmation » — préambule](https://eduscol.education.gouv.fr/sites/default/files/document/ra19lyceegt2-1mathpreambule-algorithmique-programmation1172340pdf-84183.pdf) : Python au lycée, passage des blocs au texte, priorité à la compréhension plutôt qu’à la technicité syntaxique.
- Édubase, [5 TP pour apprendre Python en 2nde](https://edubase.eduscol.education.fr/fiche/17486), notice mise à jour en 2026; exemples de variable, affectation, fonction, boucles et activité débranchée. Ressource illustrative, pas un programme prescriptif.
- W3C WAI, [Use Clear and Understandable Content](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/) : mots courants, phrases courtes, instructions séparées, espaces et présentation non ambiguë.
- Haynes-Magyar, [Neurodiverse Programmers and the Accessibility of Parsons Problems](https://par.nsf.gov/biblio/10518160-neurodiverse-programmers-accessibility-parsons-problems-exploratory-multiple-case-study), ACM SIGCSE 2024. Étude exploratoire à petit effectif; pistes de conception, pas preuve générale d’efficacité.
- Python Software Foundation, [The Python Tutorial](https://docs.python.org/3/tutorial/) : référence de sémantique; elle précise qu’elle s’adresse aux personnes déjà familières avec la programmation et ne remplace donc pas une progression débutante.
- University of Waterloo, [Bloom’s Taxonomy](https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/blooms-taxonomy); University of Connecticut, [Developing Learning Objectives / ABCD](https://cetl.uconn.edu/resources/design-your-course/developing-learning-objectives/).

## 7. Niveau de preuve

| Affirmation | Statut |
|---|---|
| Comptes d’activités, de cours et répartition | Vérifiés dans les données locales le 1 décembre 2026 |
| Correspondance activité–compétence | Partiellement déclarée; écarts décrits ci-dessus |
| Cohérence des prérequis | À définir dans le graphe proposé; non déclarée par activité |
| Apprentissage, accessibilité et charge de lecture | Non évalués avec des élèves dans cette mission |
| Validation par un enseignant ou un élève | Non réalisée |
