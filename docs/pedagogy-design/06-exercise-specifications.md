# Spécifications d’exercices proposées

**Statut :** prototypes textuels de conception à valider humainement. Ces fiches ne sont ni développées, ni approuvées, ni associées à des identifiants de production. Elles n’autorisent pas la création de nouveaux laboratoires.

Les exercices sont choisis pour couvrir des preuves complémentaires et les lacunes documentées. Le texte entre guillemets est une proposition de consigne affichée à l’élève.

## EX-01 — Afficher un signal

- **ID proposé :** `spec-python-output-01` · **Module :** Lire et afficher · **Difficulté :** débutant · **Prérequis :** EX01–EX02.
- **Objectif ABCD :** un débutant, devant une consigne courte et sans solution, écrit et exécute un appel `print()`; la sortie contient exactement le texte demandé.
- **Bloom :** appliquer.
- **Énoncé :** « PIX doit afficher le message `Signal prêt`. Écris l’instruction Python et exécute-la. »
- **Action :** écrire une seule instruction dans l’éditeur.
- **Matériel :** éditeur texte; aucun jeu de cartes. La consigne ne donne pas la syntaxe.
- **Solution visuelle :** non applicable; l’ordre d’une instruction tient sur une ligne.
- **Python attendu :** `print("Signal prêt")`
- **Résultat :** sortie console exacte `Signal prêt`; aucune variable requise.
- **Explication :** `print()` affiche la valeur placée entre parenthèses; les guillemets font de `Signal prêt` un texte.
- **Erreur et feedback :** `Print(...)` → « Python distingue les majuscules et les minuscules. Écris `print` en minuscules. » Texte sans guillemets → « Sans guillemets, Python cherche un nom. Ici, PIX doit afficher du texte. »
- **Transfert :** afficher un autre message choisi dans une nouvelle situation, sans réutiliser les mots de l’exemple.
- **Autonomie :** l’élève rédige puis exécute l’instruction sans cartes, starter ni indice.
- **Révision différée :** après 3–7 jours, afficher une valeur de variable dans une nouvelle consigne; ne pas répéter le même texte.
- **Cours associé :** `sheet-pix-print`, `sheet-pix-text-quotes`.
- **Critère :** texte strictement identique dans la console et aucune erreur de syntaxe. Le succès ne vaut que pour cette tâche.

## EX-02 — Remplacer une valeur

- **ID proposé :** `spec-python-assignment-02` · **Module :** Nommer et mémoriser · **Difficulté :** guidée puis transfert · **Prérequis :** EX-01, V01–V03.
- **Objectif ABCD :** avec cartes nom/affectation/valeur puis un nouveau nom, l’élève construit deux affectations successives, prédit la valeur actuelle et la vérifie; il écrit ensuite une affectation sans cartes.
- **Bloom :** comprendre, puis appliquer.
- **Énoncé :** « PIX reçoit 80 unités, puis en reçoit 50. Avant de lancer le programme, quelle valeur affichera son énergie ? »
- **Action :** assembler les trois instructions et choisir la valeur qui sera affichée.
- **Matériel :** cartes `variable`, `assignment`, `value`, `action`; rangée horizontale pour l’expression, lignes verticales pour le programme; `print` n’est introduit qu’à cette étape.
- **Solution visuelle :** `energie = 80` / `energie = 50` / `print(energie)`.
- **Python attendu :**
  ```python
  energie = 80
  energie = 50
  print(energie)
  ```
