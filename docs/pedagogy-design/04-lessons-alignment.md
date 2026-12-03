# Alignement notions, fiches et évaluations existantes

**Statut :** cartographie documentaire à valider. Les prérequis et les niveaux de difficulté ne sont pas déclarés dans le modèle des fiches; les liens proposés sont inférés et ne constituent pas une validation de cours.

## 1. Structure actuelle

- 65 fiches Python, 41 fiches de mathématiques : 106 fiches uniques.
- 13 pages synthétiques (6 Python, 7 maths) alimentent aussi 13 entrées `skillLessons`; ces entrées dérivées ne doivent pas être recomptées.
- Une fiche contient `purpose`, `concept`, `syntax`, un exemple exécutable, une explication, une erreur fréquente, un message à retenir et un contrôle à choix.
- Il n’existe pas de champ de prérequis. Le helper assigne une estimation d’une minute à chaque fiche, sans mesure observée.
- Les contrôles actuels sont des questions isolées. Ils renseignent la compréhension immédiate; ils ne démontrent ni transfert, ni programmation indépendante, ni rétention différée.

Les fiches de chaque groupe ci-dessous sont **réutilisables sous réserve** de vérifier leurs exemples, leurs prérequis implicites, la longueur de lecture et leur alignement avec une activité qui vérifie la même notion.

## 2. Cartographie du noyau Python

