# Séquences d’apprentissage détaillées

**Statut :** proposition de conception à valider avec un enseignant et des élèves. Elle conserve les 53 objectifs de [la carte des compétences](./02-competency-map.md) et les 11 modules de [la feuille de route](./03-curriculum-roadmap.md). Aucun contenu de production ni comportement applicatif n’est modifié.

## Règles de séquençage

- Une micro-séquence cible une seule action nouvelle; cible de durée : 3–7 minutes, à vérifier avec des élèves.
- Chaque idée expliquée est suivie immédiatement d’une pratique qui l’applique. Si plusieurs idées sont nécessaires, elles sont séparées en séquences.
- L’ordre proposé est : rappel utile → exemple pensé à voix haute → pratique guidée → vérification/compréhension → transfert dans un nouveau contexte → code autonome sans cartes → reprise différée.
- Les cartes sont optionnelles et ne prouvent que la manipulation guidée. Les critères de transfert et d’autonomie sont évalués séparément.
- Un contrôle formatif ne bloque pas automatiquement le parcours. L’enseignant ou l’adaptation propose une remédiation ciblée, puis une nouvelle tentative avec un exemple différent.
- Les révisions `REV-M01` à `REV-M11` sont à programmer idéalement 3–7 jours plus tard. Ce sont des propositions, pas des révisions déjà présentes dans l’application.

## Vue d’ensemble

| Module | Objectifs conservés | Séquences proposées | Fiches principalement mobilisées | Preuve de sortie |
|---|---|---:|---|---|
| M01 Lire et afficher | EX01–EX04 | 3 | `sheet-pix-print`, `sheet-pix-text-quotes`, `sheet-pix-common-errors` | Lire l’ordre, écrire `print`, expliquer la sortie |
| M02 Nommer et mémoriser | V01–V05 | 3 | `sheet-pix-create-variable`, `sheet-pix-assignment`, `sheet-pix-print-variable`; Laboratoire Variables existant | Prédire la valeur après plusieurs affectations, puis coder seul |
| M03 Choisir le type | T01–T05 | 3 | `sheet-pix-int-float`, `sheet-pix-str-type`, `sheet-pix-booleans`, `sheet-pix-conversions` | Choisir/représenter un type et convertir une chaîne numérique |
| M04 Calculer | CALC01–CALC04 | 3 | `sheet-pix-basic-operators`, `Nombres et calculs` | Construire une expression, distinguer quotient et reste |
| M05 Comparer | LOG01–LOG04 | 3 | `sheet-gate-equals`, `sheet-gate-comparisons`, `sheet-gate-true-false`, `sheet-gate-and/or/not` | Prédire une condition simple ou combinée, y compris une borne |
| M06 Choisir une action | IF01–IF04 | 3 | `sheet-gate-if`, `sheet-gate-if-else`, `sheet-gate-elif`, `sheet-gate-indentation` | Programmer les issues et vérifier chaque branche |
| M07 Répéter avec contrôle | LOOP01–LOOP06 | 5 | `sheet-loop-*` | Écrire `for`/`range`, compter/totaliser, arrêter un `while` |
| M08 Réutiliser avec une fonction | FUNC01–FUNC07 | 5 | `sheet-functions-*` | Définir, appeler, retourner et tester une fonction |
| M09 Traiter une collection | COLL01–COLL06 | 5 | `sheet-collections-*` | Construire, indexer, modifier, parcourir et chercher |
| M10 Déboguer et vérifier | DBG01–DBG04 | 3 | `sheet-pix-common-errors`, `sheet-mars-read-errors`, `sheet-mars-test-stepwise`, `sheet-mars-debugging` | Formuler une hypothèse, corriger et tester plusieurs cas |
| M11 Construire un programme | INT01–INT04 | 4 | `sheet-mars-decompose`, `sheet-mars-test-stepwise` | Planifier, modifier puis écrire/tester sans cartes |

Les nouveaux identifiants `E12`–`E21` ci-dessous sont définis dans [le catalogue d’exercices](./11-complete-exercise-catalog.md); `E01`–`E11` renvoient aux spécifications de phase 1 dans [06](./06-exercise-specifications.md).

## Séquences par module

### M01 — Lire et afficher

