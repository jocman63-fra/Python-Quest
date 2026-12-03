# Catalogue complet d’exercices proposés

**Statut :** catalogue de conception à valider; aucun exercice ni identifiant de production n’est créé dans l’application. Les 11 spécifications de phase 1 restent la base; les 10 ajouts ci-dessous complètent la couverture des 53 objectifs. Un exercice peut fournir plusieurs types de preuve, mais la réussite d’une activité guidée ou visuelle ne prouve pas l’autonomie en Python.

## Conventions de lecture

- **E01–E11** renvoient aux spécifications complètes de [06 — Spécifications d’exercices](./06-exercise-specifications.md); l’identifiant exact est indiqué ci-dessous.
- **E12–E21** sont de nouvelles fiches complètes ci-dessous; tous les identifiants sont proposés, pas encore utilisés en production.
- Pour chaque fiche, le critère doit être testé sur toutes les entrées prévues. Les alternatives Python équivalentes sont acceptées si elles respectent le contrat.
- Les solutions sont des références candidates. La vérification d’exécution et les éventuelles corrections sont consignées dans [14 — Corrigés](./14-assessment-answer-keys.md) et [17 — Synthèse](./17-validation-summary.md).

## Index des 21 exercices

| Code | Identifiant proposé | Module | Objectifs principalement évalués | Prérequis |
|---|---|---|---|---|
| E01 | `spec-python-output-01` | Lire et afficher | EX03–EX04 | EX01–EX02 |
| E02 | `spec-python-assignment-02` | Nommer et mémoriser | V01–V04 | EX01–EX03 |
| E03 | `spec-python-types-03` | Choisir le type | T01–T05 | V02, CALC02 |
| E04 | `spec-python-expression-04` | Calculer | CALC01–CALC02 | V02, T01 |
| E05 | `spec-python-conditions-05` | Choisir une action | LOG01–LOG04, IF01–IF04 | Comparaisons |
| E06 | `spec-python-for-range-06` | Répéter avec contrôle | LOOP01–LOOP02 | V02, EX02 |
| E07 | `spec-python-accumulator-07` | Répéter avec contrôle | LOOP04 | CALC02, LOOP01, COLL01 |
| E08 | `spec-python-function-08` | Réutiliser avec une fonction | FUNC01–FUNC05 | Variables, calcul |
| E09 | `spec-python-list-search-09` | Traiter une collection | COLL06 | COLL01, LOG03 |
| E10 | `spec-python-debug-name-10` | Déboguer et vérifier | DBG01, DBG03 | EX02, variables, types |
| E11 | `spec-python-capstone-11` | Construire un programme | INT01–INT04 | Variables, conditions, boucles, listes, fonctions, tests |
| E12 | `spec-python-read-sequence-12` | Lire et afficher | EX01–EX04 | Aucun |
| E13 | `spec-python-identifiers-13` | Nommer et mémoriser | V05 | V01 |
| E14 | `spec-python-operators-14` | Calculer | CALC03–CALC04 | CALC02 |
| E15 | `spec-python-logic-15` | Comparer | LOG01–LOG04 | Variables, types |
| E16 | `spec-python-counter-16` | Répéter avec contrôle | LOOP03 | V02, LOOP01 |
| E17 | `spec-python-while-stop-17` | Répéter avec contrôle | LOOP05–LOOP06 | LOG03, V02, CALC02 |
| E18 | `spec-python-function-tests-18` | Réutiliser avec une fonction | FUNC03–FUNC07, DBG04 | FUNC01–FUNC02 |
| E19 | `spec-python-list-state-19` | Traiter une collection | COLL01–COLL04 | Types, variables |
| E20 | `spec-python-list-traverse-20` | Traiter une collection | COLL05–COLL06 | LOOP01, LOG03 |
| E21 | `spec-python-debug-indent-21` | Déboguer et vérifier | DBG02, DBG04 | IF04, FUNC01 |

## Nouvelles spécifications complètes

### E12 — Lire un programme dans l’ordre