- **Résultat :** mémoire finale `energie: 50`; console `50`; la première valeur est présentée comme valeur précédente, non comme second nom.
- **Explication :** Python exécute les lignes dans l’ordre; la seconde affectation remplace la valeur associée au nom.
- **Erreur et feedback :** placer `energie = 50` après `print` → « La valeur est affichée avant son remplacement. Déplace la nouvelle affectation au-dessus de `print`. » Choisir `80` → « Relis les deux affectations dans l’ordre : quelle valeur est la plus récente ? »
- **Transfert :** même structure avec `carburant`, puis `carburant = 60`; pas de répétition des valeurs de l’exemple.
- **Autonomie :** écrire `niveau = 3` sans cartes ni indice.
- **Révision différée :** dans une situation d’inventaire différente, écrire puis expliquer deux affectations et prédire l’affichage.
- **Cours associé :** `sheet-pix-create-variable`, `sheet-pix-assignment`, `sheet-pix-assignment-display`; Laboratoire Variables existant.
- **Critère :** ordre des lignes correct, mémoire finale et sortie conformes; réussite avec cartes séparée de la tâche autonome.

## EX-03 — Convertir un texte numérique

- **ID proposé :** `spec-python-types-03` · **Module :** Choisir le type · **Difficulté :** application · **Prérequis :** V02, T01–T04, CALC02.
- **Objectif ABCD :** avec une chaîne numérique déclarée, l’élève convertit la valeur avant l’addition et produit le résultat numérique demandé.
- **Bloom :** appliquer.
- **Énoncé :** « Le panneau reçoit `"15"` sous forme de texte. PIX doit afficher le nombre de jours après en avoir ajouté 1. »
- **Action :** convertir la valeur, calculer, afficher.
- **Matériel :** éditeur; valeurs `age_texte = "15"` et nombre à ajouter `1` fournis.
- **Solution visuelle :** étape 1 nommer la conversion; étape 2 additionner la valeur convertie; étape 3 afficher le résultat.
- **Python attendu :**
  ```python
  age_texte = "15"
  age = int(age_texte)
  prochain_age = age + 1
  print(prochain_age)
  ```
- **Résultat :** `age_texte` est `str`; `age` est `int`; sortie `16`.
- **Explication :** les chiffres entre guillemets restent du texte; `int()` convertit ce texte numérique valide en entier avant l’addition.
- **Erreur et feedback :** `age_texte + 1` → « Ici, tu ajoutes un nombre à du texte. Convertis d’abord le texte numérique. » Conversion autour de la sortie entière → « Vérifie le type attendu par le calcul. »
- **Transfert :** lire un nombre de pièces sous forme de texte dans un contexte de stock.
- **Autonomie :** transformer `"24"` en entier, soustraire 4 et afficher 20 sans starter.
- **Révision différée :** distinguer une chaîne contenant des chiffres d’une valeur numérique dans un exercice inédit.
- **Cours associé :** `sheet-pix-str-type`, `sheet-pix-int-float`, `sheet-pix-conversions`.
- **Critère :** sortie 16 et variable de calcul de type entier; refuser les entrées invalides seulement si leur traitement a été enseigné.

## EX-04 — Calculer une durée

- **ID proposé :** `spec-python-expression-04` · **Module :** Calculer · **Difficulté :** application · **Prérequis :** V02, T01, CALC01–CALC02.
- **Objectif ABCD :** avec deux variables et un modèle écrit en langage courant, l’élève forme une expression réutilisant ces variables et obtient la durée totale.
- **Bloom :** appliquer.
- **Énoncé :** « Le trajet dure 2 heures et 15 minutes. Calcule sa durée totale en minutes, puis affiche-la. »
- **Action :** créer une variable résultat avec une expression, puis l’afficher.
- **Matériel :** variables préremplies `heures = 2`, `minutes_reste = 15`; un champ de code.
- **Solution visuelle :** expression horizontale `heures * 60 + minutes_reste`, puis une instruction d’affichage verticale.
- **Python attendu :**
  ```python
  heures = 2
  minutes_reste = 15
  duree_minutes = heures * 60 + minutes_reste
  print(duree_minutes)
  ```
