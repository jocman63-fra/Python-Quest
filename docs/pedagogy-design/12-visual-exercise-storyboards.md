# Storyboards d’exercices visuels

**Statut :** briefs de conception uniquement. Le Laboratoire Variables est le seul laboratoire existant. Les cinq interactions suivantes sont des propositions, pas des fonctionnalités à développer ni des preuves de programmation autonome.

## Principes de production

- Conserver pour chaque famille la forme et la couleur déjà utilisées par cette famille dans le Laboratoire Variables; ne pas créer de nouvelle convention chromatique sans revue du système visuel. La forme, l’étiquette et la position portent aussi l’information : aucune distinction ne repose sur la couleur seule.
- Le code Python reste visible à côté ou immédiatement après la manipulation; les cartes rendent explicite une relation, pas une syntaxe magique. Une étape texte sans cartes suit la manipulation.
- Une action par écran/étape; consignes courtes, police lisible, contraste contrôlé, focus clavier et alternatives textuelles à valider.
- Feedback descriptif : indiquer l’écart observable et inviter à vérifier une étape, sans révéler immédiatement la solution complète.
- Priorités ci-dessous concernent la valeur pédagogique, pas une autorisation d’implémentation.

## Vue d’ensemble

| ID | Notion / scène | Média | Priorité | Pourquoi une visualisation aide |
|---|---|---|---|---|
| V1 | Variables — « Une valeur change » | Laboratoire existant, cartes | — existant | Rendre visibles nom, affectation, ordre et valeur courante |
| V2 | Calcul — « Construire puis calculer » | Proposition, cartes et ligne d’expression | 🟡 Should | Montrer opérandes, opérateurs et résultats intermédiaires dans l’ordre |
| V3 | Conditions — « Le test ouvre une branche » | Proposition, cartes et deux chemins | 🔴 Must | Relier la valeur booléenne à l’exécution d’un seul bloc |
| V4 | Boucles — « Un tour après l’autre » | Proposition, cartes et trace d’état | 🔴 Must | Rendre visibles valeur courante, compteur/accumulateur et arrêt |
| V5 | Fonctions — « Appeler, calculer, renvoyer » | Proposition, cartes et diagramme de flux | 🟡 Should | Distinguer définition, appel, argument, paramètre et valeur renvoyée |
| V6 | Listes — « Indexer et parcourir » | Proposition, cartes et cases numérotées | 🟡 Should | Rendre l’index 0, la longueur, l’ajout et le parcours vérifiables |
| — | Débogage — « Hypothèse puis test » | Texte, éditeur et trace | — | Les messages, lignes de code et tests sont mieux servis par du texte lisible qu’un jeu de cartes |

## V1 — Laboratoire Variables existant

**Statut :** référence d’interface existante; aucun changement prescrit ici. **Objectifs :** V01–V04, avec rappel EX02–EX04. **Durée cible de l’interaction :** à mesurer.

1. **Accroche :** PIX reçoit une nouvelle quantité; demander quelle valeur restera après deux affectations.
2. **Matériel :** reprendre les cartes `variable`, `assignment`, `value`, `action` déjà spécifiées dans le dossier. Garder la convention actuelle de forme/couleur et proposer une étiquette textuelle à chaque carte.
3. **Construction :** poser `energie = 80`, puis `energie = 50`, puis `print(energie)`. Chaque instruction est une rangée; le nom reste au même emplacement logique, la valeur affichée courante change.
4. **Prédiction :** choisir la valeur qui s’affichera avant de lancer; montrer ensuite l’état attendu `energie: 50` et la sortie `50`.
5. **Feedback :** placer le `print` avant la seconde affectation doit signaler que la sortie serait `80`; les deux valeurs ne sont pas deux variables.
6. **Passage au texte :** afficher l’équivalent Python puis demander de prédire une version avec d’autres noms/valeurs sans cartes.
7. **Critère :** ordre, prédiction et code autonome sont évalués séparément. La réussite de cartes ne vaut pas réussite du code.

**Brief de production :** vérifier l’interface et la cohérence entre ses écrans avant de modifier quoi que ce soit. La valeur centrale est le changement temporel d’une valeur, pas une métaphore littérale sur la mémoire interne de Python.

## V2 — Calcul : construire puis calculer

**Objectifs :** CALC01–CALC04; exercice source E04/E14. **Priorité :** 🟡 Should.

### Déroulement

