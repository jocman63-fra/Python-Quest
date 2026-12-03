# Système de modèles d'écran

## Décision proposée : six modèles réutilisables

Le programme peut utiliser **six modèles d'activité**, complétés par des variantes d'état plutôt que des gabarits supplémentaires. La navigation de campagne est une coquille persistante simplifiée, pas un septième modèle d'exercice. Les contrôles scolaires sont un mode d'évaluation du modèle Question avec règles et bilan dédiés, pas une nouvelle grammaire de réponse.

Les 40 micro-séquences et 21 exercices sont des éléments de conception pédagogique ; cette proposition ne prétend pas avoir cartographié ni validé individuellement chaque séquence. Les documents pédagogiques restent à valider humainement.

## 1. Leçon courte

- **Objectif :** introduire ou rappeler une notion avant l'activité.
- **Visible :** titre, une idée, un exemple bref, action de continuer.
- **Action principale :** continuer vers l'activité.
- **Sur demande :** vocabulaire, rappel de prérequis, explication complémentaire.
- **Après action :** vérification simple de compréhension si elle est prévue.
- **Masqué :** tableaux de maîtrise, statistiques, outils de construction.
- **Récupération :** retour au cours ou réouverture depuis l'activité sans perdre l'état.
- **Risque :** faire d'une leçon un long texte avant une tâche.
- **Accessibilité :** ordre de lecture naturel, titres structurés, aucun départ du focus imprévisible.

## 2. Question / prédiction / vérification

- **Objectif :** choisir, prédire ou expliquer le résultat d'une situation.
- **Visible :** une question, le code ou contexte nécessaire, réponses ou champ, une commande de validation.
- **Action principale :** vérifier ma réponse.
- **Sur demande :** indice gradué ou rappel concis en entraînement.
- **Après réponse :** résultat, explication courte, nouvelle tentative si prévue.
- **Masqué au départ :** solution et analyse détaillée.
- **Variantes :** choix unique/multiple, prédiction et réponse courte. Une évaluation réutilise le même contrôle de réponse, mais supprime les aides selon les règles annoncées, indique la progression et propose un écran de résultat distinct.
- **Récupération :** modifier la réponse ou passer à une question, selon le mode.
- **Accessibilité :** groupe de réponses nommé, état annoncé sans dépendre de la couleur, boutons clavier et tactiles.

## 3. Construction visuelle guidée

- **Objectif :** construire ou ordonner une instruction avec des cartes.
- **Visible :** mission, pièces utiles, zone de construction et action principale.
- **Action principale :** tester la construction.
- **Sur demande :** indice, rappel, explication d'une carte.
- **Après construction :** feedback ; après réussite, Python correspondant ; visualisation d'état uniquement si utile à l'objectif.
- **Masqué :** console vide, mémoire non pertinente, radiographie et commandes avancées.
- **Variantes :** dépôt dans des emplacements, ordonnancement vertical, champs guidés du Lab. Celles-ci partagent le même principe, mais leur interaction et leur feedback doivent rester explicites.
- **Récupération :** sélectionner/repositionner/retirer chaque carte par une commande découvrable, annuler/rétablir lorsque disponible, sans rendre le glisser-déposer obligatoire.
- **Accessibilité :** alternative clavier et tactile équivalente, focus stable après déplacement/retrait, annonce du résultat.

## 4. Programmation autonome

- **Objectif :** écrire du Python sans cartes.
- **Visible :** énoncé court, éditeur, action Exécuter, feedback.
- **Action principale :** exécuter.
- **Sur demande :** rappel de cours ou indice, seulement dans les activités d'entraînement où cela est autorisé.
- **Après action :** sortie, erreur ou confirmation utile ; console seulement quand elle contient un résultat.
- **Masqué :** code généré depuis les cartes et contrôles de maîtrise détaillés.
- **Récupération :** conserver le code, expliquer l'erreur utile, permettre une nouvelle exécution.
- **Accessibilité :** label de l'éditeur, focus visible, commandes clavier annoncées, contenu de sortie annoncé sans déplacer le focus de façon surprenante.

