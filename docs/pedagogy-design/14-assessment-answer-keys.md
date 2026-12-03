# Corrigés, barèmes et critères d’évaluation

**Statut :** corrigés de référence à valider avec les sujets de [13 — Évaluations](./13-school-assessments.md). Les solutions ci-dessous sont candidates; leur état d’exécution est consigné séparément. Toute solution équivalente qui respecte le contrat doit être acceptée.

## Règles communes de correction

- **Mini-évaluations :** noter chaque item par compétence, 0 = aucune preuve/erreur centrale, 1 = preuve partielle ou raisonnement correct avec une erreur locale, 2 = réponse autonome correcte et cohérente. Ne pas convertir automatiquement le total en note ni en blocage.
- **Contrôles de chapitre /20 :** utiliser les points indiqués sous chaque forme. Créditer l’analyse, la structure et les tests séparément du résultat final. Une faute syntaxique locale ne supprime pas les points de raisonnement si l’intention est claire; un programme qui ne s’exécute pas ne reçoit pas les points de résultat/exécution.
- **Contrôles blancs /20 :** mêmes règles, sans aide ni cartes. Une mauvaise valeur intermédiaire ne doit pas provoquer une série de doubles pénalités si la méthode suivante est cohérente; les résultats réellement dépendants sont corrigés selon la méthode montrée.
- Aucun point ne doit être retiré deux fois pour une seule erreur initiale. Un résultat codé en constante n’obtient pas les points qui évaluent la réutilisation des variables, boucles ou conditions demandées.
- Si plusieurs solutions sont possibles, le contrat fonctionnel et les cas de test priment sur une forme syntaxique unique.

## Corrigés des mini-évaluations

| Sujet | Réponses attendues et critères |
|---|---|
| MINI-01 | Le commentaire ne s’exécute pas; sorties dans l’ordre `A`, puis `B`. Exemple d’affichage : `print("Mission prête")`. 0–2 par item : distinction ligne exécutée/commentaire, ordre, texte exact et syntaxe. |
| MINI-02 | Nom `reserve`; après la seconde affectation, valeur finale `10`. Identifiant valide : `niveau_2`; code `niveau_2 = 3; print(niveau_2)` affiche `3`. |
| MINI-03 | `4` entier, `4.5` flottant, `"4"` chaîne, `False` booléen. `quantite = int(quantite_texte); quantite = quantite + 1; print(quantite)` affiche `13`. Accepter une écriture équivalente. |
| MINI-04 | `boites // taille == 3`; `boites % taille == 2`. `2**3 + 3*2 == 14` : puissance et multiplication avant addition. |
| MINI-05 | `points = 10` affecte; `points == 10` compare. `badge and charge >= 50` est vrai à 50 et faux à 49. |
| MINI-06 | Un `if/else` avec les deux actions indentées. Sorties : 50 → `OK`; 49 → `Attendre`. Voir solution Python ci-dessous. |
| MINI-07 | `for nombre in range(2, 5): print(nombre)` affiche 2, 3, 4. Pour compter une liste, initialiser `nombre_tours = 0` avant la boucle, puis écrire `nombre_tours = nombre_tours + 1` dans le corps. Dans `while`, l’incrément fait évoluer l’état vers la fin; sans mise à jour le test pourrait rester vrai indéfiniment. |
| MINI-08 | `def double(n): return n * 2`; appels `double(4) == 8`, `double(0) == 0`. Paramètre : `n`; argument : `4`. `return` transmet une valeur; `print` affiche. Un troisième test pertinent : `-1 → -2` ou une valeur explicitement justifiée. |
| MINI-09 | `outils[0] == "eau"`; `len(outils) == 2`; `outils.append("radio")`. Un parcours met à jour le booléen si l’élément courant correspond à la cible; vérifier une cible présente et absente. Voir solution Python ci-dessous. |
| MINI-10 | L’instruction du corps `print` doit être indentée sous `if`. Tests pertinents : 60 affiche `OK`; 40 n’affiche rien. Voir la correction Python ci-dessous. |
| MINI-11 | Initialiser le compteur à 0, le mettre à jour dans la boucle seulement lorsque `mesure >= 10`, puis l’afficher après la boucle. Exemple `[10, 12] → 2`; `[1, 9] → 0`. Le plan doit mentionner données, condition, compteur et tests. Voir la solution Python ci-dessous; accepter une structure équivalente. |