| Séquence | Parcours d’apprentissage |
|---|---|
| M01.1 — Instruction ou commentaire (EX01) | **Rappel/exemple :** comparer `# énergie` avec `energie = 4`; prédire ce qui s’exécute. **Pratique guidée :** classer trois lignes courtes. **Compréhension :** expliquer pourquoi une ligne commentée ne produit pas de sortie. **Transfert :** repérer une instruction dans un script de livraison inédit. **Autonomie :** annoter un extrait sans starter. **Trace :** `E12`; mini-évaluation `MINI-01`; reprise `REV-M01`. |
| M01.2 — Ordre des instructions (EX02) | **Exemple :** lire `print("A")` puis `print("B")`. **Pratique immédiate :** remettre en ordre trois instructions numérotées puis prédire les sorties. **Vérification :** lancer seulement après la prédiction. **Transfert :** même raisonnement sur un message qui change. **Autonomie :** expliquer l’ordre haut-bas dans un extrait neuf. **Trace :** `E12`; `MINI-01`; `REV-M01`. |
| M01.3 — Afficher une valeur (EX03–EX04) | **Exemple :** différencier `print("energie")` et `print(energie)`. **Pratique :** écrire `print("Signal prêt")`, puis afficher une valeur fournie. **Transfert :** choisir texte ou nom de variable selon l’effet demandé. **Autonomie :** écrire deux lignes d’affichage sans cartes. **Trace :** `E01`, `E12`; `MINI-01`; `REV-M01`. |

### M02 — Nommer et mémoriser

| Séquence | Parcours d’apprentissage |
|---|---|
| M02.1 — Nom et valeur (V01–V02) | **Exemple :** `energie = 80`; distinguer nom et valeur. **Manipulation facultative :** composer nom/affectation/valeur dans le Laboratoire Variables existant. **Pratique immédiate :** coder `energie = 80`. **Compréhension :** expliquer le rôle du signe `=` ici. **Transfert :** créer `reservoir = 12`. **Autonomie :** choisir un nom lisible et affecter une autre valeur. **Trace :** `E02`; `MINI-02`; `REV-M02`. |
| M02.2 — Réutiliser et mettre à jour (V03–V04) | **Exemple :** `energie = 80`, puis `energie = 50`, puis `print(energie)`. **Pratique :** prédire avant exécution puis vérifier `50`. **Erreur utile :** afficher le texte littéral du nom; comparer les guillemets. **Transfert :** suivre trois changements d’un stock dans un nouveau contexte. **Autonomie :** écrire deux affectations et afficher la dernière valeur. **Trace :** `E02`; `MINI-02`; `REV-M02`. |
| M02.3 — Choisir un identifiant (V05) | **Exemple :** comparer `niveau_2`, `2niveau`, `niveau 2` et `for`. **Pratique immédiate :** sélectionner un nom valide, puis l’utiliser dans un programme. **Compréhension :** nommer l’obstacle pour chaque distracteur. **Transfert :** inventer un identifiant descriptif pour un autre objet. **Autonomie :** coder sans liste de choix. **Trace :** `E13`; `MINI-02`; `REV-M02`. |

### M03 — Choisir le type

| Séquence | Parcours d’apprentissage |
|---|---|
| M03.1 — Nombre ou texte (T01–T02) | **Exemple :** comparer `15`, `15.5` et `"15"`. **Pratique :** classer quantité, mesure et étiquette. **Compréhension :** prédire les types sans exécution. **Transfert :** choisir les représentations de durée, température et nom d’objet. **Autonomie :** écrire les trois valeurs dans une affectation. **Trace :** `E03`; `MINI-03`; `REV-M03`. |
| M03.2 — État booléen et choix de représentation (T03–T04) | **Exemple :** comparer `True`, `False` et `"True"`. **Pratique immédiate :** encoder un capteur actif et un nom de mission. **Compréhension :** expliquer pourquoi le booléen n’est pas le texte `"True"`. **Transfert :** classer une mesure, un décompte, un libellé et un état. **Autonomie :** produire des affectations adaptées. **Trace :** `E03`; `MINI-03`; `REV-M03`. |
| M03.3 — Convertir un texte numérique (T05) | **Exemple :** `"15"` ne s’additionne pas comme l’entier `15`. **Pratique :** convertir en `int` avant d’ajouter 1. **Vérification :** sortie attendue `16`; discuter uniquement une entrée valide, sans ajouter la gestion d’erreur non enseignée. **Transfert :** convertir un nombre de pièces textuel puis soustraire 4. **Autonomie :** écrire la conversion sans starter. **Trace :** `E03`; `MINI-03`; `REV-M03`. |