- **ID / difficulté / prérequis :** `spec-python-read-sequence-12`; débutant; aucun. **Objectifs :** EX01–EX04.
- **Objectif ABCD :** devant un extrait de trois lignes, un élève débutant distingue commentaire et instructions, prédit l’ordre et la sortie, puis écrit un appel `print()` neuf sans cartes.
- **Énoncé :** « PIX doit d’abord afficher `Alerte`, puis `Prêt`. La première ligne du programme doit rester un commentaire. Indique les lignes exécutées et écris le code. »
- **Action et matériel :** annoter un extrait, ordonner trois instructions, puis répondre dans un éditeur texte; aucun jeu de cartes requis.
- **Référence Python :**
  ```python
  # Départ de la séquence
  print("Alerte")
  print("Prêt")
  ```
- **Résultat / explication :** sortie, sur deux lignes, `Alerte` puis `Prêt`; le commentaire n’est pas exécuté et les instructions s’exécutent de haut en bas.
- **Erreur / feedback :** compter le commentaire comme une sortie → « Une ligne commençant par `#` est une note, pas une instruction exécutée. » Inverser les messages → « Suis les lignes de haut en bas. »
- **Transfert :** afficher deux nouveaux messages dans un ordre demandé, dans un autre scénario.
- **Autonomie / révision :** rédiger un extrait inédit sans starter; 3–7 jours plus tard, expliquer la sortie d’un programme de deux affectations et un affichage.
- **Cours associé / critère :** `sheet-pix-print`, `sheet-pix-text-quotes`, `sheet-pix-common-errors`; deux sorties exactes et distinction commentaire/instruction correcte.

### E13 — Choisir un identifiant valide

- **ID / difficulté / prérequis :** `spec-python-identifiers-13`; débutant; V01. **Objectif :** V05.
- **Objectif ABCD :** devant quatre noms candidats et une consigne de nommage, l’élève choisit un identifiant lisible et valide et l’utilise dans une affectation.
- **Énoncé :** « Choisis un nom valide pour le niveau d’énergie : `niveau_2`, `2niveau`, `niveau 2` ou `for`. Utilise-le pour mémoriser 5, puis affiche la valeur. »
- **Action et matériel :** sélectionner, expliquer un contre-exemple et coder; éditeur texte, aucun jeu de cartes.
- **Référence Python :**
  ```python
  niveau_2 = 5
  print(niveau_2)
  ```
- **Résultat / explication :** sortie `5`; `niveau_2` commence par une lettre et ne contient ni espace ni mot réservé. Les autres candidats violent une règle Python.
- **Erreur / feedback :** guillemets autour du nom → « Les guillemets en feraient un texte, pas un identifiant. » `2niveau` → « Un nom ne peut pas commencer par un chiffre. »
- **Transfert :** nommer un nombre de tentatives avec un identifiant différent.
- **Autonomie / révision :** choisir un nom descriptif dans un contexte sans choix proposés; rappel différé avec un autre nom et une valeur différente.
- **Cours associé / critère :** `sheet-pix-create-variable`, `sheet-pix-assignment`; l’identifiant compile, est lisible et contient la valeur attendue.

### E14 — Diviser, partager, prioriser

- **ID / difficulté / prérequis :** `spec-python-operators-14`; application; CALC02. **Objectifs :** CALC03–CALC04.
- **Objectif ABCD :** avec des quantités données, l’élève choisit `/`, `//`, `%` et les parenthèses selon le résultat demandé, puis vérifie deux jeux de valeurs.
- **Énoncé :** « Répartis 17 balises en groupes de 5. Affiche le nombre de groupes complets et le reste. Calcule aussi `2**3 + 3*2`. »
- **Action / matériel :** associer demande et opérateur; disposer mentalement les résultats intermédiaires; écrire/exécuter un petit programme. Une représentation visuelle peut montrer chaque opérande, opérateur et résultat sur la même ligne.
- **Référence Python :**
  ```python
  balises = 17
  taille_groupe = 5
  groupes = balises // taille_groupe
  reste = balises % taille_groupe
  calcul = 2**3 + 3*2
  print(groupes, reste, calcul)
  ```
- **Résultat / explication :** `3 2 14`; `//` donne le quotient entier, `%` le reste, `**` la puissance et la multiplication précède l’addition.
- **Erreur / feedback :** utiliser `/` pour les groupes entiers → « La tâche demande des groupes complets. » Dire que le calcul vaut 30 → « Calcule d’abord la puissance et la multiplication. »
- **Transfert :** tester 26 balises en groupes de 4 et une expression neuve; expliciter les étapes.
- **Autonomie / révision :** choisir les opérateurs sans liste; reprise différée avec une situation de partage différente.
- **Cours associé / critère :** `sheet-pix-basic-operators`, chapitre math `Nombres et calculs`; résultats `3`, `2`, `14` et cas de transfert corrects.

