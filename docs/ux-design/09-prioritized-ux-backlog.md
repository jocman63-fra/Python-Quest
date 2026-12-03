# Backlog UX priorisé

## Comment lire les priorités

- **P0** : difficulté pouvant bloquer l'action ou empêcher une interaction essentielle ; confirmer rapidement et corriger avant généralisation.
- **P1** : friction de hiérarchie, compréhension ou accessibilité avec impact important.
- **P2** : amélioration d'harmonisation qui n'empêche pas la tâche.

Les statuts distinguent : **retour utilisateur antérieur**, **risque d'inspection du code**, **à tester**. Aucun item n'est présenté comme résolu.

## P0 — Bloquant ou candidat bloquant

| Écran | Problème / preuve | Proposition | Impact / risque | Prérequis | Critère d'acceptation |
|---|---|---|---|---|---|
| Premier exercice Variable Lab | **Retour antérieur :** élève ne comprenait pas la tâche au milieu de lignes, commandes, termes et choix. Non reproduit ici. | Prototyper une étape minimale : mission concrète, cartes requises, zone et Tester ; aides et détails différés. | Impact très élevé ; risque de retirer un rappel nécessaire. | Définir l'objectif exact de cette première activité avec propriétaire pédagogique. | Des novices expliquent la tâche avec leurs mots et tentent une action pertinente sans aide non sollicitée ; distinguer incompréhension de consigne et prérequis manquant. |
| Retrait de carte | **Retour antérieur :** erreur de placement difficile à corriger. Le code offre retrait après sélection, donc l'absence de fonction n'est pas établie. | Rendre la correction découvrable près de la carte et tester retirer, déplacer, annuler au clavier et au toucher. | Impact élevé ; risque de surcharger le constructeur. | Clarifier l'état sélectionné et les mécanismes existants. | Un novice corrige un placement erroné sans perte d'autres cartes ; les alternatives clavier/tactile sont identifiables. |
| Focus de l'éditeur / dialogues | **Risque d'inspection :** textarea avec outline retiré ; focus/dialogues hétérogènes. Échec réel non encore mesuré. | Vérifier parcours clavier puis spécifier focus visible, entrée, sortie et restauration des dialogues. | Impact potentiellement bloquant pour clavier ; risque d'affirmer une non-conformité sans essai. | Vérifier cascade CSS et parcours effectif. | Tous les contrôles utiles sont atteignables, focus constamment visible, sortie/restauration cohérentes ; aucune action essentielle inaccessible. |
| Champs nom/valeur du Lab | **Retour antérieur :** saisie ambiguë. | Prototyper labels précis, exemple et ordre de saisie ; corriger sans effacer l'autre champ. | Impact élevé ; risque de sur-expliquer le concept. | Examiner les variantes d'exercice et l'objectif pédagogique. | Les novices choisissent le champ approprié et expliquent ce qu'ils saisissent, sans deviner à partir de la position seule. |

## P1 — Important

| Écran | Problème / preuve | Proposition | Impact / risque | Prérequis | Critère d'acceptation |
|---|---|---|---|---|---|
| Activité générale | **Inspection :** consigne, progression, modes, aide, éditeur, commandes, console et récompense coexistent selon l'écran. | Appliquer une tâche principale et hiérarchie constante ; reporter l'information non nécessaire. | Concentration et temps d'action ; risque de cacher une fonction utile. | Cartographier par modèle et tâche. | L'élève identifie la mission et l'action sans parcourir les panneaux secondaires ; fonctions de support restent accessibles. |
| Console | **Inspection :** zone vide intégrée au rendu avant résultat. | Masquer état vide ; révéler sortie/erreur après exécution. | Espace et feedback ; risque de cacher l'endroit où le résultat apparaîtra. | Valider une indication qui annonce où le résultat se trouvera. | Avant exécution, l'élève sait comment tester ; après exécution, sortie et erreur sont visibles et annoncées. |
| Mobile / navigation | **Inspection :** liste d'activités cachée sous 680 px et mondes en rangée défilante. | Prototype un repère de position et une navigation alternative explicite. | Découvrabilité ; risque de perdre l'espace de travail. | Tester aux largeurs 320 px et intermédiaires. | L'élève trouve l'activité courante et peut continuer/revenir sans dépendre d'un geste ou d'une icône isolée. |
| Lien d'évitement | **Inspection :** aucun skip link repéré avant navigation. | Tester navigation clavier longue ; ajouter une issue de contournement si le parcours le confirme nécessaire. | Accès répétitif aux zones principales ; risque d'extrapoler à partir d'une seule vue. | Examiner tous les points d'entrée et ordre du DOM. | L'utilisateur clavier atteint le contenu principal sans traverser inutilement les blocs répétés. |
| Mode Focus | Proposition ; pas de preuve d'usage. | Prototype facultatif, réversible, sans plein écran et sans retrait des réglages/sortie. | Réduction distraction ; risque de masquer assistance et orientation. | Décider si le problème persiste après hiérarchie standard. | Élève sait entrer/sortir, conserve travail, retrouve sa position ; aucune fonction essentielle n'est perdue. |

## P2 — Amélioration après validation des priorités

| Écran | Problème / preuve | Proposition | Impact / risque | Prérequis | Critère d'acceptation |
|---|---|---|---|---|---|
| Navigation / récompenses | Multiples repères peuvent rivaliser avec le contenu (inspection). | Harmoniser la densité et garder progression/récompense compactes. | Lisibilité ; risque de réduire motivation/contextualisation. | Valider P1 et modèles. | Les élèves localisent progression sans la confondre avec l'objectif ou feedback. |
| Cartes | Distinguer familles et états ; couleurs seules insuffisantes comme approche. | Vérifier la grammaire type/forme/libellé/comportement et état focus/erreur/correct. | Reconnaissance et accès non visuel ; risque de symboles trop techniques. | Inventaire des cartes réelles. | Les familles restent identifiables en monochrome et au clavier/lecteur d'écran. |
| Micro-interactions | Transitions et textes secondaires non mesurés. | N'ajuster qu'après réussite des tâches principales. | Finition ; risque de polish prématuré. | Résultats de prototypage. | Chaque finition ne ralentit pas la tâche et respecte mouvement réduit. |

## Dépendances et règle d'acceptation

Priorité pratique : tâches bloquantes et accès clavier, puis clarté des champs, ensuite hiérarchie/console/mobile. Ne pas lancer un chantier global avant d'avoir observé le prototype du Lab. Les critères sont mesurables par observation, mais ne doivent pas être remplacés par des tests automatisés seuls. Le plan est dans [10-prototype-validation-plan.md](./10-prototype-validation-plan.md).