### M04 — Calculer

| Séquence | Parcours d’apprentissage |
|---|---|
| M04.1 — Traduire une relation (CALC01–CALC02) | **Exemple :** `heures * 60 + minutes_reste`. **Manipulation facultative :** disposer opérandes et opérateurs sur une ligne, résultats intermédiaires dans des lignes distinctes. **Pratique immédiate :** coder 2 h 15 min et prédire `135`. **Transfert :** nouvelles valeurs et unités explicites. **Autonomie :** écrire l’expression depuis un énoncé court. **Trace :** `E04`; `MINI-04`; `REV-M04`. |
| M04.2 — Quotient et reste (CALC03) | **Exemple :** 17 objets répartis par groupes de 5 : 3 groupes complets et 2 restants. **Pratique :** choisir `//` pour 3 et `%` pour 2. **Vérification :** essayer aussi 26 et 4. **Transfert :** répartir une quantité différente. **Autonomie :** choisir l’opérateur selon le résultat demandé. **Trace :** `E14`; `MINI-04`; `REV-M04`. |
| M04.3 — Priorité et puissance (CALC04) | **Exemple :** comparer `2**3 + 3*2` aux étapes intermédiaires `8 + 6`. **Pratique immédiate :** prédire `14`, puis parenthéser une expression dont la priorité doit être explicite. **Transfert :** expression nouvelle avec une priorité différente. **Autonomie :** écrire et justifier l’ordre des opérations. **Trace :** `E14`; `MINI-04`; `REV-M04`. |

### M05 — Comparer

| Séquence | Parcours d’apprentissage |
|---|---|
| M05.1 — Affecter ou comparer (LOG01) | **Exemple :** `score = 10` change une valeur; `score == 10` produit un résultat booléen. **Pratique :** choisir l’expression adaptée à deux consignes. **Transfert :** tester une égalité dans un contexte neuf. **Autonomie :** écrire une affectation puis un test correspondant. **Trace :** `E15`; `MINI-05`; `REV-M05`. |
| M05.2 — Comparaison et borne (LOG02–LOG03) | **Exemple :** comparer une énergie au seuil 50; distinguer `>` et `>=` pour la valeur frontière. **Pratique immédiate :** compléter une petite table pour 49, 50, 51. **Vérification :** expliquer les résultats avant l’exécution. **Transfert :** changer la mesure et le seuil. **Autonomie :** sélectionner l’opérateur d’après « au moins » / « plus que ». **Trace :** `E15`; `MINI-05`; `REV-M05`. |
| M05.3 — Combiner des tests (LOG04) | **Exemple :** badge valide **et** énergie suffisante. **Pratique :** prévoir les quatre combinaisons vrai/faux pour `and`, puis un cas `or` et un cas `not`. **Transfert :** décision à deux critères dans un nouveau récit. **Autonomie :** produire le booléen demandé et tester un cas frontière. **Trace :** `E15`; `MINI-05`; `REV-M05`. |

### M06 — Choisir une action

| Séquence | Parcours d’apprentissage |
|---|---|
| M06.1 — Une branche `if` (IF01) | **Exemple :** exécuter une action seulement si la batterie atteint 50. **Pratique immédiate :** tester 60 puis 40. **Manipulation facultative :** placer le test et son bloc indenté. **Transfert :** seuil et message différents. **Autonomie :** écrire et vérifier la branche sans cartes. **Trace :** `E05`; `MINI-06`; `REV-M06`. |
| M06.2 — Deux issues et indentation (IF02, IF04) | **Exemple :** `if/else` choisit « ouvert » ou « attente ». **Pratique :** exécuter les deux entrées et vérifier l’indentation. **Compréhension :** expliquer le rôle de `else` et des deux-points. **Transfert :** décision de feu vert/rouge. **Autonomie :** coder les deux actions sans starter. **Trace :** `E05`, `E21`; `MINI-06`; `REV-M06`. |
| M06.3 — Plusieurs cas ordonnés (IF03) | **Exemple :** catégories `score < 40`, `score < 70`, sinon; expliciter les bornes. **Pratique :** choisir l’issue pour 39, 40, 69, 70. **Transfert :** nouvelles limites et étiquettes. **Autonomie :** rédiger un `if/elif/else` et expliquer un cas frontière. **Trace :** extension de `E05`; `MINI-06`; `REV-M06`. |

