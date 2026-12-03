# Carte des compétences Python

**Statut :** proposition structurée, relue par IA, à valider humainement. Les liens de prérequis ci-dessous forment un graphe conseillé; ils ne sont pas des verrouillages du logiciel.

## 1. Périmètre et filtres de réduction

**Public :** élève francophone de Seconde débutant en Python, avec besoins possibles de confort de lecture.
**Performance finale visée :** écrire, exécuter, vérifier et expliquer un petit programme Python sans cartes ni solution fournie, puis réutiliser ses principes dans un contexte différent.
**Temps disponible :** non fixé dans le brief. Découper chaque objectif en courtes séquences; ne pas prétendre qu’un temps global est garanti.

Application des trois filtres de réduction :

| Filtre | Choix de conception |
|---|---|
| Exemplaire | Un exemple concret par principe, puis un contexte neuf plutôt que des séries de synonymes. |
| Représentatif | Calculs, messages, décisions et séries de données proches des missions actuelles de PIX et des usages mathématiques de Seconde. |
| Transférable | Enseigner l’état des variables, le flux d’exécution, les conditions d’arrêt et la vérification, pas seulement une recette ou un résultat fixe. |

**Noyau à internaliser :** (1) Python exécute des instructions qui transforment des valeurs; (2) le flux du programme se choisit et se répète avec des règles vérifiables; (3) les fonctions et tests rendent un programme réutilisable et contrôlable.

**Référence, pas mémorisation obligatoire :** catalogue complet des erreurs, syntaxe de fonctions mathématiques, signatures de `math`, détails de tuples/dictionnaires, `None`, `input()`, f-strings et `lambda`. Certains restent des extensions utiles ou du contenu de transfert.

## 2. Audience et critères communs ABCD

- **A — Audience :** débutant de Seconde francophone.
- **B — Behavior :** le verbe observable est précisé dans chaque objectif.
- **C — Condition :** l’aide autorisée (cartes, exemple, starter, ou aucune aide) est annoncée dans l’exercice.
- **D — Degree :** réussite fondée sur le bon comportement dans des cas représentatifs, pas un pourcentage arbitraire.

Les niveaux Bloom sont des repères locaux, pas une progression rigide. Une tâche réussie avec cartes est une preuve de manipulation guidée seulement. Il faut une activité textuelle sans cartes, et une reprise différée dans un autre contexte, pour recueillir des preuves plus fortes de transfert.

## 3. Réseau de prérequis

`→` signifie « facilite et précède normalement »; il ne signifie pas que l’apprenant doit réussir une longue série de tests avant de poursuivre.

```text
EX01–EX04
   └── V01–V05 ──┬── T01–T05 ── CALC01–CALC04
                 └── LOG01–LOG04 ── COND01–COND04
                                      ├── LOOP01–LOOP06
                                      └── FUNC01–FUNC07
V01–V04 + listes ── COLL01–COLL06
CALC + LOOP + COLL ── fonctions de traitement et intégration
DBG01–DBG04 : pratiques transversales; ne bloquent pas le parcours
INT01–INT04 : mobilisent progressivement les éléments ci-dessus
```

Le parcours évite les cycles : les techniques de débogage sont introduites tôt comme habitudes de vérification, puis approfondies dans un module d’application. Le module de débogage n’est pas un prérequis rétroactif. Les extensions (boucles imbriquées, dictionnaires détaillés, tuples, `None`) ne conditionnent pas la réussite du noyau.

## 4. Noyau : 53 objectifs observables

Dans la colonne « preuve / critère », la condition est indiquée avec un résultat concret. Pour les objectifs de compréhension, la preuve peut être une prédiction expliquée; pour les objectifs de création, elle doit inclure du Python exécutable sans cartes.