Solution Python possible pour MINI-11 :

```python
admissibles = 0
for mesure in mesures:
    if mesure >= 10:
        admissibles = admissibles + 1
print(admissibles)
```

**MINI-06**

```python
if charge >= 50:
    print("OK")
else:
    print("Attendre")
```

**MINI-09**

```python
outils = ["eau", "carte"]
outils.append("radio")
cible = "radio"
presente = False
for outil in outils:
    if outil == cible:
        presente = True
print(presente)
```

**MINI-10**

```python
charge = 60
if charge >= 50:
    print("OK")
```

Pour MINI-09, remplacer `cible` par `"lampe"` donne `False`; pour MINI-10, remplacer `charge` par 40 ne produit aucune sortie.

## Corrigés des contrôles de chapitre

### CH1 — Premières instructions, variables et types (/20)

**Barème commun A/B :** Q1 6 pts; Q2 8 pts; Q3 6 pts.

- **CH1-A :** sorties `bleu`, puis `vert`; le commentaire n’est pas exécuté. Code possible :
  ```python
  essais = 12
  essais = 15
  print(essais)
  ```
  Sortie `15`. Types : `15` entier, `15.5` flottant, `"15"` chaîne, `True` booléen. Une mesure décimale peut être `float`; un état peut être booléen.
- **CH1-B :** sorties `4`, puis `7`; le commentaire ne s’exécute pas. Code possible :
  ```python
  pieces = 20
  pieces = 18
  print(pieces)
  ```
  Sortie `18`. Types : `18` entier, `18.25` flottant, `"18"` chaîne, `False` booléen. Une quantité peut être entière; un état peut être booléen.
- **Détail points :** Q1 commentaire/instructions 2, sorties et ordre 4; Q2 identifiant valide 2, deux affectations ordonnées 3, affichage/valeur finale 3; Q3 1 point par classement et 2 points pour les justifications de type/contexte. Tolérer d’autres identifiants lisibles.

### CH2 — Calculer (/20)

**Barème commun A/B :** Q1 7 pts; Q2 7 pts; Q3 6 pts.

- **CH2-A :** `135 // 60 == 2`, `135 % 60 == 15`. `calcul = 2**3 + 4*2; print(calcul)` affiche `16` après les étapes `8 + 8`. Distance :
  ```python
  vitesse = 6
  duree = 7
  distance = vitesse * duree
  print(distance)
  ```
  Résultat `42`.
- **CH2-B :** `26 // 4 == 6`, `26 % 4 == 2`. `calcul = 3**2 + 5*2; print(calcul)` affiche `19` après les étapes `9 + 10`. Quantité :
  ```python
  paquets = 5
  objets_par_paquet = 8
  total = paquets * objets_par_paquet
  print(total)
  ```
  Résultat `40`.
- **Détail points :** Q1 opérateur quotient 2, valeur 1, opérateur reste 2, valeur 2; Q2 priorité/étapes 4, résultat 3; Q3 variables et relation 4, sortie correcte 2. Ne pas donner les points de réutilisation à une constante seule.

### CH3 — Comparaisons et conditions (/20)

**Barème commun A/B :** Q1 4 pts; Q2 8 pts; Q3 8 pts.

- **CH3-A :** affectation `score = 10`; test `score == 10`; `>= 10` vaut vrai, `> 10` faux. Condition attendue : `badge_valide and charge >= 50`; `(True, 50)` donne `Accès`; `(False, 80)` donne `Attente`. Chaîne : 39 → bas; 40 → moyen; 69 → moyen; 70 → haut.
- Solution Q2 :
  ```python
  if badge_valide and charge >= 50:
      print("Accès")
  else:
      print("Attente")
  ```
