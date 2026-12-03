# Propositions avant / après

## Avertissement

« Avant » décrit les structures visibles dans le code consulté et les difficultés rapportées antérieurement ; il ne signifie pas que chaque élément apparaît sur chaque activité. « Après » est une hypothèse à prototyper, pas une correction implémentée. Six modèles sont proposés dans [03-screen-template-system.md](./03-screen-template-system.md).

## 1. Leçon courte

**Avant**
- La navigation, la progression, les modes et l'activité peuvent entourer le contenu.
- Risque : l'explication devient un panneau parmi d'autres.

**Après proposé**
- Ordre : titre → une idée → exemple bref → continuer.
- Action : continuer.
- Replier le détail du cours et le vocabulaire complémentaire.
- Après : une question de compréhension uniquement si elle sert l'objectif.
- Erreur : lien vers une explication ciblée sans perdre la progression.

```text
Notion : variable
Une variable garde une valeur sous un nom.
energie = 100
[Continuer]
[Rappel complémentaire]
```

## 2. Question / prédiction / vérification

**Avant**
- Les activités proposent différents formats (choix, prédiction, réponse courte) ; la hiérarchie exacte peut varier.
- Le contrôle chronométré d'entraînement existe, mais les évaluations scolaires documentées sont des propositions distinctes.

**Après proposé**
- Ordre : question → code/contexte → une zone de réponse → Vérifier.
- Action : vérifier.
- Replier indice et cours dans le mode entraînement ; cacher solution jusqu'à la réponse.
- En évaluation, annoncer les règles, progression et navigation ; ne pas afficher les indices non autorisés.
- Après : résultat et explication brève en entraînement ; bilan/corrigé après clôture du contrôle.
- Erreur : conserver la réponse modifiable si le contrat le permet.

## 3. Construction visuelle guidée

**Avant**
- Le Lab peut montrer étapes, navigation, cartes, commandes d'édition, mémoire, code et panneaux.
- Retours antérieurs : tâche initiale incomprise, retrait difficile, nom/valeur ambigus et concurrence visuelle.
- Le retrait existe après sélection dans le code ; sa découvrabilité n'est pas validée.

**Après proposé**
- Ordre : mission courte → cartes utiles → zone de construction → Tester.
- Action : tester.
- Aide sur demande ; commandes de correction présentes mais visuellement secondaires.
- Masquer mémoire vide, console vide, radiographie et code traduit au premier état.
- Après test : résultat ; après réussite, proposer le code Python ou la mémoire pertinente.
- Erreur : dire quel emplacement/carte est à corriger ; offrir retirer/repositionner/annuler près de la zone.
- Champs : expliciter « nom de variable » et « valeur à stocker », avec exemple, sans exposer plusieurs explications simultanément.

```text
Mission : donne 100 à energie.
Cartes : [energie] [=] [100]
Zone : [NOM] [DONNER] [CONTENU]
[Tester]
Retirer / Annuler (disponible après sélection)
```

## 4. Programmation autonome

**Avant**
- La structure peut juxtaposer exemple, aide, récompense, commandes, éditeur, console vide, feedback et navigation.

**Après proposé**
- Ordre : objectif → éditeur → Exécuter → sortie/feedback.
- Action : exécuter.
- Cours et indice accessibles à la demande ; conserver les commandes de confort.
- Console absente avant exécution, révélée lorsqu'elle contient sortie ou erreur utile.
- Après : résultat et suite ; garder le code.
- Erreur : message utile lié au code, pas seulement un échec générique.

## 5. Débogage

**Avant**
- Un éditeur, un résultat et des outils peuvent se partager la même vue ; aucune mesure d'usage n'a été prise.

**Après proposé**
- Ordre : résultat attendu → code incorrect → symptôme → éditeur → Relancer.
- Action : relancer.
- Indice progressif à la demande ; solution complète différée.
- Après : comparer résultat réel et attendu, expliquer l'erreur cible.
- Erreur : préserver le code et permettre une nouvelle hypothèse.

## 6. Visualisation ciblée

**Avant**
- Dans le Lab, mémoire et autres panneaux peuvent apparaître avant qu'un changement justifie leur présence.

**Après proposé**
- Ordre : ce qu'il faut observer → un visuel → étape courante → commande suivante.
- Action : avancer/continuer.
- Ne montrer qu'une représentation à la fois, liée à la ligne Python concernée.
- Après action : révéler l'état suivant avec un texte équivalent.
- Erreur : offrir retour/recommencer et décrire la divergence.

## Coquille globale, évaluation et mobile

La navigation globale garde un repère compact, une sortie et le contexte d'étape ; statistiques, historique, maîtrise détaillée et navigation secondaire quittent la zone de tâche. En mobile, le prototype devra prouver comment retrouver activités et position, puisque la liste est actuellement masquée sous 680 px.

Le mode d'évaluation réutilise la question ou l'éditeur, mais affiche sa progression et son contrat ; aides, cartes et corrigé restent absents seulement si cela correspond à l'évaluation décidée. Voir [04-visibility-matrix.md](./04-visibility-matrix.md).

## Principe de non-régression

Aucune proposition ne retire un chemin clavier, une correction, un feedback utile, des réglages de confort ou la possibilité de quitter. Une réduction doit être validée sur une tâche apprenante, pas uniquement par une capture d'écran.
