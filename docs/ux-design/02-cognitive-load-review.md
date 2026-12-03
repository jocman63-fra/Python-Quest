# Revue de charge cognitive

## Méthode

La revue applique les questions du Skill `cognitive-load-assessment` : décisions visibles, concepts nouveaux, éléments à mémoriser, actions simultanées, densité, longueur de consigne, distraction, charge intrinsèque et charge inutile due à l'interface. Elle complète cette grille par les six questions d'utilisabilité : que faire, où agir, action principale, résultat, correction et suite.

Les niveaux **Faible / Modérée / Élevée / Critique** sont des signaux de revue, pas des seuils scientifiques ni une mesure expérimentale. Le profil de l'interface actuelle est fondé sur l'inspection du code ; celui des propositions est une estimation à valider. Les quatre difficultés du Laboratoire Variables sont des retours utilisateurs antérieurs, pas des observations reproduites ici.

## Évaluation par modèle proposé

| Modèle | Concepts nouveaux | Actions / décisions visibles | À mémoriser | Étapes avant feedback | Consigne / concurrents | Charge estimée |
|---|---|---|---|---|---|---|
| Leçon courte | 1 notion centrale, vocabulaire requis | Une action de lecture ou un exemple à examiner | Une relation clé | Une section courte | Consigne courte ; éviter navigation et maîtrise détaillée dans la zone de lecture | Modérée |
| Question / prédiction | 1 notion à mobiliser | Une réponse et une validation | Code ou situation affiché | Une réponse | Modérée si plusieurs boutons concurrents ou corrigé visible | Modérée |
| Construction visuelle | 1 concept et ses composants | Placer ou ordonner les éléments nécessaires | Règle de construction | Quelques gestes simples | Devient élevée si outils, mémoire, code traduit et diagnostics sont tous ouverts | Élevée avant réduction, cible Modérée |
| Programmation autonome | 1 objectif de programmation à la fois | Éditer puis exécuter | Énoncé et état courant | Saisie puis exécution | Modérée ; console vide et outils secondaires ajoutent une charge inutile | Modérée après réduction |
| Débogage | 1 erreur cible | Examiner, modifier, relancer | Code et symptôme | Repérer puis corriger | Élevée si plusieurs indices, diagnostic, cours et console sont simultanés | Élevée ; réduire à une erreur cible |
| Visualisation | 1 relation ou changement d'état | Observer, éventuellement avancer d'une étape | État précédent/courant | Une action d'observation | Élevée si plusieurs visualisations racontent la même chose ou restent ouvertes | Modérée si une visualisation justifiée |

La **vue principale actuelle** présente des signaux de charge élevée : navigation, progression, modes, récit, objectif, exemple, aide, récompense, zone de code, commandes, console, feedback et continuation peuvent se concurrencer. Le premier exercice du Lab est **signalé comme critique par les retours antérieurs**, compte tenu de l'incompréhension rapportée ; ce classement n'est pas une nouvelle mesure de test.

## Charge intrinsèque et charge d'interface

La difficulté propre à Python (par exemple distinguer nom, affectation et valeur) ne peut pas être supprimée en cachant des commandes. Elle doit être enseignée progressivement. En revanche, la navigation permanente, une console vide, des états mémoire non pertinents, des commandes techniques avant leur besoin et des panneaux parallèles sont des candidats à réduction ou révélation différée.

Le parcours pédagogique décrit 53 objectifs, 11 modules et 40 micro-séquences. Ces volumes sont des caractéristiques du programme proposé, non la preuve qu'un écran doit exposer plusieurs objectifs à la fois. Chaque activité doit garder son objectif propre ; l'audit UX ne change pas la progression.

## Risques à traiter

### Élevé : trop d'actions avant la première tentative

Le débutant doit identifier la consigne, la zone de dépôt, le type de carte et les contrôles. Dans le Lab, les commandes d'annulation/rétablissement/réinitialisation, la mémoire et le code traduit risquent d'être en concurrence avec l'assemblage.

**Réduction :** première action évidente, cartes nécessaires seules, aide facultative, commandes de correction accessibles mais discrètes, un seul bouton principal.

### Élevé : feedback trop éloigné ou état vide décoratif

Une console vide ne confirme aucune exécution. La mémoire vide ne démontre aucun changement de variable.

**Réduction :** masquer console et mémoire tant qu'elles n'apportent pas d'information pertinente ; afficher le résultat immédiatement après l'action qui le produit.

### Élevé : ambiguïté des champs

Le retour antérieur sur nom/valeur suggère que libellés, exemples et ordre de saisie n'ont pas assez guidé l'action.

**Réduction :** champ et consigne indiquent l'unité attendue, avec exemple concret et prévisualisation en second plan. Tester séparément l'interprétation de la tâche et la compréhension du concept.

### Modérée à élevée : contexte global et navigation mobile

La liste d'activités masquée à petite largeur et la rangée de mondes défilante peuvent réduire la découvrabilité.

**Réduction :** conserver un repère de position et une suite explicite ; ne pas dépendre exclusivement d'une icône, d'une couleur ou d'un geste horizontal.

## Questions de revue pour chaque écran

1. Une seule tâche cognitive principale est-elle énoncée ?
2. L'élève peut-il identifier la zone active sans examiner tout l'écran ?
3. Y a-t-il une seule action principale ?
4. Le feedback suit-il immédiatement l'action ?
5. L'erreur peut-elle être corrigée sans recommencer tout le parcours ?
6. Chaque panneau visible justifie-t-il sa présence maintenant ?
7. Le résultat enseigne-t-il la notion ou ajoute-t-il une visualisation décorative ?

## Réduction proposée

Classer chaque composant selon les quatre états du [04-matrice de visibilité](./04-visibility-matrix.md). Un élément secondaire n'est pas supprimé s'il apporte un soutien d'apprentissage ou d'accessibilité : il peut être replié, révélé après action ou conservé dans une commande toujours accessible. Toute réduction doit préserver une sortie, le focus visible, le feedback, les libellés et la possibilité de corriger.

Les critères opérationnels et mesures d'essai sont dans [10-prototype-validation-plan.md](./10-prototype-validation-plan.md). Les niveaux seront réévalués après observation, et non à partir du seul nombre d'éléments.