- **Résultat :** `duree_minutes == 135`; console `135`.
- **Explication :** convertir d’abord les heures en minutes puis ajouter les minutes restantes.
- **Erreur et feedback :** additionner `2 + 15` → « Les unités ne sont pas les mêmes. Convertis les heures en minutes avant d’ajouter. » Ajouter des guillemets → « Le résultat demandé est un nombre, pas un texte. »
- **Transfert :** calculer une durée à partir d’un autre couple heures/minutes.
- **Autonomie :** traduire une consigne similaire avec de nouvelles valeurs, sans l’expression affichée.
- **Révision différée :** appliquer une formule à une autre grandeur avec des unités explicites.
- **Cours associé :** `sheet-pix-basic-operators`, `sheet-math-speed-distance-time`.
- **Critère :** résultat exact pour les valeurs fournies et réutilisation des variables, pas une constante saisie directement.

## EX-05 — Choisir les deux issues

- **ID proposé :** `spec-python-conditions-05` · **Module :** Choisir une action · **Difficulté :** transfert guidé · **Prérequis :** LOG01–LOG04, IF01–IF04.
- **Objectif ABCD :** avec deux valeurs fournies par le scénario, l’élève écrit un `if/else` et prédit les deux issues; le programme réussit les cas badge valide/énergie suffisante et badge invalide ou énergie trop basse.
- **Bloom :** appliquer et analyser.
- **Énoncé :** « Un sas s’ouvre seulement si le badge est valide et si l’énergie atteint 50. Prépare une réponse pour l’ouverture et une pour l’attente. »
- **Action :** compléter le bloc conditionnel; exécuter deux scénarios distincts.
- **Matériel :** cartes `if`, `else`, `and`, comparaison `>=`, valeurs booléennes et numériques, ponctuation; instructions verticales avec indentation.
- **Solution visuelle :** test `badge_valide and energie >= 50`; affectation `acces = "ouvert"` dans le premier bloc, `"attente"` dans `else`.
- **Python attendu :**
  ```python
  if badge_valide and energie >= 50:
      acces = "ouvert"
  else:
      acces = "attente"
  ```
- **Résultat :** `(True, 70) → "ouvert"`; `(False, 70) → "attente"`; `(True, 40) → "attente"`.
- **Explication :** `and` exige que les deux tests soient vrais; `else` couvre les cas restants.
- **Erreur et feedback :** mettre `or` → « Le sas exige les deux conditions. Vérifie le sens de “et”. » Oublier l’indentation → « Cette instruction doit appartenir au bloc ouvert par les deux-points. »
- **Transfert :** décision d’autorisation dans une autre histoire, avec un seuil différent.
- **Autonomie :** écrire seul une condition à deux issues et tester chaque branche.
- **Révision différée :** ajouter une troisième situation à une chaîne `if/elif/else`, une fois cette notion enseignée.
- **Cours associé :** `sheet-gate-equals`, `sheet-gate-comparisons`, `sheet-gate-and`, `sheet-gate-if-else`, `sheet-gate-indentation`.
- **Critère :** les trois scénarios donnent les valeurs annoncées; les deux branches s’exécutent; code correctement indenté.

## EX-06 — Afficher une suite bornée

- **ID proposé :** `spec-python-for-range-06` · **Module :** Répéter avec contrôle · **Difficulté :** guidée puis autonome · **Prérequis :** V02, EX02, LOOP01–LOOP02.
- **Objectif ABCD :** à partir d’une séquence demandée, l’élève choisit une boucle `for` et `range()` qui produit exactement les étapes incluses.
- **Bloom :** appliquer.
- **Énoncé :** « PIX doit afficher les étapes 1, 2 et 3, chacune sur une ligne. Écris la boucle et prédis la dernière étape avant de lancer. »
- **Action :** construire ou écrire `for etape in range(...)`, prévoir puis vérifier les trois lignes.
- **Matériel :** cartes `for`, variable, `in`, `range`, valeurs début/fin, deux-points et instruction indentée; rangées verticales.
- **Solution visuelle :** `for etape in range(1, 4):` au-dessus de `print(etape)` indenté.
- **Python attendu :**
  ```python
  for etape in range(1, 4):
      print(etape)
  ```