### M07 — Répéter avec contrôle

| Séquence | Parcours d’apprentissage |
|---|---|
| M07.1 — Parcourir une suite (LOOP01) | **Exemple :** `for etape in [1, 2, 3]`. **Pratique immédiate :** prédire le nombre de tours puis afficher chaque valeur. **Transfert :** parcourir des étapes nommées dans un autre contexte. **Autonomie :** écrire une boucle sur une liste fournie. **Trace :** `E06`; `MINI-07`; `REV-M07`. |
| M07.2 — Bornes de `range` (LOOP02) | **Exemple :** `range(1, 4)` produit 1, 2, 3. **Pratique :** écrire une boucle de 4 à 6, puis prédire les trois valeurs. **Manipulation facultative :** cartes début/borne finale exclue. **Transfert :** intervalle débutant à une valeur non nulle. **Autonomie :** choisir la borne finale seul. **Trace :** `E06`; `MINI-07`; `REV-M07`. |
| M07.3 — Compter des tours (LOOP03) | **Exemple :** initialiser un compteur à 0 et l’augmenter une fois par élément. **Pratique immédiate :** compter trois balises, puis vérifier une liste de taille 0. **Transfert :** compter des éléments dans un contexte différent. **Autonomie :** choisir initialisation et mise à jour sans starter. **Trace :** `E16`; `MINI-07`; `REV-M07`. |
| M07.4 — Accumuler un total (LOOP04) | **Exemple :** initialiser `total` à 0, puis ajouter chaque durée. **Pratique immédiate :** totaliser `[4, 6, 3]` et vérifier `13`. **Tests :** série différente et série vide si le contrat l’autorise. **Transfert :** totaliser une autre quantité. **Autonomie :** écrire un accumulateur sans cartes. **Trace :** `E07`; `MINI-07`; `REV-M07`. |
| M07.5 — Répéter tant que nécessaire (LOOP05–LOOP06) | **Exemple :** `while cycle < 3` avec une mise à jour dans le bloc. **Pratique :** tracer les valeurs et identifier ce qui garantit l’arrêt. **Test prudent :** lancer sur la petite entrée connue ou raisonner en traçant, sans ajouter une boucle infinie. **Transfert :** compteur de tentatives avec un autre seuil. **Autonomie :** écrire le test et la mise à jour seul. **Trace :** `E17`; `MINI-07`; `REV-M07`. |

### M08 — Réutiliser avec une fonction

| Séquence | Parcours d’apprentissage |
|---|---|
| M08.1 — Définir et appeler (FUNC01–FUNC02) | **Exemple :** définir `double(n)` puis l’appeler. **Pratique immédiate :** distinguer les lignes de définition des lignes exécutées lors de l’appel. **Manipulation facultative :** réordonner les blocs d’une fonction simple. **Transfert :** autre nom et autre calcul. **Autonomie :** définir et appeler une fonction à un paramètre. **Trace :** `E08`; `MINI-08`; `REV-M08`. |
| M08.2 — Paramètre et argument (FUNC03) | **Exemple :** `n` dans la définition, `4` dans `double(4)`. **Pratique :** prédire deux appels avec des valeurs différentes. **Transfert :** fonction recevant une autre donnée. **Autonomie :** coder un paramètre et deux appels sans starter. **Trace :** `E08`, `E18`; `MINI-08`; `REV-M08`. |
| M08.3 — Renvoyer ou afficher (FUNC04–FUNC05) | **Exemple :** `return` fournit une valeur réutilisable; `print` affiche seulement. **Pratique :** affecter le résultat à une variable puis le réutiliser. **Transfert :** calculer une durée depuis de nouvelles entrées. **Autonomie :** produire une fonction avec `return`. **Trace :** `E08`, `E18`; `MINI-08`; `REV-M08`. |
| M08.4 — Portée locale (FUNC06) | **Exemple :** un nom créé dans la fonction n’est pas automatiquement disponible à l’extérieur. **Pratique immédiate :** expliquer pourquoi une valeur locale doit être renvoyée si l’appelant en a besoin. **Transfert :** suivre la portée d’un autre nom dans une petite fonction. **Autonomie :** expliquer ce que l’appelant peut réutiliser. **Trace :** `E18`; `MINI-08`; `REV-M08`. |
| M08.5 — Tester plusieurs entrées (FUNC07) | **Exemple :** un cas nominal seul ne vérifie pas zéro ou une limite. **Pratique immédiate :** choisir des tests et donner le résultat attendu. **Transfert :** tester une fonction nouvelle sur des entrées distinctes. **Autonomie :** fournir une fonction, ses tests et leurs résultats sans cartes. **Trace :** `E18`; `MINI-08`; `REV-M08`. |