### A. Lire et exécuter un programme — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| EX01 | Distinguer un programme, une instruction et un commentaire dans un court extrait. | Aucun | Comprendre | Identifie les lignes exécutées et non exécutées sans confondre commentaire et instruction. |
| EX02 | Prévoir l’ordre d’exécution de deux ou trois instructions. | EX01 | Comprendre | Donne les effets dans l’ordre haut-bas sur un exemple inédit. |
| EX03 | Écrire un appel `print()` qui affiche le texte ou la valeur demandée. | EX01, littéraux texte et nombres | Appliquer | Le texte demandé apparaît exactement, sans erreur de syntaxe. |
| EX04 | Relier la sortie affichée à la valeur transmise à `print()`. | EX02–EX03 | Analyser | Distingue le nom de variable de son contenu dans un nouveau cas. |

### B. Variables et affectation — 5 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| V01 | Repérer le nom et la valeur d’une affectation. | EX01–EX02 | Comprendre | Identifie les deux côtés de `nom = valeur` dans un exemple nouveau. |
| V02 | Écrire une affectation correspondant à une consigne. | V01 | Appliquer | La variable porte le nom demandé et contient la bonne valeur à l’exécution. |
| V03 | Utiliser une variable sans guillemets pour réemployer sa valeur. | V02, EX03 | Appliquer | Produit la valeur, et non le texte littéral du nom. |
| V04 | Prédire puis expliquer la valeur après plusieurs affectations ordonnées. | V02–V03, EX02 | Analyser | Donne la dernière valeur affectée et justifie l’ordre. |
| V05 | Choisir un identifiant lisible et valide dans un petit programme. | V01 | Appliquer | Commence par une lettre ou `_`, n’a pas d’espace et n’est pas un mot-clé. |

### C. Valeurs et types — 5 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| T01 | Distinguer un entier d’un nombre décimal (`int` / `float`). | V01 | Comprendre | Classe correctement des valeurs de mesure et de comptage. |
| T02 | Écrire et reconnaître une chaîne (`str`) avec des guillemets. | EX03, V01 | Appliquer | Le texte s’affiche comme texte; le nom de variable reste sans guillemets. |
| T03 | Reconnaître et utiliser `True` et `False` comme booléens. | V01 | Comprendre | N’écrit ni `TRUE` ni `"True"` lorsqu’un booléen est attendu. |
| T04 | Choisir une représentation de type adaptée à une donnée simple. | T01–T03 | Appliquer | Distingue mesure, quantité, texte et état vrai/faux dans un contexte neuf. |
| T05 | Convertir une valeur quand un calcul nécessite un autre type. | T01–T04, CALC02 | Appliquer | Convertit une chaîne numérique valide avant le calcul et évite la confusion texte/nombre. |

### D. Expressions et calculs — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| CALC01 | Former une expression qui combine des variables et des valeurs. | V02, T01 | Appliquer | Le résultat correspond à la relation demandée, pas à une constante copiée. |
| CALC02 | Traduire addition, soustraction, multiplication et division en Python. | CALC01 | Appliquer | Utilise `+`, `-`, `*`, `/` correctement dans une situation nouvelle. |
| CALC03 | Choisir entre `/`, `//` et `%` selon le quotient ou le reste demandé. | CALC02 | Appliquer | Prédit et vérifie quotient et reste pour des valeurs différentes. |
| CALC04 | Prédire un calcul avec puissances et priorités; ajouter des parenthèses si utile. | CALC02 | Analyser | Obtient le résultat attendu et peut indiquer les opérations évaluées d’abord. |

### E. Comparaisons et logique — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| LOG01 | Choisir `=` pour affecter et `==` pour comparer. | V02, CALC01 | Appliquer | Produit une affectation ou un test d’égalité selon la tâche. |
| LOG02 | Écrire une comparaison avec `!=`, `<`, `>`, `<=` ou `>=`. | T01–T03 | Appliquer | La comparaison donne le résultat attendu pour les valeurs frontière incluses/exclues. |
| LOG03 | Prédire si une comparaison ou une expression vaut `True` ou `False`. | LOG02, T03 | Comprendre | Justifie le résultat à partir des valeurs, sans exécuter le code. |
| LOG04 | Combiner ou inverser des tests avec `and`, `or`, `not`. | LOG03 | Appliquer | Gère au moins un cas où une seule condition est vraie et un cas où aucune ne l’est. |