- **Résultat :** sortie exacte `1`, `2`, `3`, sans `4`.
- **Explication :** la borne finale de `range` est exclue; la valeur de début est incluse.
- **Erreur et feedback :** `range(1, 3)` → « La borne 3 n’est pas produite. Quelle borne finale faut-il écrire pour afficher 3 ? »
- **Transfert :** afficher de 4 à 6 dans un contexte d’étapes différent.
- **Autonomie :** écrire une boucle pour une nouvelle plage sans recevoir les nombres de la solution.
- **Révision différée :** prédire et écrire une plage qui commence ailleurs qu’à zéro.
- **Cours associé :** `sheet-loop-for`, `sheet-loop-range`, `sheet-loop-range-start-end`, `sheet-loop-off-by-one`.
- **Critère :** exactement trois lignes demandées; ce critère évalue la tâche, tandis que le transfert vérifie la compréhension des bornes.

## EX-07 — Additionner des mesures

- **ID proposé :** `spec-python-accumulator-07` · **Module :** Répéter avec contrôle · **Difficulté :** application · **Prérequis :** variables, CALC02, LOOP01, COLL01.
- **Objectif ABCD :** à partir de listes de durées différentes, l’élève initialise un accumulateur, ajoute chaque mesure et produit une somme correcte.
- **Bloom :** appliquer.
- **Énoncé :** « La liste `durees` contient les durées des étapes. Calcule `total` sans écrire une addition différente pour chaque étape. »
- **Action :** compléter la boucle puis expliquer pourquoi le total commence à zéro.
- **Matériel :** starter `durees = [4, 6, 3]`, `total = 0`; cartes `for`, valeur courante, `+=`, nombre et indentation.
- **Solution visuelle :** initialisation `total = 0`, boucle sur `durees`, puis `total = total + duree` dans le bloc.
- **Python attendu :**
  ```python
  durees = [4, 6, 3]
  total = 0
  for duree in durees:
      total = total + duree
  print(total)
  ```
- **Résultat :** `total == 13`; les variantes de test comprennent `[2, 5]` et `[]` si la consigne annonce une liste vide possible.
- **Explication :** le total est mis à jour à chaque tour; zéro ne change pas la somme de départ.
- **Erreur et feedback :** total initialisé à 1 → « Le total doit commencer à la valeur qui ne change pas une somme. » Addition hors de la boucle → « Cette ligne doit s’exécuter pour chaque durée. »
- **Transfert :** totaliser des nombres d’objets dans un autre contexte.
- **Autonomie :** construire un accumulateur à partir d’une liste nouvelle, sans carte.
- **Révision différée :** traiter une autre série avec un nombre d’éléments différent.
- **Cours associé :** `sheet-loop-accumulator`, `sheet-collections-for-list`, `sheet-collections-create-list`.
- **Critère :** bonne somme sur plusieurs entrées; une constante ou une addition écrite pour la seule liste fournie ne constitue pas un transfert.

## EX-08 — Renvoyer un résultat calculé

- **ID proposé :** `spec-python-function-08` · **Module :** Réutiliser avec une fonction · **Difficulté :** application · **Prérequis :** V02, CALC02, FUNC01–FUNC05.
- **Objectif ABCD :** sans cartes, l’élève définit une fonction à deux paramètres qui calcule et renvoie des minutes, puis vérifie des entrées différentes.
- **Bloom :** appliquer.
- **Énoncé :** « Crée `duree_totale(heures, minutes)` pour obtenir une durée en minutes. Le résultat doit pouvoir être stocké et réutilisé. »
- **Action :** écrire, appeler et vérifier la fonction sur deux cas.
- **Matériel :** éditeur et signature partiellement donnée dans la première tentative; aucun starter pour le transfert.
- **Solution visuelle :** Entrées `heures`, `minutes` → calcul `heures * 60 + minutes` → `return`; l’appel et l’affichage restent séparés.
- **Python attendu :**
  ```python
  def duree_totale(heures, minutes):
      return heures * 60 + minutes

  print(duree_totale(2, 15))
  ```
