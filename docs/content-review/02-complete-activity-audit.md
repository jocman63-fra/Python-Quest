# Matrice complète de clarté des activités

## Périmètre et comptage

La source canonique et l’inventaire existant donnent **119 activités de
production uniques** : 54 Python et 65 mathématiques, dont 13 boss (6 Python,
7 mathématiques). Les six exercices du Laboratoire Variables sont recensés à
part, soit **125 activités actuellement présentes** pour la revue. Les exercices
et évaluations de conception pédagogique restent des propositions distinctes,
non comptées comme fonctionnalités.

Les constats portent sur les contrats réellement attendus, pas sur les seuls
titres. Les fiches de cours, données, starters, exemples, validateurs, fixtures,
variantes et tests ont été rapprochés dans les limites indiquées. Pour les quiz,
une solution Python et un starter ne sont pas applicables; leur réponse,
explication et règles de validation ont été comparées.

**Légende :** `G` = Vert; `O` = Orange; `R` = Rouge. `P0` = bloquant/contradictoire;
`P1` = contrat ou tâche notablement incomplet; `P2` = amélioration éditoriale.
Les résumés de contrat ci-dessous sont des synthèses, pas des citations
littérales. La page QA restitue les champs actuels verbatim depuis le catalogue.

## Python — 54 activités, 6 boss