### E15 — Comparer des valeurs

- **ID / difficulté / prérequis :** `spec-python-logic-15`; application; variables et types. **Objectifs :** LOG01–LOG04.
- **Objectif ABCD :** à partir de valeurs de badge et d’énergie, l’élève distingue affectation/comparaison, choisit les opérateurs relationnels et logiques, et prédit le résultat de cas ordinaires et frontières.
- **Énoncé :** « L’accès est autorisé si le badge est valide et si l’énergie est au moins 50. Prédit les résultats pour `(True, 50)`, `(True, 49)` et `(False, 80)`, puis code la condition. »
- **Action / matériel :** compléter une table de vérité, écrire et exécuter un test; aucun jeu de cartes requis.
- **Référence Python :**
  ```python
  badge_valide = True
  energie = 50
  autorise = badge_valide and energie >= 50
  print(autorise)
  ```
- **Résultat / explication :** cas respectifs `True`, `False`, `False`; `=` affecte, `==` compare, `>=` inclut la borne et `and` exige les deux conditions.
- **Erreur / feedback :** remplacer `and` par `or` → « Le contrat demande les deux conditions. » Utiliser `>` → « À 50, l’énergie est-elle suffisante ? »
- **Transfert :** condition différente avec un `or` ou `not`, préciser un cas où une seule sous-condition est vraie.
- **Autonomie / révision :** écrire une expression booléenne depuis un contrat sans table fournie; reprise différée avec d’autres valeurs et bornes.
- **Cours associé / critère :** `sheet-gate-equals`, `sheet-gate-comparisons`, `sheet-gate-true-false`, `sheet-gate-and/or/not`; les trois valeurs prévues sont exactes.

### E16 — Compter des tours

- **ID / difficulté / prérequis :** `spec-python-counter-16`; application; V02, LOOP01. **Objectif :** LOOP03.
- **Objectif ABCD :** devant une suite de trois événements, l’élève initialise un compteur, l’incrémente une fois par événement et prédit son état final.
- **Énoncé :** « Trois balises sont inspectées. Compte les inspections, sans écrire une addition différente pour chaque balise. »
- **Action / matériel :** tracer les valeurs avant/après chaque tour, puis coder; cartes facultatives seulement si elles représentent explicitement l’état du compteur.
- **Référence Python :**
  ```python
  balises = ["A", "B", "C"]
  inspections = 0
  for balise in balises:
      inspections = inspections + 1
  print(inspections)
  ```
- **Résultat / explication :** sortie `3`; le compteur commence à 0 et augmente une fois à chaque tour.
- **Erreur / feedback :** incrémenter avant la boucle → « L’augmentation doit se produire pour chaque élément. » Initialiser à 1 → « Aucun événement n’a encore été compté. »
- **Transfert :** compter les éléments d’une liste de longueur différente; expliquer le résultat pour une liste vide.
- **Autonomie / révision :** écrire seul une boucle de comptage; rappel différé avec un événement différent.
- **Cours associé / critère :** `sheet-loop-counter`, `sheet-loop-for`; total exact sur les cas 3, 1 et 0.

### E17 — Arrêter une boucle `while`

- **ID / difficulté / prérequis :** `spec-python-while-stop-17`; application; LOG03, V02, CALC02. **Objectifs :** LOOP05–LOOP06.
- **Objectif ABCD :** à partir d’un arrêt formulé comme condition, l’élève choisit `while`, trace la variable et identifie la mise à jour qui garantit la terminaison.
- **Énoncé :** « Un compteur de cycles part de 0 et doit atteindre 3. Affiche sa valeur finale; explique pourquoi la répétition s’arrête. »
- **Action / matériel :** tracer chaque état et repérer le test d’arrêt avant d’exécuter; aucun jeu de cartes nécessaire.
- **Référence Python :**
  ```python
  cycle = 0
  while cycle < 3:
      cycle = cycle + 1
  print(cycle)
  ```