1. **Accroche :** « 2 h 15 min, combien de minutes ? » Montrer les unités avant les nombres.
2. **Familles de cartes :** nombres/variables, opérateurs `*`, `+`, `//`, `%`, `**`, parenthèses; garder la convention graphique existante pour une même famille. Chaque carte conserve son libellé visible.
3. **Construction horizontale :** `heures × 60 + minutes_reste`. Les opérandes et opérateurs restent sur une seule ligne; les unités sont indiquées sous les variables.
4. **Résultats intermédiaires :** étape 1 `2 × 60 = 120`; étape 2 `120 + 15 = 135`. Ne pas remplacer l’expression par la seule réponse.
5. **Deuxième pratique :** représenter 17 objets répartis par 5 : afficher côte à côte `17 // 5 = 3` et `17 % 5 = 2`. Le reste est clairement distingué du quotient.
6. **Priorités :** une expression `2**3 + 3*2` montre d’abord les sous-résultats `8` et `6`, puis `14`; les parenthèses sont visibles quand elles changent l’ordre.
7. **Feedback :** si les unités diffèrent, demander quelle conversion manque; si `/` remplace `//`, demander si une fraction de groupe est acceptable.
8. **Passage au texte :** l’élève tape une expression dans Python et explique les étapes sans les cartes.

**Sortie/critère :** `135`, puis quotient `3`, reste `2`, calcul `14`. Refaire avec de nouvelles données avant d’attribuer une preuve de transfert. La construction visuelle n’évalue pas l’écriture autonome des opérateurs.

## V3 — Conditions : le test ouvre une branche

**Objectifs :** LOG01–LOG04, IF01–IF04. **Exercice source :** E05/E15/E21. **Priorité :** 🔴 Must.

### Déroulement

1. **Accroche :** un sas exige un badge valide et une énergie d’au moins 50.
2. **Familles de cartes :** valeurs, comparaisons, opérateurs booléens, mots-clés `if`/`elif`/`else`, actions; réutiliser les formes/couleurs existantes par famille. Marquer explicitement `=` affectation et `==` comparaison.
3. **Expression :** composer `badge_valide and energie >= 50` sur une ligne horizontale; montrer les résultats intermédiaires des deux tests et le résultat booléen final.
4. **Branchement :** relier la réponse booléenne `True` à l’action « ouvert » et `False` à « attente ». Montrer un seul chemin actif pour chaque scénario.
5. **Tests :** exécuter visuellement `(True, 50)`, `(True, 49)`, `(False, 80)`. Le cas exactement à 50 rend visible la borne inclusive.
6. **Indentation :** les instructions d’action sont placées dans le bloc correspondant; les limites du bloc sont visibles sans dépendre seulement de la couleur.
7. **Feedback :** `or` produit un résultat surprenant → afficher quelle sous-condition est fausse et rappeler que le contrat exige les deux; indentation incorrecte → encadrer le bloc attendu.
8. **Passage au texte :** recopier à la main un code équivalent et vérifier les deux branches sans cartes.

**Sortie/critère :** état d’accès `ouvert` uniquement pour `(True, 50)` parmi ces trois cas; seuil et blocs corrects. Le storyboard vérifie la compréhension du flux, pas le code autonome.

## V4 — Boucles : un tour après l’autre

**Objectifs :** LOOP01–LOOP06. **Exercice source :** E06/E07/E16/E17. **Priorité :** 🔴 Must.

### Déroulement

1. **Accroche :** traiter trois balises sans copier trois fois les mêmes lignes.
2. **Familles de cartes :** boucle `for`, élément courant, `range`, borne, compteur, accumulateur, test et mise à jour `while`; réutiliser les formes/couleurs actuelles par catégorie.
3. **Boucle bornée :** afficher une ligne de trace pour `range(1, 4)` : tour 1, tour 2, tour 3; la borne finale exclue est affichée explicitement.
4. **Compteur/accumulateur :** montrer une colonne « avant → après » à chaque tour. Compteur : `0 → 1 → 2 → 3`; somme `[4, 6, 3]` : `0 → 4 → 10 → 13`.
5. **Boucle conditionnelle :** afficher `cycle` et le test `cycle < 3` à chaque tour. Le premier tour qui rend le test faux termine le tracé; pas d’animation infinie.
6. **Feedback :** dernière valeur oubliée → surligner la borne exclue; valeur qui ne change pas dans `while` → marquer « condition identique au tour suivant » et inviter à sélectionner une mise à jour.
7. **Passage au texte :** l’élève écrit la boucle, sans carte, pour une plage et une quantité différentes.

**Sortie/critère :** suite `1, 2, 3`; compteur `3`; total `13`; cycle final `3`. Les tours affichés aident à raisonner mais ne dispensent pas d’exécuter et de vérifier le code.

## V5 — Fonctions : appeler, calculer, renvoyer

**Objectifs :** FUNC01–FUNC07. **Exercice source :** E08/E18. **Priorité :** 🟡 Should.

### Déroulement