- Solution Q3 :
  ```python
  if score < 40:
      categorie = "bas"
  elif score < 70:
      categorie = "moyen"
  else:
      categorie = "haut"
  ```
- **CH3-B :** affectation `stock = 8`; test `stock == 8`; `<= 8` vrai, `< 8` faux. Condition : `carte_ok and batterie >= 30`; `(True, 30)` → `Prêt`; `(True, 29)` → `Recharge`. Chaîne : 14 → court; 15 → normal; 29 → normal; 30 → long.
- Solution Q2 :
  ```python
  if carte_ok and batterie >= 30:
      print("Prêt")
  else:
      print("Recharge")
  ```
- Solution Q3 :
  ```python
  if temps < 15:
      categorie = "court"
  elif temps < 30:
      categorie = "normal"
  else:
      categorie = "long"
  ```
- **Détail points :** Q1 distinction =/== 2, comparaisons 2; Q2 expression logique 3, deux branches 3, deux cas testés 2; Q3 ordre des branches 3, quatre bornes 4, indentation/exécution 1. Une seule branche correcte ne vaut pas les points de l’autre.

### CH4 — Boucles (/20)

**Barème commun A/B :** Q1 5 pts; Q2 7 pts; Q3 8 pts.

- **CH4-A :** `for nombre in range(3, 6): print(nombre)` donne 3, 4, 5. Accumulateur :
  ```python
  total = 0
  for valeur in [2, 5, 1]:
      total = total + valeur
  ```
  `total == 8`; avec `[4]`, `total == 4`. Boucle conditionnelle : initialiser `cycle = 1`, puis tant que `cycle < 4`, faire `cycle = cycle + 1`; elle finit à 4 car le test devient faux.
- Code combiné possible :
  ```python
  for nombre in range(3, 6):
      print(nombre)
  total = 0
  for valeur in [2, 5, 1]:
      total = total + valeur
  print(total)
  cycle = 1
  while cycle < 4:
      cycle = cycle + 1
  print(cycle)
  ```
- **CH4-B :** `for nombre in range(6, 9): print(nombre)` donne 6, 7, 8. L’accumulateur donne 8 pour `[3, 3, 2]`, 5 pour `[5]`. Initialiser `cycle = 2`, puis tant que `cycle < 5`, faire `cycle = cycle + 1`; valeur finale 5 et test faux.
- Code combiné possible :
  ```python
  for nombre in range(6, 9):
      print(nombre)
  total = 0
  for valeur in [3, 3, 2]:
      total = total + valeur
  print(total)
  cycle = 2
  while cycle < 5:
      cycle = cycle + 1
  print(cycle)
  ```
- **Détail points :** Q1 boucle/borne 3, valeurs exactes 2; Q2 initialisation 2, parcours et mise à jour 3, cas de vérification 2; Q3 test 3, mise à jour 3, justification de l’arrêt 2. Un code qui ne termine pas ne reçoit pas les points de résultat.

### CH5 — Fonctions (/20)

**Barème commun A/B :** Q1 5 pts; Q2 8 pts; Q3 7 pts.

- **CH5-A :** paramètre `n`; appel `carre(4)` transmet l’argument 4 et renvoie 16.
  ```python
  def perimetre(cote):
      return 4 * cote

  valeur = perimetre(3)
  ```
  `valeur == 12`. Tests acceptables : 0 → 0; 1 → 4; 3 → 12. `print` seul n’est pas une valeur réutilisable.
