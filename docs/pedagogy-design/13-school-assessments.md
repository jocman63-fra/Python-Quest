# Évaluations et contrôles scolaires proposés

**Statut :** sujets originaux de conception, à valider avec un enseignant; ils ne prétendent pas reproduire un sujet officiel ni un examen d’établissement. Le plan conserve les 53 objectifs et les 11 modules. Aucun examen n’est déployé.

## Conditions communes proposées

- **Mini-évaluations :** 11 sujets de 5–10 minutes, un après chaque module. Elles renseignent un profil par compétence, sans note sommative obligatoire ni verrouillage du parcours.
- **Contrôles de chapitre :** 7 domaines, deux versions A/B par domaine (14 sujets au total), 15–25 minutes par version. A et B sont des formes parallèles conçues pour échantillonner les mêmes objectifs et le même niveau de tâche; leur équivalence n’a pas été mesurée.
- **Contrôles blancs :** 3 sujets de synthèse originaux, 30–45 minutes chacun, barème /20. Pas de cartes, starter, indice, corrigé, aide de l’enseignant sur le contenu ni accès Internet.
- **Environnement de référence :** éditeur Python local standard, sans bibliothèques externes ni Internet; l’élève peut exécuter son code. Un enseignant devra confirmer qu’il correspond aux conditions réelles de la classe. Si le contrôle est papier seulement, les consignes devront être adaptées et la preuve d’exécution ne pourra pas être revendiquée.
- Les noms de variables, formulations et histoires changent entre les formes; une simple substitution de nombres ne suffit pas à démontrer le transfert.
- Les seuils de temps sont des cibles de conception; faire une passation chronométrée avant usage. Prévoir les aménagements scolaires sans modifier la compétence évaluée.

## Minis-évaluations

Chaque mini-évaluation demande de prédire avant l’exécution lorsque cela s’applique. Le corrigé et le barème analytique se trouvent dans [14 — Corrigés et barèmes](./14-assessment-answer-keys.md).

### MINI-01 — Lire et afficher (6 min)

**Objectifs :** EX01–EX04. **Sujet :**

1. Dans `# départ`, `print("A")`, `print("B")`, identifie la ligne non exécutée et donne l’ordre des sorties.
2. Écris une instruction qui affiche exactement `Mission prête`.

### MINI-02 — Nommer et mémoriser (6 min)

**Objectifs :** V01–V05. **Sujet :**

1. Pour `reserve = 8` puis `reserve = reserve + 2`, indique le nom et la valeur finale.
2. Choisis lequel est valide parmi `niveau_2`, `2niveau`, `niveau 2`; utilise-le dans une affectation à 3 et affiche la valeur.

### MINI-03 — Choisir le type (7 min)

**Objectifs :** T01–T05. **Sujet :**

1. Classe `4`, `4.5`, `"4"` et `False` comme entier, flottant, chaîne ou booléen.
2. `quantite_texte = "12"`; écris le code qui convertit cette valeur en entier, ajoute 1 et affiche le résultat.

### MINI-04 — Calculer (7 min)

**Objectifs :** CALC01–CALC04. **Sujet :**

1. Pour `boites = 17` et `taille = 5`, écris les expressions du nombre de boîtes complètes et du reste.
2. Prédis `2**3 + 3*2`, indique l’ordre des opérations et écris une expression Python qui affiche le résultat.

### MINI-05 — Comparer (7 min)

**Objectifs :** LOG01–LOG04. **Sujet :**

1. Avec `points = 10`, indique lequel affecte et lequel compare : `points = 10`; `points == 10`.
2. Pour `badge = True` et `charge = 50`, prédis `badge and charge >= 50`; explique le résultat à 49 puis à 50.

### MINI-06 — Choisir une action (8 min)

**Objectifs :** IF01–IF04. **Sujet :**

1. Complète un `if/else` qui affiche `OK` si `charge >= 50`, sinon `Attendre`.
2. Donne la sortie pour 50 et pour 49; vérifie l’indentation dans ton code.