## 5. Débogage

- **Objectif :** détecter et corriger une erreur précise.
- **Visible :** objectif, code incorrect, comportement ou message observé, éditeur et Relancer.
- **Action principale :** relancer après correction.
- **Sur demande :** indice progressif puis explication du message d'erreur.
- **Après action :** résultat comparé à l'objectif et explication.
- **Masqué :** solution complète, panneaux mémoire/visualisation non pertinents.
- **Récupération :** code conservé et possibilité de corriger une autre hypothèse.
- **Accessibilité :** ne pas signaler l'erreur par la couleur seule ; annoncer le feedback et conserver le focus de travail.

## 6. Visualisation ciblée

- **Objectif :** rendre visible un changement de variable, une branche, une itération, un appel ou un accès à une liste.
- **Visible :** objectif d'observation, une visualisation pertinente, état courant et commandes nécessaires.
- **Action principale :** avancer d'une étape ou continuer.
- **Sur demande :** explication textuelle et vocabulaire associé.
- **Après action :** nouvel état et lien explicite avec le code.
- **Masqué :** visualisations alternatives et détails qui n'aident pas la notion du moment.
- **Récupération :** précédent/suivant ou recommencer sans perte de contexte.
- **Accessibilité :** équivalent textuel de chaque état, contrôles nommés, aucune dépendance au mouvement ou à la couleur.

## Correspondance des activités

| Type existant ou proposé | Modèle | Particularité à préserver |
|---|---|---|
| Instruction simple, variable, calcul, comparaison, condition, boucle, fonction, liste | Construction visuelle ou Programmation autonome selon l'objectif réel | Ne pas supposer que toutes ces notions doivent utiliser des cartes ; une activité ne présente que les prérequis nécessaires. |
| Remettre des instructions dans l'ordre | Construction visuelle, variante ordonnancement | Déplacement direct prioritaire ; alternatives clavier et tactile. |
| Variable Lab | Construction visuelle, variante avec état de mémoire | Mémoire révélée uniquement lorsque le changement de valeur est l'objectif. |
| Prédiction | Question / prédiction | Distinguer réponse correcte et explication de la règle. |
| QCM simple ou multiple | Question / vérification | Nommer le groupe et fournir feedback par option si l'objectif le nécessite. |
| Débogage | Débogage | Une erreur cible à la fois ; conserver le travail. |
| Code autonome | Programmation autonome | Ne pas inférer la maîtrise à partir d'une activité avec cartes. |
| Mini-évaluation, contrôle de chapitre, contrôle blanc | Question / vérification en mode évaluation | Ce sont des propositions pédagogiques, pas des fonctionnalités déclarées implémentées. Distinguer entraînement chronométré existant et évaluation sans aides. |
| Radiographie, mémoire, trace d'exécution | Visualisation ciblée | Révéler uniquement l'information pertinente après action. |
| Notions à revoir / bilan | Écran récapitulatif hors exercice | Synthèse par compétences, distincte du feedback immédiat. |

## Variante de contrôle « Se tester »

Le mode d'évaluation reprend les mécanismes de réponse déjà compris, mais change explicitement le contrat : sujet, nombre/position de questions, durée si elle est retenue, aides autorisées, possibilité de revenir à une question et moment du corrigé. Pendant l'épreuve, masquer cours, indices, cartes et corrigé si les décisions pédagogiques le confirment. Après validation, présenter résultat et analyse par compétence.

La durée et le minutage ne doivent pas être considérés comme obligatoires sans décision pédagogique et validation d'accessibilité. Le contrôle doit annoncer comment sauvegarder/terminer et récupérer une interruption.

## Priorité d'ordre de lecture commune

1. Mission ou question.
2. Action attendue.
3. Zone de travail.
4. Unique action principale.
5. Feedback immédiat.
6. Explication ou suite.

Les états de visibilité sont précisés dans [04-matrice de visibilité](./04-visibility-matrix.md), et les avant/après dans [08-propositions-avant-apres.md](./08-before-after-proposals.md).