- **CH5-B :** paramètre `nombre`; `triple(5)` prend l’argument 5 et renvoie 15.
  ```python
  def duree_minutes(heures, minutes):
      return heures * 60 + minutes

  total = duree_minutes(2, 10)
  ```
  `total == 130`. Tests acceptables : `(0, 0) → 0`; `(1, 0) → 60`; `(2, 10) → 130`. Les paramètres et variables créés dans la fonction sont locaux; les paramètres déclarés ne sont pas les valeurs concrètes de l’appel.
- **Détail points :** Q1 paramètres/arguments 3, valeur retournée 2; Q2 `def` et paramètres 2, calcul 3, `return` 2, appel/stockage 1; Q3 trois tests pertinents 4, portée ou distinction `print`/`return` expliquée 3. Autres tests équivalents acceptés.

### CH6 — Listes (/20)

**Barème commun A/B :** Q1 6 pts; Q2 5 pts; Q3 9 pts.

- **CH6-A :** `outils = ["eau", "carte", "radio"]`; index 0 → `eau`; longueur 3; index du dernier élément 2. Après `outils.append("lampe")`, longueur 4 et liste `["eau", "carte", "radio", "lampe"]`. Recherche possible :
  ```python
  presente = False
  for outil in outils:
      if outil == cible:
          presente = True
  ```
  Tester `cible = "radio"` donne vrai; une cible absente donne faux.
- **CH6-B :** `fruits = ["poire", "pomme", "kiwi"]`; index 0 → `poire`; longueur 3; index du dernier élément 2. Après `fruits.append("prune")`, longueur 4 et liste `["poire", "pomme", "kiwi", "prune"]`. Même recherche; `"kiwi"` est présente.
  ```python
  fruits = ["poire", "pomme", "kiwi"]
  premier = fruits[0]
  fruits.append("prune")
  cible = "kiwi"
  presente = False
  for fruit in fruits:
      if fruit == cible:
          presente = True
  print(premier, len(fruits), presente)
  ```
- **Détail points :** Q1 liste et ordre 2, élément d’index 0 1, longueur 1, dernier index 2; Q2 ajout à la fin 3, nouvel état/longueur 2; Q3 parcours 3, comparaison/mise à jour 3, cas présent et absent 3. Accepter `cible in liste` si le résultat vrai/faux est affecté à la bonne variable.

### CH7 — Déboguer et intégrer (/20)

**Barème commun A/B :** Q1 5 pts; Q2 9 pts; Q3 6 pts.

- **CH7-A :** cause : le corps du `if` n’est pas indenté. Correction :
  ```python
  niveau = 3
  if niveau >= 3:
      print("OK")
  ```
  Programme possible pour compter les valeurs au moins 10 :
  ```python
  mesures = [4, 10, 12]
  nombre = 0
  for mesure in mesures:
      if mesure >= 10:
          nombre = nombre + 1
  print(nombre)
  ```
  Résultat `2`. Tests : `[1, 9] → 0`; `[10] → 1`.
- **CH7-B :** même cause, corps de `if` à indenter. Correction :
  ```python
  essais = 2
  if essais == 2:
      print("Exact")
  ```
  Programme possible :
  ```python
  valeurs = [3, 4, 8]
  nombre = 0
  for valeur in valeurs:
      if valeur % 2 == 0:
          nombre = nombre + 1
  print(nombre)
  ```
  Résultat `2`. Tests : `[3, 5] → 0`; `[2] → 1`.
- **Détail points :** Q1 hypothèse 2, correction 2, vérification 1; Q2 plan données/résultat/étapes 3, boucle/condition 3, compteur/mise à jour 2, sortie correcte 1; Q3 deux tests pertinents 4, résultat attendu et justification 2. Créditer un plan correct même si une faute syntaxique locale empêche l’exécution.

## Corrigés des contrôles blancs (/20)

### BLANC-01 — Messages, décisions et répétitions

1. **Lecture (4 pts) :** sorties `vert`, puis `rouge`; la seconde affectation remplace la valeur courante.
2. **Calcul (4 pts) :** `23 // 5 == 4`, `23 % 5 == 3`. Code possible : `print(23 // 5, 23 % 5)`.
3. **Décision (5 pts) :**
   ```python
   if badge and charge >= 40:
       print("Autorisé")
   else:
       print("Refusé")
   ```
   `(True, 40)` → `Autorisé`; `(False, 80)` → `Refusé`.