### F. Choix et indentation — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| IF01 | Écrire un `if` dont le bloc s’exécute lorsque le test est vrai. | LOG01–LOG03, EX02 | Appliquer | Exécution vérifiée sur un cas vrai et un cas faux. |
| IF02 | Écrire un `if/else` qui donne une action explicite pour les deux issues. | IF01 | Appliquer | Le bon résultat apparaît pour chaque issue testée. |
| IF03 | Ordonner une chaîne `if/elif/else` pour traiter plusieurs cas mutuellement exclusifs. | IF02, LOG02 | Analyser | Chaque cas représentatif conduit à la branche prévue, dont les bornes. |
| IF04 | Indenter les instructions qui appartiennent à une branche. | EX01–EX02 | Appliquer | Le programme s’exécute et l’instruction est dans le bloc voulu. |

### G. Répétitions — 6 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| LOOP01 | Choisir une boucle `for` pour répéter une action sur une suite connue. | V01–V03, EX02 | Appliquer | Chaque valeur de la suite est traitée une fois. |
| LOOP02 | Construire `range()` avec des bornes adaptées et prévoir sa borne finale exclue. | LOOP01, CALC02 | Appliquer | Produit exactement les valeurs demandées sur deux intervalles différents. |
| LOOP03 | Faire évoluer un compteur pour compter les tours d’une boucle. | V02, LOOP01 | Appliquer | Le compteur final correspond au nombre d’événements dans un nouveau cas. |
| LOOP04 | Initialiser puis mettre à jour un accumulateur dans une boucle. | V02, CALC02, LOOP01 | Appliquer | Le total est correct pour plusieurs séries, dont une série vide si le contrat le prévoit. |
| LOOP05 | Choisir une boucle `while` quand la répétition dépend d’un test. | LOG03, V02 | Appliquer | Le programme continue tant que le test est vrai. |
| LOOP06 | Identifier et écrire la mise à jour qui garantit une condition d’arrêt. | LOOP05, V04, CALC02 | Analyser | Le cas normal s’arrête; un test prudent confirme l’absence de boucle infinie. |

### H. Fonctions — 7 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| FUNC01 | Définir une fonction simple avec `def` et un corps indenté. | EX02, IF04 | Appliquer | Le nom et le corps correspondent à la tâche. |
| FUNC02 | Appeler une fonction et prédire quand son corps s’exécute. | FUNC01 | Comprendre | Distingue définition et appel dans un extrait nouveau. |
| FUNC03 | Associer les paramètres déclarés aux arguments transmis. | FUNC01–FUNC02, V01 | Appliquer | Deux entrées différentes produisent des résultats cohérents. |
| FUNC04 | Renvoyer une valeur calculée avec `return`. | FUNC01–FUNC03, CALC01 | Appliquer | L’appel est réutilisable dans une variable ou un autre calcul. |
| FUNC05 | Choisir entre afficher avec `print()` et renvoyer avec `return`. | EX03, FUNC04 | Analyser | Le résultat est réutilisable quand la consigne le demande. |
| FUNC06 | Repérer qu’un nom créé dans une fonction est local à son exécution. | FUNC01, FUNC04 | Comprendre | Explique pourquoi l’appelant doit recevoir une valeur par `return`. |
| FUNC07 | Combiner et tester une fonction sur plusieurs entrées, dont une valeur frontière. | FUNC03–FUNC05 | Évaluer | Les cas d’essai ciblent comportement nominal et limite; l’explication cite l’écart attendu. |