- **Résultat / explication :** `3`; la condition devient fausse après l’incrément à 3.
- **Erreur / feedback :** oublier la mise à jour → « Quelle valeur change dans le bloc pour rapprocher le programme de l’arrêt ? » Utiliser `<= 3` → « Trace aussi le cas où cycle vaut 3. »
- **Transfert :** atteindre un autre seuil en partant d’une valeur fournie; justifier l’arrêt sans lancer une boucle non bornée.
- **Autonomie / révision :** écrire test et mise à jour sans starter; reprise différée avec une condition d’arrêt différente.
- **Cours associé / critère :** `sheet-loop-while`, `sheet-loop-condition`; sortie attendue et terminaison justifiée.

### E18 — Paramètres, portée et essais

- **ID / difficulté / prérequis :** `spec-python-function-tests-18`; application; FUNC01–FUNC02. **Objectifs :** FUNC03–FUNC07 et DBG04.
- **Objectif ABCD :** devant une petite fonction à un paramètre, l’élève relie argument et paramètre, renvoie une valeur, explique sa portée et choisit plusieurs tests pertinents.
- **Énoncé :** « Écris `double(n)` qui renvoie le double de `n`. Teste 4, 0 et -1. Peut-on utiliser le nom local `resultat` en dehors de la fonction ? »
- **Action / matériel :** coder puis exécuter trois appels; aucun jeu de cartes requis.
- **Référence Python :**
  ```python
  def double(n):
      resultat = n * 2
      return resultat

  print(double(4), double(0), double(-1))
  ```
- **Résultat / explication :** `8 0 -2`; `n` est le paramètre, les valeurs des appels sont des arguments; `resultat` est local; `return` transmet une valeur à l’appelant.
- **Erreur / feedback :** remplacer `return` par `print` → « L’affichage seul ne fournit pas de valeur réutilisable à l’appelant. » Ne tester que 4 → « Ajoute un cas qui pourrait révéler une erreur de signe ou de zéro. »
- **Transfert :** fonction différente et jeu de tests qui inclut une frontière pertinente.
- **Autonomie / révision :** créer et tester une fonction neuve, sans cartes/starter; rappel différé sur d’autres entrées.
- **Cours associé / critère :** `sheet-functions-*`; résultat correct pour les trois appels, distinction `print`/`return` et portée expliquée.

### E19 — Lire et faire évoluer une liste

- **ID / difficulté / prérequis :** `spec-python-list-state-19`; application; types et variables. **Objectifs :** COLL01–COLL04.
- **Objectif ABCD :** devant une liste ordonnée, l’élève la crée, lit un index à partir de zéro, distingue `len` du dernier index puis prédit l’état après un ajout.
- **Énoncé :** « Les outils sont `eau`, `carte`. Affiche le premier outil, le nombre d’outils avant ajout, puis la liste après avoir ajouté `radio`. »
- **Action / matériel :** ordonner des éléments et index au tableau facultatif; écrire/exécuter en Python sans que les cartes remplacent la production de code.
- **Référence Python :**
  ```python
  outils = ["eau", "carte"]
  premier = outils[0]
  nombre_avant = len(outils)
  outils.append("radio")
  print(premier, nombre_avant, outils)
  ```
- **Résultat / explication :** `eau 2 ['eau', 'carte', 'radio']`; le premier index est 0, `len` vaut 2 avant l’ajout et `append` conserve l’ordre en ajoutant à la fin.
- **Erreur / feedback :** lire `outils[2]` avant l’ajout → « Combien d’éléments y a-t-il à cet instant ? » Confondre longueur et dernier index → « Le nombre d’éléments n’est pas un index. »
- **Transfert :** modifier une liste de taille et de contenu différents, avec un accès valide.
- **Autonomie / révision :** écrire création, lecture et ajout sans starter; reprise différée sur un nouvel inventaire.
- **Cours associé / critère :** `sheet-collections-create-list`, `sheet-collections-index`, `sheet-collections-len`, `sheet-collections-append`; état exact aux deux moments.

### E20 — Parcourir et rechercher

- **ID / difficulté / prérequis :** `spec-python-list-traverse-20`; application; LOOP01, LOG03. **Objectifs :** COLL05–COLL06.
- **Objectif ABCD :** sur une liste d’objets et une cible, l’élève examine chaque élément, produit un résultat de présence et vérifie cas présent/absent.
- **Énoncé :** « Parcours la liste et indique si `lampe` s’y trouve. La solution doit fonctionner aussi avec une liste qui ne contient pas la cible. »
- **Action / matériel :** tracer les valeurs de `nom` à chaque tour, puis coder; aucun jeu de cartes nécessaire.
- **Référence Python :**
  ```python
  outils = ["eau", "lampe", "carte"]
  cible = "lampe"
  presente = False
  for nom in outils:
      if nom == cible:
          presente = True
  print(presente)
  ```