- **Résultat :** appels de validation `duree_totale(2, 15) == 135` et `duree_totale(0, 45) == 45`.
- **Explication :** le paramètre est un nom dans la définition; l’argument est la valeur fournie à l’appel; `return` transmet le résultat.
- **Erreur et feedback :** remplacer `return` par `print` → « La fonction doit fournir une valeur réutilisable, pas seulement l’afficher. » Mauvais paramètre → « Vérifie le nom utilisé dans la formule et celui de la signature. »
- **Transfert :** fonction de conversion dans un contexte neuf, avec nouvelles unités explicitement enseignées.
- **Autonomie :** écrire et tester une fonction semblable sans signature partielle.
- **Révision différée :** créer une fonction avec un paramètre différent et deux cas de test, dont une valeur frontière.
- **Cours associé :** `sheet-functions-def`, `sheet-functions-parameters`, `sheet-functions-arguments`, `sheet-functions-return`, `sheet-functions-print-return`.
- **Critère :** les deux appels renvoient les valeurs attendues; l’appelant peut stocker le résultat.

## EX-09 — Chercher une valeur

- **ID proposé :** `spec-python-list-search-09` · **Module :** Traiter une collection · **Difficulté :** application · **Prérequis :** COLL01, LOG03.
- **Objectif ABCD :** à partir d’une liste et d’une valeur cible, l’élève vérifie correctement la présence ou l’absence de cette valeur.
- **Bloom :** appliquer.
- **Énoncé :** « Vérifie si `oxygene` se trouve dans la liste des réserves. Donne une réponse `True` ou `False`. »
- **Action :** créer `present` puis changer la cible et prévoir le résultat.
- **Matériel :** `reserves = ["eau", "oxygene", "carte"]`; éditeur sans cartes.
- **Solution visuelle :** expression horizontale `cible in reserves` affectée à `present`.
- **Python attendu :**
  ```python
  reserves = ["eau", "oxygene", "carte"]
  cible = "oxygene"
  present = cible in reserves
  ```
- **Résultat :** `present is True`; avec `cible = "batterie"`, `False`.
- **Explication :** `in` teste l’appartenance; il ne modifie pas la liste.
- **Erreur et feedback :** tester `reserves[1] == cible` uniquement → « Cette vérification ne porte que sur une position. La cible peut se trouver ailleurs. » Guillemets autour du nom de la liste → « Tu compares ici une chaîne, pas la variable liste. »
- **Transfert :** rechercher une couleur ou un objet dans une autre liste.
- **Autonomie :** écrire l’expression dans un nouvel exemple et tester présence et absence.
- **Révision différée :** recherche d’un nom différent dans une liste d’équipage.
- **Cours associé :** `sheet-collections-search`, `sheet-collections-create-list`, `sheet-collections-for-list`.
- **Critère :** le résultat varie correctement entre valeur présente et absente.

## EX-10 — Corriger un nom mal écrit

- **ID proposé :** `spec-python-debug-name-10` · **Module :** Déboguer et vérifier · **Difficulté :** transfert · **Prérequis :** EX02, V01–V03, DBG01 et DBG03.
- **Objectif ABCD :** devant un `NameError` dans un code court, l’élève localise l’usage du nom différent, corrige une seule chose et relance.
- **Bloom :** analyser et appliquer.
- **Énoncé :** « PIX ne peut pas afficher son énergie. Lis l’erreur, repère la différence de nom et corrige le programme. »
- **Action :** dire d’abord l’hypothèse, modifier le nom fautif, exécuter puis vérifier la sortie.
- **Matériel :** éditeur avec code; pas de liste de corrections ni de surlignage automatique synchronisé.
- **Solution visuelle :** `energie` et `energi` présentés en lignes distinctes; l’erreur et la ligne sont consultables.
- **Python attendu :**
  ```python
  energie = 60
  print(energie)
  ```