| Objectif | Fiches existantes (ID — titre) | Contrôle actuel : notion vérifiée | Analyse |
|---|---|---|---|
| EX01–EX04 : instructions, ordre, affichage | `sheet-pix-print` — Afficher un message; `sheet-pix-text-quotes` — Délimiter un texte; `sheet-pix-print-variable` — Afficher une variable; `sheet-pix-common-errors` — Identifier une erreur | Écrire `print(42)`, distinguer texte/nom, afficher une variable, reconnaître `NameError`. | Réutiliser; compléter la lecture de séquence et les commentaires avec un objectif explicite. |
| V01–V05 : nom, affectation, lecture, remplacement, identifiant | `sheet-pix-create-variable` — Créer une variable; `sheet-pix-assignment` — Comprendre l’affectation; `sheet-pix-assignment-display` — Affecter ou afficher | Reconnaître une affectation, dire ce que signifie `=`, distinguer affecter et afficher. | Très bon socle de référence; l’autonomie et le remplacement successif doivent être éprouvés par code, pas par le seul QCM. Le laboratoire traite visuellement ce thème. |
| T01–T05 : nombres, texte, booléens, conversion | `sheet-pix-int-float` — Entier ou décimal; `sheet-pix-str-type` — Reconnaître une chaîne; `sheet-pix-booleans` — Utiliser vrai et faux; `sheet-pix-conversions` — Convertir un type | Reconnaître `float`, `str`, `False` et `str(3)`. | Réutiliser; ajouter des cas d’application et préciser quand une conversion est nécessaire. |
| CALC01–CALC04 : expressions et opérateurs | `sheet-pix-basic-operators` — Calculer avec des opérateurs | Choisir `%`; d’autres exemples du cours montrent `/`, `//`, `**` et la priorité. | Une fiche dense pour sept opérateurs; séparer en micro-séquences de calcul et vérifier quotient/reste/priorités dans des contextes différents. |
| LOG01–LOG04 : affecter/comparer et logique | `sheet-gate-equals` — Affecter ou comparer; `sheet-gate-comparisons` — Comparer des valeurs; `sheet-gate-true-false` — Lire un résultat booléen; `sheet-gate-and` — Exiger deux conditions; `sheet-gate-or` — Accepter plusieurs possibilités; `sheet-gate-not` — Inverser un booléen; `sheet-gate-condition-pitfalls` — Éviter les pièges de condition | Choisir `==`, `<=`, prédire `False`, évaluer `and`/`or`/`not`, écrire une comparaison bornée. | Réutiliser; structurer la distinction `=`/`==` avant la logique combinée. |
| IF01–IF04 : conditions et indentation | `sheet-gate-if` — Exécuter si un test réussit; `sheet-gate-if-else` — Choisir entre deux branches; `sheet-gate-elif` — Enchaîner plusieurs choix; `sheet-gate-indentation` — Indenter un bloc | Dire quand un bloc s’exécute, identifier `else`, comprendre l’ordre de `elif` et le rôle de l’indentation. | Les pages préparent bien le vocabulaire; valider chaque branche sur une entrée vraie et fausse. |
| Input/conclusion, extension | `sheet-gate-input-result` — Séparer observation et résultat | Identifier la variable contenant la conclusion. | À traiter avec `input()` seulement si cette notion est confirmée comme extension de la progression Python. |
| LOOP01–LOOP06 : répétition et arrêt | `sheet-loop-why-repeat` — Répéter sans recopier; `sheet-loop-for` — Parcourir avec for; `sheet-loop-range` — Produire une suite avec range; `sheet-loop-range-five` — Lire range(5); `sheet-loop-range-start-end` — Choisir un début et une fin; `sheet-loop-counter` — Compter les tours; `sheet-loop-accumulator` — Accumuler un total; `sheet-loop-while` — Répéter avec while; `sheet-loop-stopping-condition` — Prévoir l’arrêt; `sheet-loop-infinite` — Repérer une boucle infinie; `sheet-loop-off-by-one` — Éviter une erreur de borne | Décrire la répétition, compter des valeurs, prédire bornes, compteur, initialisation du total et arrêt d’un `while`. | Couverture riche; beaucoup de fiches se recoupent sur `range`; regrouper les exemples par objectif et conserver pratique immédiate. |
| FUNC01–FUNC07 : fonctions | `sheet-functions-why` — Pourquoi créer une fonction ?; `sheet-functions-def` — Définir avec def; `sheet-functions-parameters` — Déclarer un paramètre; `sheet-functions-arguments` — Fournir un argument; `sheet-functions-call` — Appeler une fonction; `sheet-functions-return` — Renvoyer un résultat; `sheet-functions-print-return` — Distinguer afficher et renvoyer; `sheet-functions-multiple-params` — Recevoir plusieurs paramètres; `sheet-functions-local` — Comprendre une variable locale; `sheet-functions-test` — Tester une fonction | Utilité, définition, paramètre/argument, appel, `return`, portée locale et échec d’une assertion. | Réutiliser; séparer apprentissage de `def`/appel, paramètres, retour et portée. Introduire le local après le premier retour utile. |
| COLL01–COLL06 : listes | `sheet-collections-create-list` — Créer une liste; `sheet-collections-indexes` — Lire les index; `sheet-collections-zero-index` — Pourquoi commencer à zéro ?; `sheet-collections-access` — Accéder à un élément; `sheet-collections-len` — Compter avec len(); `sheet-collections-append` — Ajouter avec append(); `sheet-collections-for-list` — Parcourir une liste; `sheet-collections-search` — Chercher dans une liste; `sheet-collections-index-error` — Comprendre IndexError | Créer, indexer, compter, ajouter, parcourir, rechercher et repérer un index hors limites. | Réutiliser; articuler explicitement `len` (nombre d’éléments) et dernier index (`len - 1`). |
| Extensions de collections | `sheet-collections-tuple` — Découvrir le tuple; `sheet-collections-dict` — Créer un dictionnaire | Reconnaître une structure non modifiable et lire une clé. | Garder en extension ou contexte mathématique; ne pas en faire un prérequis des listes. |
| INT01–INT04 et débogage | `sheet-mars-variables` — Préparer les données; `sheet-mars-conditions` — Intégrer une décision; `sheet-mars-loops` — Répéter une étape utile; `sheet-mars-functions` — Réutiliser un calcul; `sheet-mars-lists` — Gérer plusieurs mesures; `sheet-mars-decompose` — Décomposer un problème; `sheet-mars-test-stepwise` — Tester étape par étape; `sheet-mars-read-errors` — Lire un message d’erreur; `sheet-mars-debugging` — Adopter une stratégie de débogage | Noms pertinents, choix d’une branche, parcours, retour, liste, décomposition, test intermédiaire et lecture de traceback. | Réutiliser comme synthèse après enseignement des prérequis. `sheet-mars-read-errors` doit enseigner une démarche et non une liste à mémoriser. |

## 3. Inventaire des 65 fiches Python

Le contrôle donné est la réponse attendue dans le contrôle actuel; le libellé complet et le distracteur restent dans le fichier source. **Prérequis de fiche : non déclarés.** Les contrôles de compréhension sont tous un seul item de choix/réponse; prévoir une seconde preuve pratique pour les objectifs d’application.