| ID — titre | Type / niveau / boss | Données et action → résultat attendu | Rappel / exemple; alignement | Classe |
|---|---|---|---|---|
| `pix-hello` — Premier signal | Code / guidé / non | Afficher exactement « Bonjour PIX » | `print`, guillemets; exemple distinct, sortie exacte testée | G |
| `pix-status` — État du système | Code / guidé / non | Créer `pix_etat="actif"` et l’afficher | Affectation, texte, `print`; validation et référence alignées | G |
| `pix-print-quiz` — Vérification rapide | QCM / guidé / non | Choisir l’instruction affichant « Salut » | Réponse normalisée et testée; N/A starter Python | G |
| `pix-label` — Étiquette de PIX | Code / application / non | `prefixe="Salut"`, `nom="PIX"` → construire et afficher le message | Concaténation/espace; f-string acceptée | G |
| `pix-predict` — Prédiction d’écran | QCM / prédiction / non | Prédire la valeur affichée de `etat` | Valeur de variable vs affichage; réponse testée | G |
| `pix-debug-case` — Répare le signal | Débogage / non | Corriger `Print` et afficher « PIX prêt » | Sensible à la casse; solution testée | G |
| `pix-battery` — Charge de secours | Code / application / non | 65 + 35 → `niveau_final=100` et affichage | Addition; exemple distinct, aligné | G |
| `pix-console` — Console autonome | Code / maîtrise / non | Créer et afficher l’alerte demandée | Variable texte et `print`; pas d’exemple, aligné | G |
| `pix-boss` — Réveil complet | Code / boss / oui | Calculer 100, définir l’état prêt et afficher le départ | Variables et calcul; solution et variantes testées | G |
| `gate-if` — Badge d’accès | Code / guidé / non | Badge vrai → afficher « SAS OUVERT » | `if`, indentation; exemple et validation alignés | G |
| `gate-single` — Chemin de secours | Code / guidé / non | Badge faux → consigne de vérification | `if/else`; variante équivalente testée | G |
| `gate-else` — Mode de secours | Code / guidé / non | Badge faux → afficher « ACCÈS REFUSÉ » | `else`; exemple et validation alignés | G |
| `gate-elif` — Trois niveaux d’alerte | Code / application / non | Voyant orange → `decision="patienter"` | Comparaisons et `elif`; aligné | G |
| `gate-multi` — Contrôle des opérateurs | QCM multiple / non | Choisir les sens de `and` et `or` | Ensemble exact de réponses validé | G |
| `gate-debug-colon` — Répare le verrou | Débogage / non | Réparer la condition et afficher « AUTORISÉ » | Deux-points et indentation; aligné | G |
| `gate-combined` — Deux autorisations | Code / application / non | Badge et énergie vrais → afficher « GO » | `and`; tests couvrent les valeurs spécifiées | G |
| `gate-predict` — Prédiction du sas | QCM prédiction / non | `niveau=2`, test `>3` → branche « bas » | Branche fausse; réponse testée | G |
| `gate-boss` — Sas de sortie | Code / boss / oui | Badge, énergie 80, niveau 2 → décision et autorisation | `and`, seuils, branches; tests et livrable concordent | G |
| `loop-for` — Répéter un signal | Code / guidé / non | Afficher « bip » trois fois | `for`, `range(3)`; contrat de sortie vérifié | G |
| `loop-range` — Lecture du chronomètre | QCM / non | Nombre de valeurs de `range(4)` | Borne finale exclue; réponse testée | G |
| `loop-counter` — Compte les secondes | Code / guidé / non | `range` → `[1,2,3,4]` | Borne exclue, `append`; aligné | G |
| `loop-predict` — Prédiction temporelle | QCM prédiction / non | Dernière valeur de `range(2,5)` → 4 | Borne exclue; réponse testée | G |
| `loop-total` — Additionne les secondes | Code / application / non | `[2,3,5]` → `total=10` | Accumulateur et boucle; aligné | G |
| `loop-debug` — Débloque le compte à rebours | Débogage / non | Corriger le pas pour finir à zéro et afficher « départ » | Condition `while`; fixture concordante | G |
| `loop-while` — Attends le bon signal | Code / application / non | `cycle=0` → incrémenter jusqu’à 3 | Condition d’arrêt et mise à jour; aligné | G |
| `loop-navigation` — Trace la route | Code / maîtrise / non | Construire `[0,2,4,6]` avec `for` et `range` | Pas de `range`; pas d’exemple, aligné | G |
| `loop-boss` — Relance le temps | Code / boss / oui | `compter(durees)` → somme sur plusieurs listes | `return`; trois cas dont liste vide | G |
| `function-define` — Premier outil | Code / guidé / non | `double(n)` → renvoyer le double | Fonction, paramètre, `return`; appels 4 et 0 testés | G |
| `function-quiz` — Les pièces d’une fonction | QCM / non | Identifier le rôle de `return` | Valeur réutilisable vs affichage; réponse testée | G |
| `function-greet` — Salutation personnalisée | Code / guidé / non | `saluer(nom)` → renvoyer le salut et le nom | Paramètre et `return`; Mina et PIX testés | G |
| `function-predict` — Prédis le résultat | QCM prédiction / non | `ajouter(4)` pour `x+3` → 7 | Argument et calcul; réponse testée | G |
| `function-temperature` — Convertisseur de bord | Code / application / non | `celsius_vers_kelvin(c)` → `c+273` | Paramètre, addition, `return`; deux appels testés | G |
| `function-debug-indent` — Répare le module | Débogage / non | Corriger `cube(n)` pour obtenir 27 à l’appel 3 | Bloc de fonction; aligné | G |
| `function-max` — Choisis la meilleure énergie | Code / application / non | `meilleure(a,b)` → renvoyer le plus grand | Comparaison; égalité comprise, variante `max` testée | G |
| `function-message` — Message automatique | Code / maîtrise / non | `message_etat(nom)` → renvoyer le texte attendu | Paramètre et concaténation; deux appels testés | G |
| `function-boss` — Outils de PIX | Code / boss / oui | `diagnostic(energie)` → état selon seuil 20 | Condition et retour; quatre valeurs testées | G |
| `cargo-list` — Liste de départ | Code / guidé / non | Créer une liste ordonnée de quatre objets | Liste/chaînes; exemple et validation alignés | G |
| `cargo-index-quiz` — Index du cargo | QCM / non | Trouver l’indice du premier élément | Index zéro; réponse testée | G |
| `cargo-append` — Ajoute une réserve | Code / guidé / non | Ajouter `batterie` à la liste existante | `append`; aligné | G |
| `cargo-multiple` — Capacité de chargement | QCM multiple / non | Choisir les propriétés des listes et dictionnaires | Ensemble exact validé | G |
| `cargo-dictionary` — Fiche de la réserve | Code / application / non | Créer `batterie` avec nom et quantité 4 | Dictionnaire; aligné | G |
| `cargo-debug-index` — Répare l’étiquette | Débogage / non | Corriger `premier` pour obtenir oxygène | Index zéro; aligné | G |
| `cargo-count` — Compte les caisses | Code / application / non | Quatre réserves → `len` vaut 4 | Longueur; aligné | G |
| `cargo-manifest` — Manifeste autonome | Code / maîtrise / non | Créer une liste ordonnée PIX, oxygène, carte | Ordre explicite; pas d’exemple, aligné | G |
| `cargo-boss` — Cargo prêt | Code / boss / oui | `bilan(stock)` renvoie la somme des quantités | Le contexte annonce aussi un signalement de réserves faibles, non testé | O · P1 |
| `mars-status` — Annonce de départ | Code / guidé / non | Créer et afficher « Cap sur Mars » | Variable texte et `print`; aligné | G |
| `mars-predict` — Prédiction de trajectoire | QCM prédiction / non | Dernière valeur de `range(1,4)` → 3 | Borne exclue; réponse testée | G |
| `mars-checklist` — Étapes de navigation | Code / guidé / non | Boucle → `[1,2,3]` | `range`, `append`; variante testée | G |
| `mars-short` — Vocabulaire Python | QCM réponse courte / non | Nommer le mot-clé qui renvoie une valeur | `return`; réponse normalisée | G |
| `mars-function` — Calcul de distance | Code / application / non | `distance_totale(etapes)` → somme | Boucle, accumulateur, retour; liste vide testée | G |
| `mars-debug-types` — Répare l’afficheur | Débogage / non | Corriger texte/nombre et afficher « Jour 4 » | `str` ou f-string; variantes alignées | G |
| `mars-launch` — Contrôle autonome | Code / maîtrise / non | Énergie 90 → `autorisation=True` si ≥70 | Comparaison; aligné | G |
| `mars-crew` — Compte l’équipage | Code / application / non | `compter_equipage(noms)` → nombre de noms | `len`; liste vide et liste remplie testées | G |
| `mars-boss` — Arrivée sur Mars | Code / boss / oui | `atterrissage(etapes,energie)` → « ok » ou « attente » | Boucle, seuil, retour; cas et variantes testés | G |