### I. Listes et parcours — 6 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| COLL01 | Créer une liste ordonnée d’éléments. | T01–T03, V02 | Appliquer | Le contenu et l’ordre sont exacts. |
| COLL02 | Accéder à un élément avec un index à partir de zéro. | COLL01 | Appliquer | Lit le premier, un élément intermédiaire et reconnaît un index hors limites. |
| COLL03 | Utiliser `len()` pour obtenir le nombre d’éléments et vérifier les bornes. | COLL01–COLL02 | Appliquer | N’utilise pas le nombre d’éléments comme dernier index. |
| COLL04 | Ajouter ou modifier une valeur et prédire l’état de la liste. | COLL01 | Appliquer | L’état final comprend une modification et conserve l’ordre attendu. |
| COLL05 | Parcourir une liste pour traiter chaque élément. | COLL01, LOOP01 | Appliquer | Chaque élément est traité une fois dans un nouveau contexte. |
| COLL06 | Chercher une valeur par parcours ou test d’appartenance. | COLL05, LOG03 | Appliquer | Retourne le bon résultat si la valeur est présente et absente. |

### J. Débogage et tests — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| DBG01 | Lire le type d’une erreur et la ligne indiquée pour formuler une hypothèse. | EX01–EX02 | Analyser | Relie un indice visible à une cause plausible, sans apprendre une liste par cœur. |
| DBG02 | Corriger une erreur de syntaxe ou d’indentation et relancer un test ciblé. | IF04, FUNC01 | Appliquer | Le programme s’exécute et le cas fautif est vérifié. |
| DBG03 | Distinguer `NameError`, `TypeError` et `IndexError` dans des cas courts. | V01, T01–T05, COLL02 | Analyser | Repère la cause et effectue une correction locale cohérente. |
| DBG04 | Écrire ou choisir plusieurs tests simples pour vérifier une hypothèse. | CALC01, LOG02, FUNC07 | Évaluer | Inclut un cas normal et un cas limite pertinent; compare résultat obtenu et attendu. |

### K. Intégration — 4 objectifs

| ID | Objectif mesurable (B) | Prérequis | Bloom | Preuve / critère (C + D) |
|---|---|---|---|---|
| INT01 | Décomposer une consigne en données, étapes, résultat et tests. | EX01–DBG04, avec aide | Analyser | Le plan représente toutes les parties essentielles du problème. |
| INT02 | Choisir et combiner les structures déjà apprises pour résoudre une tâche. | Variables, logique, conditions et boucles; listes/fonctions si nécessaires | Créer | La solution répond à chaque contrainte sans notion non enseignée. |
| INT03 | Lire puis modifier un programme partiellement fourni sans détruire son comportement attendu. | INT01–INT02 | Appliquer | Explique le changement et réussit les cas prévus. |
| INT04 | Écrire, exécuter, tester et expliquer un petit programme sans cartes ni solution. | INT01–INT03 | Créer | Réussite indépendante sur une consigne nouvelle; reprise ultérieure séparée requise pour le transfert durable. |

## 5. Extensions et exclusions provisoires

| Élément | Proposition | Motif |
|---|---|---|
| Tuples et dictionnaires | Extensions après la maîtrise des listes simples. | Utiles, déjà présents dans les activités; leur structure s’ajoute à un socle qui n’en dépend pas. |
| `None` | Vocabulaire de référence et cas limites de fonctions, après `return`. | Ne pas confondre une absence de résultat avec `False` ou `0`. |
| Boucles / conditions imbriquées | Extension de transfert, pas seuil de maîtrise initial. | Charge d’indentation et de suivi d’état plus importante. |
| `input()` et conversions | Extension d’application après variables et types. | La saisie introduit une nouvelle source d’erreurs et arrive déjà dans le contenu mathématique. |
| Commentaires | Reconnaissance et usage ponctuel pour annoter. | Utiles à la lecture; ne pas confondre commentaire et instruction. |
| `lambda`, f-strings, compréhensions, classes, exceptions détaillées | Référence ou activités spécialisées, hors noyau initial. | Non nécessaires pour atteindre la performance finale annoncée. |
| Résultat de cartes / Parsons | Preuve de reconnaissance ou de manipulation guidée seulement. | La construction autonome en Python reste une preuve distincte. |

La liste est une réduction de conception, pas un jugement sur la valeur des contenus existants. Aucun cours ni exercice existant n’est supprimé.