### Le réveil de PIX — `python-foundations`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-pix-print` — Afficher un message | Appel d’affichage; réponse `print(42)`. |
| `sheet-pix-text-quotes` — Délimiter un texte | Guillemets et chaîne; réponse `print("salut")`. |
| `sheet-pix-create-variable` — Créer une variable | Nom à gauche; réponse `score = 8`. |
| `sheet-pix-assignment` — Comprendre l’affectation | Sens de `=`; réponse « Affecter 6 à points ». |
| `sheet-pix-int-float` — Entier ou décimal | Type numérique; réponse `float`. |
| `sheet-pix-str-type` — Reconnaître une chaîne | Chiffres entre guillemets; réponse `str`. |
| `sheet-pix-booleans` — Utiliser vrai et faux | Booléen exact; réponse `False`. |
| `sheet-pix-basic-operators` — Calculer avec des opérateurs | Opérateurs; réponse `%` pour un reste. |
| `sheet-pix-print-variable` — Afficher une variable | Distinguer nom et contenu; réponse `print(taille)`. |
| `sheet-pix-assignment-display` — Affecter ou afficher | Affichage explicite; réponse `print(valeur)`. |
| `sheet-pix-conversions` — Convertir un type | Conversion; réponse `str(3)`. |
| `sheet-pix-common-errors` — Identifier une erreur | Nom inconnu; réponse `NameError`. |

### La porte des conditions — `python-conditions`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-gate-equals` — Affecter ou comparer | Égalité; réponse `n == 10`. |
| `sheet-gate-comparisons` — Comparer des valeurs | Borne incluse; réponse `valeur <= 12`. |
| `sheet-gate-true-false` — Lire un résultat booléen | Résultat vrai/faux; réponse `False` pour `5 > 9`. |
| `sheet-gate-if` — Exécuter si un test réussit | Condition vraie; réponse « quand le test vaut True ». |
| `sheet-gate-if-else` — Choisir entre deux branches | `else`; réponse « quand le test du if est faux ». |
| `sheet-gate-elif` — Enchaîner plusieurs choix | Chaîne de branches; réponse « plusieurs ». |
| `sheet-gate-input-result` — Séparer observation et résultat | Donnée et conclusion; réponse `est_longue`. |
| `sheet-gate-and` — Exiger deux conditions | `and`; réponse « si A et B sont vrais ». |
| `sheet-gate-or` — Accepter plusieurs possibilités | `or`; réponse `True` quand B est vrai. |
| `sheet-gate-not` — Inverser un booléen | Négation; réponse `False` pour `not True`. |
| `sheet-gate-indentation` — Indenter un bloc | Appartenance au bloc; réponse « l’instruction appartient au bloc ». |
| `sheet-gate-condition-pitfalls` — Éviter les pièges de condition | Bornes incluses; réponse `3 <= x <= 8`. |

### La boucle temporelle — `python-loops`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-loop-why-repeat` — Répéter sans recopier | Rôle de la boucle; réponse « répéter des instructions ». |
| `sheet-loop-for` — Parcourir avec for | Une itération par élément; réponse « trois ». |
| `sheet-loop-range` — Produire une suite avec range | Nombre de valeurs; réponse `6` pour `range(6)`. |
| `sheet-loop-range-five` — Lire range(5) | Borne exclue; réponse `4`. |
| `sheet-loop-range-start-end` — Choisir un début et une fin | Séquence; réponse `3, 4, 5`. |
| `sheet-loop-counter` — Compter les tours | Mise à jour du compteur; réponse `3`. |
| `sheet-loop-accumulator` — Accumuler un total | Valeur initiale; réponse `0`. |
| `sheet-loop-while` — Répéter avec while | Condition vraie; réponse « tant que le test est vrai ». |
| `sheet-loop-stopping-condition` — Prévoir l’arrêt | Mise à jour de la condition; réponse « faire évoluer compteur vers 4 ». |
| `sheet-loop-infinite` — Repérer une boucle infinie | Arrêt; réponse « son test reste toujours vrai ». |
| `sheet-loop-off-by-one` — Éviter une erreur de borne | Comptage de `range`; réponse `5` tours. |

