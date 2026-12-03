# Décisions en attente de validation humaine

Ce registre sépare les constats de l’audit des décisions de conception. Aucune
proposition ci-dessous n’est une décision déjà prise ni une modification de
contenu de production.

## Résultats à valider

- Périmètre de production : **119 activités uniques** — 54 Python et 65
  mathématiques; **111 vertes, 6 orange et 2 rouges** selon la grille de cet
  audit.
- Le périmètre mathématique compte **7 activités non vertes** (5 orange et 2
  rouges); le périmètre Python compte une activité orange (`cargo-boss`).
- Deux activités rouges : `math-numbers-boss` et
  `math-geometry-debug-alignment`.
- Six activités orange : `cargo-boss` et cinq activités mathématiques.
- Les six exercices du Laboratoire Variables forment un périmètre local
  distinct; ils ne s’ajoutent pas aux 119 activités.
- **41 activités** sont liées aux fonctions par au moins un critère d’inventaire
  (solution, étiquette de compétence ou quiz). Cela ne signifie pas que les 41
  demandent de définir une fonction.

## Décisions de contenu et de validation

| Sujet | Décision attendue | Risque si elle reste ouverte | État |
|---|---|---|---|
| `math-numbers-boss` | Confirmer les rôles de `n` et `capacite`, l’interprétation de « boîtes complètes », le sens et l’ordre du tuple, la contrainte d’entrée et l’exemple distinct des tests. | L’élève peut ne pas savoir quelle valeur représente chaque paramètre ni comment interpréter le résultat. | À valider humainement |
| `math-numbers-boss` — cas limites | Décider si `n` doit être entier non négatif et si la capacité est un entier strictement positif; confirmer le cas de zéro objet et sa cohérence avec validation/tests. | Le contrat visible pourrait être plus strict ou plus large que les cas acceptés. | À valider humainement |
| `math-geometry-debug-alignment` | Choisir le nom canonique (`lignes` ou `alignes`) et la condition géométrique de référence; aligner starter, validation, fixture et tests dans une passe ultérieure. | L’élève peut corriger une variable sans satisfaire la validation, ou inversement. | À valider humainement |
| `cargo-boss` | Décider si le boss évalue uniquement la somme ou doit aussi détecter des réserves faibles. Si l’alerte reste, définir seuil, représentation du résultat et cas de test. | Le contexte annonce une capacité non vérifiée par le contrat actuel. | À valider humainement |
| Activités mathématiques orange | Vérifier les unités, les grandeurs, l’ordre des coordonnées et l’alignement des exemples avec le calcul demandé pour les cinq activités listées dans [07 — Avant / Après](./07-before-after-statements.md). | Une difficulté de formulation ou de contexte peut être confondue avec une difficulté Python. | À valider humainement |
| Laboratoire Variables | Confirmer le niveau d’aide souhaité à chaque étape; conserver si utile une aide progressive disponible sur demande plutôt qu’une réponse révélée avant la tentative. | Une aide trop directe peut empêcher la récupération autonome; une aide trop faible peut bloquer le débutant. | À valider humainement |
| Classes Vert / Orange / Rouge | Faire confirmer les critères et les statuts par une personne connaissant le niveau réel des élèves; un statut Vert n’est pas une certification de compréhension. | Les couleurs pourraient être prises à tort pour un verdict automatique objectif. | À valider humainement |
| Heuristiques de la page QA | Confirmer que chaque alerte reste non bloquante et doit être interprétée dans son contexte. | Les expressions régulières peuvent générer faux positifs et faux négatifs. | À valider humainement |

## Contenus futurs hors périmètre de production

Les éléments ci-dessous sont des propositions documentées, pas des
fonctionnalités actuellement déployées ni des activités ajoutées au catalogue :

- **21 exercices uniques** proposés : EX-01 à EX-11 sont repris sous E01 à E11,
  puis E12 à E21 complètent la série. Ne pas additionner ces étiquettes reprises
  comme s’il s’agissait de 32 exercices; aucun n’est une activité de production
  sans intégration et validation séparées.
- **28 sujets ou formes d’évaluation** documentés; la présence d’un corrigé ne
  prouve ni l’implémentation, ni l’exécution, ni la validation auprès d’élèves.
- **Cinq storyboards visuels proposés**, V2 à V6. V1 désigne le Laboratoire
  Variables existant; une proposition textuelle de débogage est également
  documentée.

Avant de promouvoir un exercice, une évaluation ou un storyboard, décider de son
objectif observable, de son statut (proposé ou implémenté), de sa source de
vérité et de la validation humaine attendue.

## Cadre de décision et suivi

Pour chaque arbitrage, enregistrer :

1. le décideur et la date;
2. l’option retenue et sa justification pédagogique;
3. les critères de réussite observables auprès d’élèves débutants;
4. les tests ou cas limites à aligner;
5. la passe distincte autorisée pour modifier le contenu de production.

**État global :** aucune proposition n’est approuvée par défaut. Les contenus
utilisés par les élèves, leurs validations, solutions et parcours restent
inchangés tant que chaque décision n’a pas été explicitement validée.