4. **Boucle (7 pts) :**
   ```python
   durees = [4, 6, 3]
   total = 0
   for duree in durees:
       total = total + duree
   print(total)
   ```
   Résultat `13`; autre test, par exemple `[2, 5] → 7`. Initialiser à zéro car aucune durée n’a encore été ajoutée.
- **Répartition :** Q1 sortie 2, ordre/remplacement 2; Q2 quotient 1, reste 1, opérateurs/codage 2; Q3 test 2, branches 2, cas 1; Q4 initialisation 2, boucle 2, mise à jour 1, résultat 1, test/explanation 1.

### BLANC-02 — Fonctions, listes et tests

1. **Liste (5 pts) :**
   ```python
   outils = ["eau", "carte", "radio"]
   premier = outils[0]
   outils.append("lampe")
   print(premier, len(outils), outils)
   ```
   Résultat : `eau 4 ['eau', 'carte', 'radio', 'lampe']`.
2. **Fonction (6 pts) :**
   ```python
   def double(n):
       return n * 2

   resultat = double(7)
   print(resultat)
   ```
   Résultat `14`.
3. **Recherche (5 pts) :**
   ```python
   outils = ["eau", "carte", "radio"]
   cible = "carte"
   presente = False
   for outil in outils:
       if outil == cible:
           presente = True
   print(presente)
   ```
   Résultat vrai; pour cible `"lampe"`, faux. Accepter `cible in outils`.
4. **Tests et explication (4 pts) :** tests pertinents pour `double`, par exemple 0 → 0, 7 → 14; pour la recherche, une cible présente et une absente. `return` renvoie une valeur à l’appelant; `print` l’affiche. Un cas limite doit être justifié, pas seulement nommé.
- **Répartition :** Q1 liste/index 2, ajout 1, longueur/état 2; Q2 fonction 3, retour 2, appel/valeur 1; Q3 parcours/recherche 3, présent/absent 2; Q4 choix de tests 2, explication de `return`/`print` 2.

### BLANC-03 — Synthèse et débogage

1. **Débogage (4 pts) :** `print("Atteint")` doit être indenté sous `if`; le test `seuil >= 5` est vrai.
   ```python
   seuil = 5
   if seuil >= 5:
       print("Atteint")
   ```
2. **Plan (3 pts) :** données = liste de mesures; résultat = nombre de valeurs au moins 10; étapes = compteur à 0, parcours, condition `>= 10`, incrément, affichage.
3. **Programme (9 pts) :**
   ```python
   mesures = [4, 10, 12]
   admissibles = 0
   for mesure in mesures:
       if mesure >= 10:
           admissibles = admissibles + 1
   print(admissibles)
   ```
   Résultat `2`.
4. **Tests (4 pts) :** `[10, 12] → 2`; `[1, 9] → 0`. Le premier vérifie plusieurs admissibles, le second vérifie qu’un compteur reste à zéro en l’absence de valeur admissible.
- **Répartition :** Q1 cause 2, correction 1, exécution/explication 1; Q2 données/résultat/étapes 3; Q3 compteur 2, parcours 2, condition/mise à jour 3, affichage 1, réussite d’exécution 1 (plafond 9); Q4 cas distincts 2, sorties 1, justification 1.

## Validation humaine restante

- L’enseignant doit confirmer vocabulaire, difficulté, barèmes, environnement, durée, aménagements et couverture réelle des attentes de classe.
- La similarité de contenus A/B n’est qu’une intention pédagogique; elle ne prouve pas une équivalence statistique.
- Une solution revue statiquement ne doit pas être présentée comme exécutée. Voir le relevé vérifiable dans [17 — Synthèse](./17-validation-summary.md).