### L’atelier de PIX — `python-functions`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-functions-why` — Pourquoi créer une fonction ? | Réutilisation; réponse « réutiliser un bloc nommé ». |
| `sheet-functions-def` — Définir avec def | Mot-clé; réponse `def`. |
| `sheet-functions-parameters` — Déclarer un paramètre | Signature; réponse `nom`. |
| `sheet-functions-arguments` — Fournir un argument | Appel; réponse `"echo"`. |
| `sheet-functions-call` — Appeler une fonction | Parenthèses; réponse `calculer()`. |
| `sheet-functions-return` — Renvoyer un résultat | Valeur à l’appelant; réponse « renvoie 7 à l’appelant ». |
| `sheet-functions-print-return` — Distinguer afficher et renvoyer | Réutilisation; réponse `return`. |
| `sheet-functions-multiple-params` — Recevoir plusieurs paramètres | Séparateur; réponse « une virgule ». |
| `sheet-functions-local` — Comprendre une variable locale | Portée; réponse « la renvoyer avec return ». |
| `sheet-functions-test` — Tester une fonction | Échec d’assertion; réponse `AssertionError`. |

### Le cargo spatial — `python-collections`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-collections-create-list` — Créer une liste | Syntaxe; réponse `["a", "b"]`. |
| `sheet-collections-indexes` — Lire les index | Index à zéro; réponse `2` pour le troisième élément. |
| `sheet-collections-zero-index` — Pourquoi commencer à zéro ? | Premier élément; réponse « le premier ». |
| `sheet-collections-access` — Accéder à un élément | Indexation; réponse `valeurs[0]`. |
| `sheet-collections-len` — Compter avec len() | Taille; réponse `2`. |
| `sheet-collections-append` — Ajouter avec append() | Mutation en fin de liste; réponse « à la fin ». |
| `sheet-collections-for-list` — Parcourir une liste | Valeur courante; réponse « chaque valeur de la liste ». |
| `sheet-collections-search` — Chercher dans une liste | Appartenance; réponse `True`. |
| `sheet-collections-tuple` — Découvrir le tuple | Structure immuable; réponse « un tuple ». |
| `sheet-collections-dict` — Créer un dictionnaire | Accès par clé; réponse `profil["nom"]`. |
| `sheet-collections-index-error` — Comprendre IndexError | Bornes valides; réponse `0, 1 et 2`. |

### Mission Mars — `python-integration`

| ID — fiche | Contenu / contrôle actuel |
|---|---|
| `sheet-mars-variables` — Préparer les données | Nommage; réponse `duree_minutes`. |
| `sheet-mars-conditions` — Intégrer une décision | Branche choisie; réponse « le résultat du test ». |
| `sheet-mars-loops` — Répéter une étape utile | Itération; réponse « traiter chaque élément de la même façon ». |
| `sheet-mars-functions` — Réutiliser un calcul | Retour; réponse `return`. |
| `sheet-mars-lists` — Gérer plusieurs mesures | Taille d’une liste; réponse `len()`. |
| `sheet-mars-decompose` — Décomposer un problème | Planification; réponse « le découper en étapes ». |
| `sheet-mars-test-stepwise` — Tester étape par étape | Test intermédiaire; réponse « repérer plus tôt l’étape fautive ». |
| `sheet-mars-read-errors` — Lire un message d’erreur | Traceback; réponse « le type d’erreur et la ligne signalée ». |
| `sheet-mars-debugging` — Adopter une stratégie de débogage | Correction; réponse « tester une petite correction ». |

## 4. 41 fiches mathématiques : rôle de transfert

Ces fiches peuvent fournir des problèmes authentiques de calcul, de modélisation et de données après l’apprentissage de la syntaxe correspondante. Le contrôle actuel porte sur le concept mathématique, la formule ou la syntaxe indiquée; il ne constitue pas toujours une preuve de Python autonome.

