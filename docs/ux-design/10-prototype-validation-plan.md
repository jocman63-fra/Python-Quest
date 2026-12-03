# Plan de prototypage et de validation humaine

## Règle de portée

Prototyper et valider un modèle avant sa généralisation. Ce plan n'autorise pas de modification de l'application dans cette mission. Les documents pédagogiques, évaluations et modèles restent proposés jusqu'à approbation humaine. Aucun test humain n'a été réalisé pendant cet audit.

## Ordre proposé

| Rang | Prototype | Pourquoi maintenant | Tâches à observer | Risque à contrôler |
|---|---|---|---|---|
| 1 | Construction visuelle minimale / Variable Lab | Quatre retours antérieurs signalent compréhension, correction, champs et surcharge. | Comprendre mission, placer une carte, corriger, expliquer nom et valeur. | Simplifier au point de cacher l'aide ou le lien sémantique. |
| 2 | Programmation autonome | Vérifier le transfert au-delà des cartes. | Lire l'énoncé, écrire une affectation simple, exécuter, interpréter retour. | Confondre erreur Python et erreur d'interface. |
| 3 | Question / prédiction | Tester compréhension sans manipuler les cartes. | Prédire résultat, répondre, vérifier et expliquer. | Feedback qui donne la réponse sans enseigner. |
| 4 | Débogage | Tester récupération et messages d'erreur. | Repérer un symptôme, modifier, relancer, expliquer. | Trop d'indices ou perte du code. |
| 5 | Visualisation ciblée | Justifier l'utilité d'une visualisation avant d'afficher plusieurs panneaux. | Suivre une valeur/branche/itération et relier le changement au code. | Animation inaccessible ou décorative. |
| 6 | Contrôle / bilan | À prototyper après accord sur les modes d'évaluation et les objectifs. | Comprendre règles, naviguer, répondre, terminer et interpréter bilan. | Mélanger entraînement chronométré et évaluation de maîtrise. |

Le modèle Leçon courte se valide au moment de concevoir le prototype concerné et peut être testé comme écran d'entrée au premier prototype. Il n'est pas nécessaire de créer un prototype séparé avant les activités.

## Participants et protocole

Recruter des élèves débutants correspondant au public prévu, en variant expérience de lecture et besoins d'accessibilité lorsque cela est possible et consenti. Ne pas inférer de diagnostic. Demander l'autorisation appropriée pour observation/enregistrement ; éviter de collecter des données non nécessaires.

Pour chaque prototype :

1. Donner seulement le contexte normalement fourni par l'écran.
2. Demander à l'élève de verbaliser ce qu'il pense devoir faire, sans expliquer la réponse.
3. Observer première action, hésitations, retours, demandes d'aide et correction.
4. Après la tâche, demander ce qui s'est passé et pourquoi.
5. Distinguer blocage d'interface (ne sait pas où/quoi faire) de difficulté conceptuelle (comprend l'action mais pas la notion).
6. Répéter avec clavier et, selon l'environnement, lecteur d'écran/tactile. Ne pas extrapoler d'un profil à tous les élèves.

Un essai modéré n'est pas une preuve de conformité ni de maîtrise différée.

## Mesures qualitatives et seuils opérationnels

Pour chaque élève et chaque tâche, consigner :

- compréhension de la mission avec ses mots ;
- première action pertinente et délai approximatif ;
- demandes d'aide non sollicitées ;
- erreurs et réussite de correction ;
- réponse à « que s'est-il passé ? » ;
- distraction explicitement remarquée ;
- blocage classé interface / concept / prérequis / autre ;
- navigation clavier, focus, annonces, zoom ou largeur selon scénario.

Le repère **30 secondes** est un signal à observer, pas une loi : noter si l'élève commence une action pertinente dans ce délai et pourquoi il ne le fait pas, sans transformer cela en score isolé. Le prototype avance si les novices comprennent quoi faire, peuvent corriger une erreur, et décrivent le résultat sans aide excessive ; les critères propres à chaque tâche restent nécessaires.

## Questions humaines de séparation des causes

- « Que dois-tu faire en premier ? » — consigne/hiérarchie ou prérequis.
- « Montre comment retirer ou corriger la carte. » — découvrabilité de l'interaction.
- « Que mettrais-tu dans ce champ ? Pourquoi ? » — ambiguïté du champ ou notion de nom/valeur.
- « Sans les cartes, que signifie `energie = 100` ? » — transfert conceptuel.
- « Qu'est-ce qui vient de se passer ? » — interprétation du feedback.
- « Où es-tu et comment quittes-tu cet écran au clavier ? » — orientation/focus/sortie.

## Accessibilité et décision

Dans chaque prototype concerné, vérifier 320 px, zoom 200 %, focus visible, ordre clavier, lecteur d'écran, mouvement réduit, contraste et taille de cible. Noter les combinaisons appareil/technologie réellement utilisées. Si une vérification n'a pas pu être faite, laisser le statut « non vérifié ».

Après chaque tour, décider **conserver / modifier / retirer** une proposition, citer les observations et limites, puis retester les changements critiques. Ne pas conclure que l'interface a causé une difficulté si l'observation ne permet pas de la distinguer d'un prérequis manquant. Ne pas conclure qu'une tâche est maîtrisée grâce à un exercice visuel : l'écriture autonome et la consolidation différée nécessitent des preuves séparées.
