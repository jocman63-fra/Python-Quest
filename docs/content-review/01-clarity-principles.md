# Principes de clarté des consignes

## Objectif

Ce référentiel sert à relire les activités de Python Quest sans modifier les
énoncés utilisés par les élèves. Les reformulations sont des propositions
éditoriales à valider humainement.

## Autonomie n’est pas ambiguïté

Une activité autonome peut retirer les cartes, les indices, le code prérempli,
la stratégie détaillée et le rappel de syntaxe. Elle doit toutefois préciser la
situation, le sens des données, l’action demandée, le résultat attendu et le
contrat d’une fonction. L’élève doit choisir comment programmer, pas deviner ce
que la consigne signifie.

## Contrat minimal d’une activité

N’inclure que les éléments qui aident à comprendre ou résoudre l’exercice :

1. **Situation** — une ou deux phrases qui identifient les objets manipulés.
2. **Mission** — un verbe d’action et la forme attendue : instruction, fonction,
   prédiction, correction ou programme.
3. **Données** — le rôle des variables, paramètres et valeurs, avec les unités
   ou contraintes nécessaires.
4. **Résultat attendu** — ce qui doit être affiché, calculé ou renvoyé; préciser
   le type et l’ordre des valeurs lorsque cela compte.
5. **Exemple** — uniquement s’il clarifie le contrat; utiliser des valeurs qui
   ne révèlent pas la solution du test final.
6. **Rappel** — réactiver le vocabulaire ou la notion nécessaire, sans imposer
   la stratégie lorsque l’activité vise justement ce choix.

Les titres, exemples décoratifs et rappels ne remplacent pas le contrat.
Les variables génériques (`n`, `x`, `a`, `b`) doivent être expliquées au premier
usage lorsqu’elles représentent des données du problème.

## Répétition utile et niveau d’aide

Répéter un terme-clé peut réduire l’effort de rappel sans donner la solution.
Éviter seulement les répétitions qui n’ajoutent ni sens, ni contexte, ni
orientation.

| Niveau | Aides possibles |
|---|---|
| Découverte | Notion, vocabulaire, structure, exemple et rappel de syntaxe |
| Entraînement | Contexte, données, résultat et rappel bref de la notion |
| Transfert | Nouveau contexte et contrat explicite; laisser choisir la méthode |
| Boss / autonomie | Contexte et contrat complets; retirer stratégie et étapes |

Un boss évalue l’autonomie de programmation, non la capacité à décoder une
consigne incomplète.

## Vérification de l’alignement

Relire chaque activité comme une chaîne :

**objectif → consigne → matériel/starter → réponse attendue → validateur →
solution de référence → feedback → cas de test.**

Vérifier notamment :

- si la tâche demande d’afficher ou de renvoyer une valeur;
- si chaque paramètre d’une fonction a un rôle explicite;
- si un résultat composé précise la signification et l’ordre de ses éléments;
- si l’exercice mathématique définit les grandeurs, unités et relation;
- si le validateur vérifie bien la compétence annoncée;
- si un exemple enseigne le contrat sans être identique au cas testé.

## Classement éditorial

- **Vert — clair :** action, données et résultat compréhensibles; chaîne de
  validation cohérente; pas d’inférence superflue importante.
- **Orange — à améliorer :** l’activité reste faisable, mais une ou deux
  inférences, un rappel ou un exemple manquent.
- **Rouge — ambigu ou incohérent :** donnée ou résultat indéfini, contradiction,
  contrat incomplet, réponse et validation désalignées, ou obstacle probable
  pour un débutant.

Priorités :

- **P0 :** risque de blocage ou de fausse réussite; corriger avant d’utiliser
  l’activité comme preuve de maîtrise.
- **P1 :** ambiguïté notable ou alignement faible; corriger avant une prochaine
  révision de contenu.
- **P2 :** amélioration de vocabulaire, de rappel ou de scan; intégrer à une
  révision éditoriale régulière.

## Lisibilité, charge cognitive et accessibilité

- Utiliser des phrases courtes, des verbes directs et des listes pour les
  paramètres ou résultats.
- Présenter une difficulté principale par activité; ne pas confondre complexité
  inhérente à la programmation et effort inutile de décodage.
- Faire reconnaître les informations nécessaires au point de décision plutôt
  que demander de les mémoriser.
- N’utiliser ni la couleur seule, ni un terme technique non introduit pour
  distinguer une réponse ou un état.
- Pour un geste visuel, nommer l’action et fournir une voie clavier ou une
  alternative utilisable au pointeur.

## Portée des contrôles automatiques

Les contrôles éditoriaux peuvent signaler une absence de contrat, un paramètre
non défini, un tuple sans ordre, une unité manquante ou une discordance
structurelle. Ce sont des avertissements de revue, pas une mesure de
compréhension. Les verdicts de clarté, l’utilité d’un exemple, le niveau de
rappel et la validité pédagogique restent à confirmer par une personne.

## Statuts de validation

Employer des statuts explicites et distincts :

- **Proposition IA — à valider humainement**
- **En relecture**
- **Validé humainement**
- **Prêt à intégrer**
- **Implémenté**
- **Testé techniquement**

Une validation technique ou un test de cohérence ne constitue pas une
validation humaine de la compréhension.