| Chapitre | Fiches (ID — titre; contrôle actuellement visé) |
|---|---|
| Nombres et calculs | `sheet-math-powers` — Calculer une puissance (sens de `**`); `sheet-math-square-roots` — Lire une racine carrée (racine de 49); `sheet-math-integer-division` — Obtenir un quotient entier (`20 // 6`); `sheet-math-remainder` — Trouver un reste (`26 % 5`); `sheet-math-multiples` — Reconnaître un multiple (multiple de 9); `sheet-math-divisors` — Reconnaître un diviseur (diviseur de 30); `sheet-math-parity` — Tester la parité (`nombre % 2 == 1`). |
| Pourcentages et grandeurs | `sheet-math-percent-meaning` — Comprendre un pourcentage (25 sur 100); `sheet-math-percent-multiplier` — Passer au coefficient multiplicateur (1,08 pour +8 %); `sheet-math-percent-increase` — Calculer une augmentation (facteur 1,10); `sheet-math-percent-reduction` — Calculer une réduction (80 % restant); `sheet-math-percent-successive` — Enchaîner des évolutions (chaque taux s’applique à la nouvelle valeur); `sheet-math-speed-distance-time` — Relier vitesse, distance et durée (`distance = vitesse × durée`). |
| Équations | `sheet-math-equation-equality` — Préserver une égalité (même opération sur les deux membres); `sheet-math-equation-test-value` — Tester une valeur candidate (`==`); `sheet-math-equation-solution` — Reconnaître une solution (substitution et vérification); `sheet-math-equation-search` — Organiser une recherche (tester chaque candidat). |
| Fonctions mathématiques | `sheet-math-function-mapping` — Comprendre une fonction mathématique (une image par entrée); `sheet-math-function-image` — Calculer une image (calcul de `f(2)`); `sheet-math-function-antecedent` — Chercher un antécédent (résoudre `f(x)=10`); `sheet-math-function-affine` — Lire une fonction affine (image en zéro); `sheet-math-function-table` — Construire une table de valeurs (associer entrées et images); `sheet-math-function-python-rule` — Coder une règle mathématique (`return`). |
| Géométrie | `sheet-math-geometry-coordinates` — Lire des coordonnées (ordonnée); `sheet-math-geometry-midpoint` — Calculer un milieu (moyenne des abscisses); `sheet-math-geometry-distance` — Calculer une distance (racine de la somme des carrés); `sheet-math-geometry-slope` — Calculer une pente (cas vertical); `sheet-math-geometry-vector` — Former un vecteur (`B − A`); `sheet-math-geometry-parallelism` — Reconnaître des droites parallèles (même pente dans le cas non vertical). |
| Statistiques | `sheet-math-statistics-count` — Compter des données (`len()`); `sheet-math-statistics-frequency` — Calculer une fréquence (succès/effectif); `sheet-math-statistics-mean` — Calculer une moyenne (somme/effectif); `sheet-math-statistics-median` — Trouver la médiane (trier d’abord); `sheet-math-statistics-range` — Lire minimum, maximum et étendue (max − min); `sheet-math-statistics-quartiles` — Interpréter les quartiles (ordonner les données). |
| Probabilités | `sheet-math-probability-experiment-event` — Décrire une expérience aléatoire (ensemble d’issues); `sheet-math-probability-probability` — Comprendre une probabilité (certain = 1); `sheet-math-probability-observed-frequency` — Calculer une fréquence observée (succès/essais); `sheet-math-probability-simulation` — Simuler une expérience (générer des essais); `sheet-math-probability-random` — Tirer une valeur au hasard (borne haute incluse de `randint`); `sheet-math-probability-repeated-trials` — Répéter des essais (interpréter un grand nombre d’essais). |

## 5. Lacunes de cours à combler avant développement

1. Ajouter des prérequis sous forme de graphe ou de métadonnée de conception, puis distinguer ceux qui sont obligatoires de ceux qui sont seulement utiles.
2. Remplacer les durées par défaut par des durées estimées sur la base de scénarios d’usage puis observées avec des élèves.
3. Donner une place claire aux commentaires et à la lecture séquentielle des instructions, actuellement peu visibles comme objectifs distincts.
4. Scinder les pages denses en courtes séquences d’une idée et d’une pratique immédiate, sans supprimer les fiches de référence.
5. Ajouter des preuves par activité qui séparent prédiction, transfert, code sans cartes et révision différée.
6. Garder les notions avancées existantes disponibles, mais annoncer leur statut d’extension pour ne pas rendre `tuple`, dictionnaire, `None`, `input()`, f-string ou `lambda` implicites dans le noyau.
7. Vérifier les questions, distracteurs et explications une par une avec un enseignant et des élèves; aucune qualité psychométrique n’est déduite des checks automatisés.