- **Résultat / explication :** `True` pour la liste fournie; `False` si la cible est remplacée par `"radio"`. La boucle traite chaque élément; le booléen conserve le résultat.
- **Erreur / feedback :** initialiser `presente = True` → « Avant d’examiner la liste, la cible est-elle déjà connue comme présente ? » Comparer la liste entière → « Compare la cible à l’élément courant. »
- **Transfert :** rechercher une autre cible avec une liste de longueur différente, y compris une liste vide.
- **Autonomie / révision :** choisir parcours explicite ou test d’appartenance et justifier; reprise différée sur un autre inventaire.
- **Cours associé / critère :** `sheet-collections-for-list`, `sheet-collections-search`; résultats corrects pour présent, absent et vide.

### E21 — Corriger une indentation et tester

- **ID / difficulté / prérequis :** `spec-python-debug-indent-21`; transfert; IF04, FUNC01. **Objectifs :** DBG02, DBG04.
- **Objectif ABCD :** avec un extrait qui échoue à cause de l’indentation, l’élève localise l’erreur, corrige le bloc, puis vérifie un cas vrai et un cas faux.
- **Énoncé :** « Le programme doit afficher `OK` si l’énergie est au moins 50. Corrige l’erreur, puis teste avec 60 et 40. »
- **Code de départ :**
  ```python
  energie = 60
  if energie >= 50:
  print("OK")
  ```
- **Action / matériel :** lire le message d’erreur, déplacer uniquement la ligne appartenant au bloc et relancer deux valeurs; éditeur Python, pas de cartes.
- **Référence Python :**
  ```python
  energie = 60
  if energie >= 50:
      print("OK")
  ```
- **Résultat / explication :** pour 60, sortie `OK`; pour 40, aucune sortie. Le corps d’un `if` est indenté et le second test vérifie l’autre issue.
- **Erreur / feedback :** modifier le seuil au lieu de l’indentation → « Le seuil répond déjà à la consigne; repère où commence le bloc. » Tester seulement 60 → « Ajoute le cas qui doit laisser le bloc inactif. »
- **Transfert :** corriger une indentation analogue dans une fonction, puis tester deux entrées.
- **Autonomie / révision :** corriger une erreur syntaxique de même famille et choisir ses propres tests; reprise différée sur un autre extrait.
- **Cours associé / critère :** `sheet-gate-indentation`, `sheet-mars-read-errors`, `sheet-mars-test-stepwise`; code exécutable et deux résultats conformes.

## Traçabilité des 53 objectifs

| Famille | Objectifs | Exercices qui fournissent une preuve |
|---|---|---|
| Lecture et affichage | EX01–EX04 | E12; E01 pour écriture/affichage |
| Variables | V01–V04 | E02; E12 |
| Identifiants | V05 | E13 |
| Types | T01–T05 | E03 |
| Calculs | CALC01–CALC02 | E04 |
| Calculs avancés | CALC03–CALC04 | E14 |
| Logique | LOG01–LOG04 | E15; E05 pour usage en branche |
| Conditions | IF01–IF04 | E05; E21 pour indentation et test |
| Boucles bornées | LOOP01–LOOP02 | E06 |
| Compteur / total | LOOP03–LOOP04 | E16 / E07 |
| Boucle conditionnelle | LOOP05–LOOP06 | E17 |
| Fonctions de base | FUNC01–FUNC05 | E08 |
| Paramètres, portée, tests | FUNC03–FUNC07 | E18 |
| Listes : état | COLL01–COLL04 | E19 |
| Listes : parcours/recherche | COLL05–COLL06 | E20; E09 |
| Débogage | DBG01–DBG04 | E10, E18, E21 |
| Intégration | INT01–INT04 | E11 |

La [matrice de couverture détaillée](./15-competency-coverage-matrix.md) associe chaque objectif individuel aux preuves de reconnaissance, manipulation, compréhension, transfert, autonomie et consolidation. La couverture proposée ne signifie pas que les activités sont implémentées ni que la maîtrise a été observée chez des élèves.