### MINI-07 — Répéter avec contrôle (9 min)

**Objectifs :** LOOP01–LOOP06. **Sujet :**

1. Écris une boucle qui affiche les nombres 2, 3 et 4 avec `range`.
2. Écris une boucle qui compte les tours d’une liste `["A", "B", "C"]`.
3. Explique pourquoi `cycle = cycle + 1` est nécessaire dans `while cycle < 3`.

### MINI-08 — Réutiliser avec une fonction (9 min)

**Objectifs :** FUNC01–FUNC07. **Sujet :**

1. Écris `double(n)` qui renvoie `n * 2`, puis appelle la fonction avec 4 et 0.
2. Dans `double(4)`, identifie le paramètre et l’argument. Explique la différence entre `return` et `print`.
3. Propose un troisième test pertinent et son résultat attendu.

### MINI-09 — Traiter une collection (9 min)

**Objectifs :** COLL01–COLL06. **Sujet :**

1. Pour `outils = ["eau", "carte"]`, indique `outils[0]` et `len(outils)`.
2. Ajoute `"radio"` à la fin.
3. Écris un parcours qui indique si `"radio"` est présent; pense aussi au cas absent.

### MINI-10 — Déboguer et vérifier (8 min)

**Objectifs :** DBG01–DBG04. **Sujet :**

```python
charge = 60
if charge >= 50:
print("OK")
```

1. Nomme une cause probable de l’erreur avant de corriger le code.
2. Corrige-le et choisis deux valeurs de test pour vérifier l’action et l’absence d’action.
3. Indique un cas normal et un cas limite pertinents.

### MINI-11 — Construire un programme (10 min)

**Objectifs :** INT01–INT04. **Sujet :**

« `mesures` contient des entiers. Décompose la tâche, puis écris un programme qui compte combien de mesures sont au moins 10, affiche ce nombre et propose deux tests, dont un sans résultat positif. »

Le code doit utiliser une boucle et une condition; aucune fonction ou structure non enseignée n’est requise.

## Contrôles de chapitre — versions parallèles

**Conditions par sujet :** 15–25 min; /20; éditeur local décrit plus haut; aucun jeu de cartes ni indice. La répartition des points et les solutions figurent dans 14. Les paires A/B visent les mêmes compétences, mais nécessitent une revue de difficulté avant toute utilisation parallèle.

### CH1 — Premières instructions, variables et types

**CH1-A (18 min).** Objectifs : EX01–04, V01–V05, T01–T04.

1. Prédit les lignes affichées par `# départ`, `badge = "bleu"`, `print(badge)`, `badge = "vert"`, `print(badge)`; distingue commentaire, nom et valeur.
2. Écris un programme qui mémorise 12 dans un identifiant valide représentant des essais, le remplace par 15, puis affiche la valeur finale.
3. Classe `15`, `15.5`, `"15"` et `True`; explique lequel représente une mesure décimale et lequel un état.

**CH1-B (18 min).** Objectifs : identiques à CH1-A.

1. Prédit les sorties de `# inventaire`, `stock = 4`, `print(stock)`, `stock = 7`, `print(stock)`; indique quelles lignes s’exécutent.
2. Écris un programme qui mémorise 20 dans un identifiant valide représentant des pièces, le remplace par 18, puis affiche la valeur finale.
3. Classe `18`, `18.25`, `"18"` et `False`; explique lequel représente une quantité entière et lequel un état.

### CH2 — Calculer

**CH2-A (18 min).** Objectifs : CALC01–CALC04.

1. Avec `minutes = 135`, écris une expression qui donne les heures entières et une autre qui donne les minutes restantes après des groupes de 60; indique les valeurs.
2. Écris le code qui calcule et affiche `2**3 + 4*2`; montre les résultats intermédiaires.
3. La formule d’une distance est vitesse × durée. Avec vitesse 6 et durée 7, crée les variables, calcule la distance et affiche-la.

**CH2-B (18 min).** Objectifs : identiques à CH2-A.