1. **Accroche :** calculer plusieurs fois le double d’une valeur sans recopier la formule.
2. **Familles de cartes :** `def`, nom de fonction, paramètres, arguments d’appel, corps indenté, `return`, `print`, valeur locale; mêmes codes graphiques par famille et libellé textuel.
3. **Définition :** placer `def double(n):` et le corps séparément; préciser visuellement que définir la fonction seule ne lance pas encore son corps.
4. **Appel :** relier `double(4)` à la valeur du paramètre `n`; montrer `resultat = n * 2`, puis la valeur renvoyée `8`.
5. **Portée/retour :** représenter le résultat local dans la fonction et la flèche `return` vers l’appelant; distinguer un affichage `print` d’une valeur réutilisable.
6. **Tests :** appels 4, 0, -1; comparer valeur attendue et obtenue. Ne pas conclure sur une seule entrée.
7. **Feedback :** la fonction est définie mais jamais appelée → signaler l’absence d’appel; `print` à la place de `return` → montrer qu’aucune valeur n’est transmise.
8. **Passage au texte :** écrire et tester une fonction différente sans cartes et sans reprendre `double`.

**Sortie/critère :** `8`, `0`, `-2`; l’appelant récupère la valeur, et l’élève explique paramètre/argument/portée. Le diagramme est un échafaudage, pas une preuve d’autonomie.

## V6 — Listes : indexer et parcourir

**Objectifs :** COLL01–COLL06. **Exercice source :** E09/E19/E20. **Priorité :** 🟡 Should.

### Déroulement

1. **Accroche :** retrouver la carte `eau` dans un petit inventaire ordonné.
2. **Familles de cartes :** éléments, liste, index, longueur, ajout, élément courant, cible et résultat booléen; réutiliser les conventions graphiques existantes. Chaque case affiche l’index numérique, y compris 0.
3. **Indexation :** montrer `outils = ["eau", "carte"]`, cases `0` et `1`, et une accolade `len(outils) = 2`. Ne jamais suggérer que l’index final vaut la longueur.
4. **Modification :** animer `append("radio")` en ajoutant une case à la fin; marquer explicitement que la longueur passe de 2 à 3.
5. **Parcours/recherche :** faire avancer le curseur `nom` élément par élément; comparer chaque élément à la cible et conserver l’état `presente`.
6. **Tests :** montrer cible présente, absente et liste vide. Les étapes inutiles restent visibles comme « aucun élément à tester », non comme erreur.
7. **Feedback :** index 2 avant ajout → « Deux éléments ont les index 0 et 1 »; résultat de recherche préinitialisé à `True` → rappeler l’état avant parcours.
8. **Passage au texte :** écrire une recherche ou un ajout sur une liste nouvelle et tester plusieurs tailles sans cartes.

**Sortie/critère :** premier élément `eau`, longueur avant ajout 2, liste finale avec `radio`; recherche exacte pour les cas présents et absents.

## Débogage — préférence au texte et aux tests

**Objectifs :** DBG01–DBG04. Pas de storyboard de cartes proposé : un éditeur, une ligne fautive, un message d’erreur et deux tests donnent un support plus fidèle et accessible.

1. Présenter le message et l’extrait ensemble; demander une hypothèse avant toute correction.
2. Faire une seule modification à la fois; préserver le code déjà correct.
3. Relancer le cas qui a révélé l’erreur, puis ajouter un cas normal ou limite distinct.
4. Demander à l’élève d’expliquer le lien entre indice, hypothèse, correction et résultat.
5. N’ajouter un visuel de flux que si des essais d’élèves montrent un gain de compréhension; les couleurs ne doivent pas être le seul repère.

## Ordre de production recommandé et risques

1. Tester avec des élèves le storyboard existant V1 et sa version texte avant toute évolution.
2. Prototyper V3 (conditions) et V4 (boucles) en premier : ils représentent des flux difficiles à lire et à tracer.
3. Prototyper V2 (calcul), puis V6 (listes) si le test montre un gain par rapport à une table imprimée.
4. V5 (fonctions) vient après la validation des notions de paramètre/retour et peut rester un schéma statique.
5. N’implémenter aucune proposition sur la seule base de ce storyboard. Mesurer compréhension, erreurs de borne, temps et réussite textuelle autonome.

## Décisions à valider

- La convention visuelle du Laboratoire Variables est-elle suffisamment stable pour être réutilisée? Vérifier les écrans source avant toute spécification technique.
- Quels contrôles clavier, lecteurs d’écran, contrastes et modes sans couleur sont disponibles?
- Quelles interactions méritent de vrais prototypes, plutôt qu’une trace statique ou un tableau textuel?
- Les cartes sont-elles toujours une option? Le parcours textuel doit rester complet.