- **Résultat :** sortie `60`; aucune exception.
- **Explication :** Python cherche un nom exact; `energi` n’est pas le nom défini `energie`.
- **Erreur et feedback :** modifier l’affectation en `energi = 60` sans changer `print` → « Les deux noms correspondent maintenant, mais vérifie si le nom demandé est conservé. »
- **Transfert :** réparer une faute de nom dans une liste ou un paramètre après enseignement correspondant.
- **Autonomie :** lire un message de type `NameError`, formuler une hypothèse et tester une correction.
- **Révision différée :** nouveau code avec deux noms proches; la cause n’est pas montrée.
- **Cours associé :** `sheet-pix-common-errors`, `sheet-mars-read-errors`, `sheet-mars-debugging`.
- **Critère :** hypothèse cohérente, correction minimale et exécution réussie; ne pas évaluer la rapidité.

## EX-11 — Compter les mesures au-dessus d’un seuil

- **ID proposé :** `spec-python-capstone-11` · **Module :** Construire un programme · **Difficulté :** autonomie / synthèse · **Prérequis :** variables, comparaison, `if`, `for`, listes, fonctions, `return`, tests.
- **Objectif ABCD :** sans cartes ni solution, l’élève écrit et teste une fonction qui combine une liste, une boucle, une décision et un accumulateur.
- **Bloom :** créer et évaluer.
- **Énoncé :** « Crée `compter_alertes(niveaux, seuil)`. La fonction renvoie le nombre de mesures au moins égales au seuil. »
- **Action :** décomposer les données, le test, le compteur et le résultat; coder; exécuter au moins deux cas.
- **Matériel :** éditeur vierge; exemples de formats d’entrée connus, sans solution d’exercice visible.
- **Solution visuelle :** plan en quatre étapes; pas de Parsons imposé. L’élève peut demander un indice de décomposition, pas les lignes finales.
- **Python attendu :**
  ```python
  def compter_alertes(niveaux, seuil):
      nombre = 0
      for niveau in niveaux:
          if niveau >= seuil:
              nombre = nombre + 1
      return nombre
  ```
- **Résultat :** `compter_alertes([2, 5, 7], 5) == 2`; `compter_alertes([], 5) == 0`.
- **Explication :** la fonction parcourt chaque valeur, augmente le compteur uniquement lorsque le test est vrai, puis renvoie le total.
- **Erreur et feedback :** incrémenter à chaque tour → « Le compteur doit changer seulement pour les niveaux qui atteignent le seuil. » `print` au lieu de `return` → « Le résultat doit être transmis à l’appelant. »
- **Transfert :** compter les colis dépassant une masse limite, avec autres noms, valeurs et limite.
- **Autonomie :** solution entièrement rédigée par l’élève; comparer à une version de contexte inédit lors d’une activité différée.
- **Révision différée :** autre fonction de comptage avec un seuil et un cas vide, 3–7 jours plus tard si l’outil de planification le permet.
- **Cours associé :** `sheet-mars-decompose`, `sheet-mars-loops`, `sheet-mars-functions`, `sheet-collections-for-list`, fiches de conditions et accumulateur.
- **Critère :** résultats corrects sur les cas normal et vide; toutes les valeurs sont examinées; le retour est réutilisable. Une seule réussite ne vaut pas consolidation.

## Contrôle éditorial avant validation humaine

- Chaque exercice contient un seul objectif principal et un verbe observable.
- Le cours associé introduit les prérequis, mais ne donne pas directement la solution finale.
- Les critères mesurent le concept annoncé; lorsqu’un exercice impose une méthode, les scénarios vérifient que cette méthode généralise.
- Les distracteurs sont des erreurs crédibles, sans piège ni double négation.
- Les feedbacks expliquent une cause et une prochaine action sans dévoiler d’emblée la solution d’un défi autonome.
- Le contexte, les noms et les valeurs changent réellement au transfert.
- Les résultats, erreurs, focus clavier et consignes sont évalués avec des personnes, pas seulement par les tests du moteur Python.