1. Avec `objets = 26` et `taille = 4`, écris les expressions du nombre de groupes complets et du reste; indique les valeurs.
2. Écris le code qui calcule et affiche `3**2 + 5*2`; montre les résultats intermédiaires.
3. Une quantité totale est `paquets * objets_par_paquet`. Avec 5 paquets de 8, crée les variables, calcule puis affiche le total.

### CH3 — Comparaisons et conditions

**CH3-A (20 min).** Objectifs : LOG01–LOG04, IF01–IF04.

1. Pour `score = 10`, distingue l’affectation du test d’égalité; prédis `score >= 10` et `score > 10`.
2. Écris un `if/else` qui affiche `Accès` si `badge_valide` est vrai et `charge` au moins 50, sinon `Attente`. Teste `(True, 50)` et `(False, 80)`.
3. Complète un `if/elif/else` : `"bas"` si `score < 40`, `"moyen"` si `score < 70`, sinon `"haut"`. Teste 39, 40, 69 et 70.

**CH3-B (20 min).** Objectifs : identiques à CH3-A.

1. Pour `stock = 8`, distingue l’affectation du test d’égalité; prédis `stock <= 8` et `stock < 8`.
2. Écris un `if/else` qui affiche `Prêt` si `carte_ok` est vrai et `batterie` au moins 30, sinon `Recharge`. Teste `(True, 30)` et `(True, 29)`.
3. Complète un `if/elif/else` : `"court"` si `temps < 15`, `"normal"` si `temps < 30`, sinon `"long"`. Teste 14, 15, 29 et 30.

### CH4 — Boucles

**CH4-A (20 min).** Objectifs : LOOP01–LOOP06.

1. Écris une boucle qui affiche 3, 4 et 5 une fois chacun.
2. Calcule le total de `[2, 5, 1]` avec un accumulateur, puis vérifie aussi `[4]`.
3. Écris une boucle `while` qui part de 1 et augmente jusqu’à 4; explique la condition d’arrêt et la mise à jour.

**CH4-B (20 min).** Objectifs : identiques à CH4-A.

1. Écris une boucle qui affiche 6, 7 et 8 une fois chacun.
2. Calcule le total de `[3, 3, 2]` avec un accumulateur, puis vérifie aussi `[5]`.
3. Écris une boucle `while` qui part de 2 et augmente jusqu’à 5; explique la condition d’arrêt et la mise à jour.

### CH5 — Fonctions

**CH5-A (20 min).** Objectifs : FUNC01–FUNC07.

1. Dans `def carre(n): return n*n`, indique le paramètre; dans `carre(4)`, indique l’argument et la valeur renvoyée.
2. Écris `perimetre(cote)` qui renvoie quatre fois le côté, puis appelle-la avec 3 et stocke la valeur renvoyée.
3. Donne trois tests de la fonction, dont un test de zéro; explique pourquoi une sortie `print` seule ne permet pas de réutiliser le résultat.

**CH5-B (20 min).** Objectifs : identiques à CH5-A.

1. Dans `def triple(nombre): return nombre*3`, indique le paramètre; dans `triple(5)`, indique l’argument et la valeur renvoyée.
2. Écris `duree_minutes(heures, minutes)` qui renvoie le nombre total de minutes; appelle-la avec 2 et 10 et stocke le résultat.
3. Donne trois tests de la fonction, dont un cas à zéro heure; explique ce qui est local à la fonction.

### CH6 — Listes

**CH6-A (20 min).** Objectifs : COLL01–COLL06.

1. Crée `outils = ["eau", "carte", "radio"]`; donne le premier élément, la longueur et un index valide du dernier élément.
2. Ajoute `"lampe"`; indique la nouvelle longueur et l’ordre final.
3. Parcours la liste et écris un résultat vrai/faux qui indique si `"radio"` est présent. Vérifie aussi une cible absente.

**CH6-B (20 min).** Objectifs : identiques à CH6-A.

