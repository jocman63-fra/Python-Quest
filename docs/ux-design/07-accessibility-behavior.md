# Comportement d'accessibilité à spécifier et vérifier

## Statut

Ce document définit des exigences de conception et un plan de vérification. Il ne déclare pas l'application conforme. Aucun parcours clavier ou lecteur d'écran, test de zoom/reflow, mesure de contraste, vérification des cibles ou essai de mouvement réduit n'a été effectué pendant cette mission.

## Constat d'inspection

- Les styles globaux définissent un focus visible pour les contrôles.
- Le style de l'éditeur retire l'outline du textarea ; il faut vérifier le focus effectif après cascade CSS et navigation réelle.
- Aucun lien d'évitement n'a été repéré avant l'en-tête/navigation dans le rendu consulté.
- Plusieurs dialogues annoncent `aria-modal`, mais la gestion entrée/confinement/sortie/restauration du focus varie. Le Laboratoire a une entrée au titre, fermeture Escape et restauration décrites dans le code ; le comportement complet doit être testé.
- Réglages et certaines vues ont des traitements spécifiques du focus ; ne pas supposer qu'ils couvrent tous les modals.

Les autres critères sont **non vérifiés**, pas « réussis » ni « échoués ».

## Exigences communes par gabarit

| Modèle | Focus initial | Ordre clavier | Feedback / annonces | Souris, clavier, tactile |
|---|---|---|---|---|
| Leçon courte | Titre ou action de reprise selon l'ouverture | Titre, contenu, aide, continuer | Ne pas annoncer tout le texte automatiquement | Tous les liens et commandes ont un équivalent. |
| Question / prédiction | Titre de question ou première réponse selon le contexte | Question, groupe de réponse, valider, aide autorisée | Résultat annoncé sans déplacement forcé ; erreurs associées | Radio/checkbox et champ ont labels et état programmatiques. |
| Construction visuelle | Titre d'activité ou zone initiale clairement annoncée | Mission, cartes, zones, correction, tester | Annoncer placement/retrait et résultat utile | Déposer n'est jamais l'unique moyen ; alternatives directes. |
| Programmation autonome | Énoncé puis éditeur, avec possibilité d'éviter l'aide | Énoncé, éditeur, exécuter, sortie, suite | Erreur/sortie dans une zone nommée et annoncée | Éditeur utilisable sans souris ; focus toujours visible. |
| Débogage | Objectif ou éditeur selon tâche | Objectif, code, indice accessible, relancer | Erreur expliquée textuellement ; couleur non seule | Correction du code et relance au clavier/tactile. |
| Visualisation ciblée | Titre et description textuelle de l'état | Description, étape précédente/suivante, sortie | État annoncé après demande/commande | Une version textuelle donne l'équivalent de l'animation. |

## Dialogues et Mode Focus

Pour une vraie boîte de dialogue : rôle/nom accessibles, focus entrant défini, Tab contenu seulement si requis par le modèle modal, Escape cohérent, bouton fermer, restauration au déclencheur et absence de perte de travail silencieuse. Pour un panneau non modal ou un écran simplifié, éviter un piège de Tab.

Le Mode Focus doit avoir une sortie visible et lisible par lecteur d'écran, garder les réglages accessibles, annoncer l'étape et ne pas imposer plein écran. À la sortie, restaurer l'emplacement logique et conserver la progression. Voir [05-focus-mode-specification.md](./05-focus-mode-specification.md).

## Affichage et perception

- **Zoom 200 % :** textes et contrôles ne doivent pas se chevaucher ni disparaître ; vérifier les principaux parcours.
- **320 px :** pas de défilement horizontal de page pour lire/agir ; la zone de code et le Lab peuvent nécessiter une présentation responsive dédiée.
- **Focus visible :** ne pas supprimer l'indicateur sans substitut équivalent ; mesurer visibilité sur tous les arrière-plans.
- **Contraste :** mesurer texte, bordures et indicateurs interactifs, y compris états sélectionné/erreur/correct.
- **Couleur :** toujours ajouter texte, forme, icône ou motif.
- **Zones tactiles :** mesurer boutons, cartes, fermeture et commandes de correction au prototype.
- **Mouvement réduit :** respecter la préférence système ; toute étape animée a commande ou alternative statique.
- **Lecture :** structure de titres, labels, noms/états programmatiques cohérents.
- **Saisie :** erreurs localisées, format attendu annoncé et valeurs conservées après échec.

## Protocole minimal de vérification

1. Parcourir chaque modèle au clavier, à l'aller et au retour, en observant l'ordre, la visibilité et la restauration du focus.
2. Essayer NVDA ou le lecteur d'écran prévu par l'environnement cible ; vérifier titres, consignes, cartes, états et messages.
3. Vérifier 200 % de zoom et 320 px sur les tâches clés ; documenter les exceptions et solutions.
4. Mesurer contrastes et tailles de cibles sur les états réels.
5. Activer la réduction de mouvement et s'assurer que le sens reste complet.
6. Répéter avec les interactions de correction et la sortie d'un dialogue.

Ne pas transformer ce protocole en affirmation de conformité sans résultats reproductibles. Les tests humains et l'ordre des prototypes figurent dans [10-prototype-validation-plan.md](./10-prototype-validation-plan.md).