## Mathématiques — 65 activités, 7 boss

Chaque activité figure ci-dessous; les données, unités, actions, résultats,
rappels et alignements sont détaillés dans [06 — Audit des activités
mathématiques](./06-math-context-review.md).

| ID — titre | Données / résultat audité | Classe |
|---|---|---|
| `math-numbers-parity` — Énergie paire ou impaire | 24 unités → booléen pair | G |
| `math-numbers-order` — Priorités opératoires | `3 + 2 ** 3 * 2` → 19 | G |
| `math-numbers-divisors` — Inventaire des diviseurs | 12 → liste ordonnée | G |
| `math-numbers-division` — Quotient et reste | 37 / 5 → quotient 7, reste 2 | G |
| `math-numbers-debug-abs` — Capteur sous zéro | −8 → valeur absolue 8 | G |
| `math-numbers-square-root` — Distance au carré | 144 unités² → longueur 12 unités | O · P2 |
| `math-numbers-prime` — Vérifier un nombre premier | 29, 49, 1, −3 → booléens attendus | G |
| `math-numbers-rounding` — Arrondir une mesure | 1,256 → centième 1,26 | G |
| `math-numbers-rounding-functions` — Bonus : arrondis utiles | 3,7; 3,2; π → trois arrondis | G |
| `math-numbers-boss` — Répartir le matériel | `partager(n, capacite)` → boîtes et reste; contrat insuffisamment explicite | R · P0 |
| `math-percentages-discount` — Réduction du ravitaillement | 80 crédits −15 % → 68 | G |
| `math-percentages-coefficient` — Coefficient multiplicateur | +20 % → 1,2 | G |
| `math-percentages-successive` — Deux évolutions | 100 −10 %, puis +10 % → 99 | G |
| `math-percentages-prediction` — Estimer une part | 20 % de 150 → 30 unités | G |
| `math-percentages-debug-speed` — Vitesse du rover | 36 km / 3 h → 12 km/h | G |
| `math-percentages-input` — Entrée du tableau de bord | 150 km / 2 h → 75 km/h | G |
| `math-percentages-short` — Réduction rapide | Baisse de 20 % → 0,8 | G |
| `math-percentages-fstring` — Bonus : message de facturation | 12,5 € → message formaté | G |
| `math-percentages-boss` — Budget du voyage | Évolutions successives → 99 et 270 | G |
| `math-equations-candidate` — Vérifier une valeur | `3x+5=20`, x=5 → vrai | G |
| `math-equations-substitution` — Substitution | `2x−7=11` → x=9 | G |
| `math-equations-search` — Chercher dans un intervalle | −10..10; `4x+3=11` → `[2]` | G |
| `math-equations-prediction` — Borne de range | `range(2,8)` → 7 | G |
| `math-equations-debug-expression` — Expression du capteur | x=3; `2x+1` → 7 | G |
| `math-equations-solve` — Résoudre ax + b = 0 | Fonction; a=0 → `None` | G |
| `math-equations-identity` — Tester une identité | −3..3 → booléen | G |
| `math-equations-factorisation` — Bonus : différence de carrés | x=7 → 40 | G |
| `math-equations-short` — Développer une expression | x=4; `2(x+3)` → 14 | O · P2 |
| `math-equations-boss` — Retrouver les paramètres | `ax+b=c` → liste ordonnée de solutions | G |
| `math-functions-affine` — Premier modèle | `f(x)=2x+3`; f(5)=13, f(−2)=−1 | G |
| `math-functions-return` — Image et fonction | Distinguer valeur renvoyée / affichée | G |
| `math-functions-table` — Tableau de valeurs | x=−5..5 → 11 images | G |
| `math-functions-prediction` — Image par une parabole | `x²−1`, x=2 → 3 | G |
| `math-functions-debug-inverse` — Protéger l’inverse | x=0 → `None`; x=4 → 0,25 | G |
| `math-functions-sqrt-domain` — Domaine de la racine | x<0 → `None`; sinon racine | G |
| `math-functions-quadratic` — Explorer une trajectoire | −x²+4x+1 → max 5 en x=2 | G |
| `math-functions-short` — Maximum observé | `[2,5,3,4]` → 5 | G |
| `math-functions-lambda-bonus` — Bonus : fonction express | Fonction double par lambda | G |
| `math-functions-boss` — Comparer deux forfaits | A à 5; égalité à 6; B à 7 | G |
| `math-geometry-midpoint` — Milieu du segment | A,B → moyennes coordonnées, tuple ordonné | O · P2 |
| `math-geometry-slope` — Coefficient directeur | 6 / 3 → pente 2 | G |
| `math-geometry-distance` — Distance entre deux points | Deux cas → distance 5 | G |
| `math-geometry-translation` — Translation | (2,−1)+(3,4) → (5,3) | O · P2 |
| `math-geometry-debug-alignment` — Alignement des balises | Trois points alignés → `alignes=True` attendu | R · P0 |
| `math-geometry-parallel` — Comparer deux directions | Pentes non verticales → booléen | G |
| `math-geometry-short` — Distance de référence | (0,0) à (3,4) → 5 | G |
| `math-geometry-boss` — Reconnaître un parallélogramme | Milieux des diagonales → vrai/faux | G |
| `math-statistics-mean` — Temps moyen | 4,5,9 min → 6; vide → `None` | G |
| `math-statistics-outlier` — Moyenne ou médiane ? | Série avec extrême → médiane | G |
| `math-statistics-median` — Valeur centrale | Impair/pair/vide → médiane usuelle | G |
| `math-statistics-frequency` — Fréquence | 12 succès / 40 essais → 0,3 | O · P2 |
| `math-statistics-debug-range` — Parcours des mesures | `[1,2,3,4]` → 10 | G |
| `math-statistics-quartiles` — Quartiles documentés | Convention de rangs, y compris effectif 1 / vide | G |
| `math-statistics-weighted` — Moyenne pondérée | 12×3 et 18×2 → 14,4 min | G |
| `math-statistics-compare` — Comparer deux séries | Moyennes égales; étendues 2 et 6 | G |
| `math-statistics-short` — Étendue | 6,8,13,15 → 9 | G |
| `math-statistics-boss` — Comparer deux équipes | Résumé statistique; vide → `None` | G |
| `math-probability-frequency` — Fréquence observée | 2 / 4 → 0,5; vide → `None` | G |
| `math-probability-coin` — Univers d’une pièce | Pièce équilibrée → 1/2 | G |
| `math-probability-dice` — Deux dés | Somme 7 : 6/36 → 1/6 | G |
| `math-probability-prediction` — Simulation répétée | 48 / 100 → 0,48 | G |
| `math-probability-debug-bound` — Borne du dé | Tirage entier 1..6 inclus | G |
| `math-probability-simulate` — Simuler une pièce | Graine 17 → fréquence reproductible | G |
| `math-probability-short` — Fréquence et pourcentage | 48 / 100 → 48 % | G |
| `math-probability-boss` — Estimer le risque | Essais ≤0 → `None`; résultat [0,1] | G |

## Laboratoire Variables — six exercices locaux

| ID / étape | Données et action → résultat | Aide / alignement / classe |
|---|---|---|
| Découverte | 100 unités; assembler `energie = 100` | Aide donne la disposition complète; validation alignée, O · P1 |
| Transfert | 60 unités; créer `carburant = 60` | Rappel répète le patron entier; validation alignée, O · P2 |
| Compréhension | Ordonner affectation et affichage de 80 | Indice donne l’ordre exact; validation alignée, O · P1 |
| Remplacement | Ordonner les affectations 80 puis 50 et prédire l’affichage | Indice donne la ligne et sa place; validation alignée, O · P1 |
| Complétion | Compléter carburant 60 et batteries 3 | Aide répète les deux réponses; validation alignée, O · P2 |
| Autonomie | Écrire `niveau = 3` sans cartes | Indice donne la structure complète; validation alignée, O · P2 |

Les énoncés proposés pour ces six étapes sont dans [04 — Activités orange](./04-orange-activities.md).