1. Crée `fruits = ["poire", "pomme", "kiwi"]`; donne le premier élément, la longueur et un index valide du dernier élément.
2. Ajoute `"prune"`; indique la nouvelle longueur et l’ordre final.
3. Parcours la liste et écris un résultat vrai/faux qui indique si `"kiwi"` est présent. Vérifie aussi une cible absente.

### CH7 — Déboguer et intégrer

**CH7-A (22 min).** Objectifs : DBG01–DBG04, INT01–INT04.

1. Explique l’erreur probable et corrige :
   ```python
   niveau = 3
   if niveau >= 3:
   print("OK")
   ```
2. Décompose puis code une solution qui compte les valeurs au moins 10 dans `[4, 10, 12]`; utilise une boucle et une condition.
3. Propose deux tests pour vérifier la solution, dont un qui donne zéro valeur admissible; explique ce qu’ils contrôlent.

**CH7-B (22 min).** Objectifs : identiques à CH7-A.

1. Explique l’erreur probable et corrige :
   ```python
   essais = 2
   if essais == 2:
   print("Exact")
   ```
2. Décompose puis code une solution qui compte les nombres pairs dans `[3, 4, 8]`; utilise une boucle et une condition.
3. Propose deux tests, dont une liste sans nombre pair; explique ce qu’ils contrôlent.

## Contrôles blancs de synthèse

Chaque sujet dure 30–45 minutes, vaut /20 et se fait sans cartes, starter, indices, notes ni Internet. Les élèves peuvent exécuter leur code dans l’environnement local. Les corrigés, critères et règles de crédit partiel sont dans 14.

### BLANC-01 — Messages, décisions et répétitions (35 min, /20)

1. **Lecture / variables (4 pts).** Prédit la sortie et explique la dernière valeur :
   ```python
   signal = "vert"
   print(signal)
   signal = "rouge"
   print(signal)
   ```
2. **Calcul (4 pts).** Pour 23 balises en groupes de 5, calcule groupes complets et reste avec `//` et `%`; affiche les résultats.
3. **Décision (5 pts).** Écris un programme qui affiche `Autorisé` si `badge` est vrai et `charge >= 40`, sinon `Refusé`. Teste `(True, 40)` et `(False, 80)`.
4. **Boucle et total (7 pts).** Pour `durees = [4, 6, 3]`, calcule le total par accumulation dans une boucle; teste une autre liste et explique l’initialisation.

### BLANC-02 — Fonctions, listes et tests (40 min, /20)

1. **Liste (5 pts).** Crée une liste de trois outils, affiche le premier, ajoute un quatrième, puis affiche sa longueur et son état final.
2. **Fonction (6 pts).** Écris `double(n)` qui renvoie le double; stocke le résultat de `double(7)` et affiche-le.
3. **Parcours/recherche (5 pts).** Sur une liste, écris un programme qui indique si `"carte"` est présente; teste un cas présent et un cas absent.
4. **Vérification (4 pts).** Propose deux tests pour la fonction et la recherche; explique un cas limite utile et distingue `return` de `print`.

### BLANC-03 — Synthèse et débogage (45 min, /20)

1. **Débogage (4 pts).** Corrige et explique l’erreur :
   ```python
   seuil = 5
   if seuil >= 5:
   print("Atteint")
   ```
2. **Planification (3 pts).** Une liste `mesures` contient des nombres. Écris en langage courant les données, le résultat et les étapes pour compter celles au moins 10.
3. **Programme autonome (9 pts).** Implémente le plan avec une boucle, une condition et un compteur; affiche le nombre trouvé. Aucun code de départ n’est fourni.
4. **Tests et explication (4 pts).** Donne deux jeux de données dont un sans valeur admissible; indique la sortie attendue et explique pourquoi ces tests sont utiles.

## Note de mise en service

Avant la première utilisation, faire une revue enseignant de la conformité au programme et aux pratiques d’évaluation locales, chronométrer les sujets et vérifier le fonctionnement dans l’environnement effectivement disponible. Les formes A/B et les sujets blancs sont des prototypes originaux; aucune équivalence psychométrique, valeur prédictive ni conformité institutionnelle n’est revendiquée.