### M09 — Traiter une collection

| Séquence | Parcours d’apprentissage |
|---|---|
| M09.1 — Créer et lire une liste (COLL01–COLL02) | **Exemple :** `outils = ["eau", "carte", "radio"]`; index 0 désigne le premier élément. **Pratique immédiate :** lire premier et dernier élément sans confondre index et nombre d’éléments. **Transfert :** liste d’objets dans un autre ordre. **Autonomie :** créer et lire une liste. **Trace :** `E19`; `MINI-09`; `REV-M09`. |
| M09.2 — Longueur et bornes (COLL03) | **Exemple :** `len(outils)` donne le nombre d’éléments, pas le dernier index. **Pratique immédiate :** pour une liste de trois valeurs, donner sa longueur et un index valide du dernier élément. **Transfert :** refaire sur une liste de taille différente. **Autonomie :** expliquer la différence sans support visuel. **Trace :** `E19`; `MINI-09`; `REV-M09`. |
| M09.3 — Ajouter ou modifier (COLL04) | **Exemple :** `append` ajoute un élément à la fin et conserve l’ordre antérieur. **Pratique immédiate :** prédire l’état avant/après l’ajout de `radio`. **Transfert :** modifier une liste de contenu différent. **Autonomie :** coder l’opération sans cartes. **Trace :** `E19`; `MINI-09`; `REV-M09`. |
| M09.4 — Parcourir chaque élément (COLL05) | **Exemple :** `for nom in outils`. **Pratique immédiate :** expliquer ce que vaut `nom` à chaque tour; produire une trace de deux ou trois éléments. **Transfert :** parcourir une liste de mesures. **Autonomie :** écrire la boucle sur une liste nouvelle. **Trace :** `E20`, `E07`; `MINI-09`; `REV-M09`. |
| M09.5 — Rechercher (COLL06) | **Exemple :** initialiser `present = False`, puis le passer à `True` si la cible est rencontrée. **Pratique immédiate :** tester une cible présente et une absente. **Transfert :** chercher un autre objet dans une liste. **Autonomie :** choisir parcours ou appartenance et vérifier les deux résultats. **Trace :** `E09`, `E20`; `MINI-09`; `REV-M09`. |

### M10 — Déboguer et vérifier

| Séquence | Parcours d’apprentissage |
|---|---|
| M10.1 — Indice, hypothèse, correction (DBG01–DBG03) | **Exemple :** lire une erreur de nom puis localiser l’identifiant incohérent. **Pratique immédiate :** associer un indice à une hypothèse parmi des causes plausibles, puis corriger localement. **Compréhension :** distinguer les familles `NameError`, `TypeError`, `IndexError` sans apprendre un catalogue exhaustif. **Transfert :** autre message/ligne d’erreur. **Autonomie :** décrire l’hypothèse avant de modifier le code. **Trace :** `E10`, `E21`; `MINI-10`; `REV-M10`. |
| M10.2 — Syntaxe et indentation (DBG02) | **Exemple :** une instruction de branche doit être indentée sous son en-tête. **Pratique :** corriger une seule erreur puis relancer le cas qui la révélait. **Transfert :** erreur syntaxique de même famille dans une fonction. **Autonomie :** corriger et expliquer la ligne modifiée. **Trace :** `E21`; `MINI-10`; `REV-M10`. |
| M10.3 — Tests ciblés (DBG04) | **Exemple :** un cas normal seul peut laisser passer une erreur de borne. **Pratique immédiate :** sélectionner cas normal + cas limite et comparer attendu/obtenu. **Transfert :** tester une hypothèse sur un programme neuf. **Autonomie :** écrire plusieurs cas et expliquer ce qu’ils invalideraient. **Trace :** `E18`, `E21`; `MINI-10`; `REV-M10`. |

