# Décisions UX à valider

## Synthèse rapide

### L'interface actuelle est-elle trop chargée ?

**Elle présente des signes crédibles de surcharge.** L'inspection du code montre plusieurs informations et commandes pouvant coexister. Quatre difficultés antérieures du Laboratoire Variables renforcent ce risque. Aucun nouvel essai humain n'a été mené ; ce constat justifie un prototype, pas une conclusion universelle.

### Que réduire dans la vue principale ?

Recommander de sortir de la zone de tâche les statistiques, l'historique, la maîtrise détaillée, la navigation secondaire, la console vide et les états de mémoire/radiographie sans rapport avec l'objectif immédiat. Ne pas supprimer leur accès quand ils sont utiles.

### Que garder disponible ou différer ?

- **Sur demande :** indice, cours long, vocabulaire et commandes d'aide.
- **Après action :** sortie/erreur, feedback, code Python issu des cartes et mémoire utile à la notion.
- **Toujours accessible :** mission, zone active, action principale, correction d'erreur, sortie de l'écran, réglages de confort et navigation clavier.

### Combien de modèles ?

**Six** : leçon courte ; question/prédiction ; construction visuelle ; programmation autonome ; débogage ; visualisation ciblée. Le contrôle scolaire réutilise le modèle question ou éditeur en mode évaluation avec règles et bilan dédiés. Cela garde le système sobre sans confondre entraînement et évaluation.

### Faut-il un Mode Focus ?

**À prototyper seulement si la hiérarchie simple ne suffit pas.** Le mode doit être facultatif, réversible, ne pas forcer le plein écran, conserver le travail, les réglages, l'aide autorisée et une sortie évidente. Il ne doit pas piéger le clavier.

### Que corriger / prototyper en premier ?

1. Première tâche du Variable Lab et compréhension de la consigne.
2. Retrait et correction d'une carte mal placée.
3. Distinction nom / valeur.
4. Focus clavier et gestion des dialogues à vérifier.
5. Éditeur autonome, prédiction, débogage et visualisations ensuite.

## Ce qui peut être conservé

- Les objectifs, ordre et progression pédagogique existants : cet audit n'en modifie pas le contenu.
- La possibilité de consulter les cours et réglages de confort, à condition de les rendre accessibles sans concurrence excessive.
- Le glisser-déposer comme option rapide, mais jamais comme seul moyen de construire.
- Les activités guidées, le code Python réel, les retours d'exécution et le récit lorsqu'ils servent l'apprentissage.
- La navigation de parcours et la progression, sous une forme compacte.

## Décisions du propriétaire avant développement

1. Valider que la première activité du Lab vise réellement la découverte de variable, et préciser les prérequis attendus.
2. Choisir les informations qui restent dans le premier écran et celles révélées après la première action.
3. Valider la stratégie de correction (retirer, déplacer, annuler) et sa disponibilité au clavier/tactile.
4. Décider si la prédiction est un type de question dans le même modèle, et séparer clairement l'entraînement de l'évaluation.
5. Décider quelles aides sont permises dans chaque forme de contrôle et quand le corrigé apparaît.
6. Choisir si le Mode Focus est nécessaire après essai du modèle minimal.
7. Confirmer appareils, lecteurs d'écran et navigateurs à couvrir avant toute déclaration d'accessibilité.

## Ordre de prototype

Commencer par la construction visuelle minimale, puis programmation autonome, prédiction, débogage, visualisation ciblée et enfin contrôle/bilan. Valider chaque prototype avant de l'étendre aux 119 activités ou au programme pédagogique.

## Limites à garder visibles

- Aucun test humain UX ou accessibilité n'a été effectué pendant cette mission.
- Aucune approbation UX n'est revendiquée.
- Les documents pédagogiques consultés sont des propositions à valider humainement.
- L'interro chronométrée existante est un entraînement et ne prouve pas que les évaluations scolaires proposées sont implémentées.
- Aucune fonctionnalité applicative n'a été modifiée ; ce rapport ne prétend pas que les difficultés signalées sont corrigées.

Pour le détail des preuves, de la matrice, du backlog et des tests, voir [01-current-interface-audit.md](./01-current-interface-audit.md), [04-visibility-matrix.md](./04-visibility-matrix.md), [09-prioritized-ux-backlog.md](./09-prioritized-ux-backlog.md) et [10-prototype-validation-plan.md](./10-prototype-validation-plan.md).