### M11 — Construire un programme

| Séquence | Parcours d’apprentissage |
|---|---|
| M11.1 — Décomposer une consigne (INT01) | **Exemple :** distinguer données, résultat demandé, étapes et tests. **Pratique :** annoter une consigne courte avant d’écrire le code. **Transfert :** planifier une tâche de comptage différente. **Autonomie :** rendre un plan vérifiable sans solution fournie. **Trace :** `E11`; `MINI-11`; `REV-M11`. |
| M11.2 — Choisir les structures (INT02) | **Exemple :** relier données, répétition et décision aux structures déjà apprises. **Pratique immédiate :** choisir les outils pour un problème nouveau et justifier chaque choix. **Transfert :** résoudre un contexte différent sans notion non enseignée. **Autonomie :** planifier la structure avant de coder. **Trace :** `E11`; `MINI-11`; `REV-M11`. |
| M11.3 — Modifier sans régression (INT03) | **Exemple :** repérer le contrat qui ne doit pas changer dans un programme partiellement fourni. **Pratique immédiate :** modifier un seuil ou une donnée puis vérifier les cas prévus. **Transfert :** modifier un extrait dans un contexte nouveau. **Autonomie :** expliquer le changement et relancer les tests. **Trace :** `E11`; `MINI-11`; `REV-M11`. |
| M11.4 — Écrire et vérifier seul (INT04) | **Exemple bref :** rappeler le cycle plan → code → tests → explication sans ajouter de notion. **Pratique :** écrire un petit programme neuf, sans cartes, starter ni indice; tester une entrée normale et une limite. **Transfert :** reprise différée sur un contexte différent. **Critère :** exigences, résultats et explication cohérents; la correction syntaxique est évaluée séparément de la logique. **Trace :** `E11`; `MINI-11`; `REV-M11`. |

## Règles de remédiation

| Symptôme observé | Action immédiate | Nouvelle preuve requise |
|---|---|---|
| Erreur de lecture d’une valeur ou d’une sortie | Réduire l’extrait à 2–3 lignes, tracer chaque instruction, puis réintroduire le contexte. | Prédiction correcte sur des noms et valeurs inédits. |
| Bonne réponse avec cartes, difficulté en code | Garder les cartes facultatives; faire produire une ligne de code à la fois avec un exemple différent, puis retirer le starter. | Code textuel autonome; la réussite visuelle reste une preuve distincte. |
| Erreur qui se répète malgré une explication | Faire comparer une réponse plausible et une réponse correcte; demander de verbaliser l’indice décisif. | Choix justifié et application à un cas proche, puis un cas de transfert. |
| Réussite immédiate, échec différé | Réactiver le concept en micro-rappel, pas par répétition du même item. | Résolution différée d’un item à surface différente. |
| Difficulté sur une tâche intégrée | Isoler le sous-problème en cause sans effacer le plan ou le travail déjà correct. | Sous-compétence vérifiée, puis retour à la tâche intégrée. |

## Décisions à valider

1. Confirmer le regroupement des objectifs en 11 modules sans renuméroter les identifiants.
2. Vérifier le niveau de langue, les durées réelles et la charge d’écriture avec des élèves de Seconde.
3. Confirmer qu’une reprise différée de 3–7 jours est réaliste; sinon, retenir un délai manuel explicite.
4. Choisir les fiches réellement réutilisées après revue humaine; la présence d’un nom de fiche dans ce document ne valide pas son contenu.
5. Valider séparément les critères de code autonome et ceux d’activités visuelles.
