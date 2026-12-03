# Audit des interfaces actuelles

## Portée et niveau de preuve

Cet audit est documentaire. Il s'appuie sur la lecture des composants et styles existants, ainsi que sur quatre difficultés rapportées lors d'observations manuelles antérieures. Aucun nouveau test humain, test clavier, test avec lecteur d'écran, mesure de contraste, essai à 320 px ou zoom à 200 % n'a été réalisé pour ce travail.

Les mentions suivantes séparent les preuves :

- **Inspection du code** : structure ou comportement identifiable dans les fichiers consultés ; ne prouve pas que l'interface est comprise ou utilisable.
- **Retour utilisateur antérieur** : difficulté observée et transmise dans le brief ; elle n'a pas été reproduite pendant cet audit.
- **À vérifier** : comportement dont la conformité ou l'effet réel exige un essai.

Le programme pédagogique et les documents associés sont des propositions conçues, non des résultats de validation humaine. Cet audit ne modifie ni les 53 objectifs ni leur ordre.

## Inventaire des vues

| Vue / zone | Fonction observée dans le code | Risque UX à examiner | Preuve |
|---|---|---|---|
| Coquille principale | Navigation de campagne, progression, modes, mondes/activités et vue de l'exercice coexistent. | Les repères globaux peuvent concurrencer la consigne et l'action de l'activité. | Inspection de `src/App.tsx`, `src/App.css`. |
| Activité de code | Consigne, exemple, aide, éditeur, remise à zéro, exécution, console, feedback et suite peuvent être présents ensemble. | Trop d'éléments simultanés ; console vide persistante ; action principale moins saillante. | Inspection de `src/App.tsx`, `src/App.css`. |
| Navigation mobile | Sous 680 px, la liste d'activités est masquée ; les mondes restent dans une rangée horizontale à défilement. | L'élève peut perdre le contexte ou ne pas découvrir les autres activités. L'utilisabilité n'a pas été testée. | Inspection des styles, notamment `src/App.css`. |
| Laboratoire Variables | Modal dédiée avec étapes/progression, constructeur de cartes, commandes d'édition et panneau latéral de mémoire PIX. | La première activité expose beaucoup de possibilités avant qu'elles soient nécessaires. | Inspection de `src/lab/VariableLab.tsx`, `BlockBuilder.tsx`, `variableLab.css`. |
| Constructeur de cartes | Déplacement direct et chemin clic-emplacement puis clic-carte ; retrait après sélection ; contrôles annuler/rétablir/réinitialiser. | Le chemin de correction existe, mais peut être difficile à découvrir ou à utiliser. | Inspection de `src/lab/BlockBuilder.tsx`. |
| Cours | Modal de leçon accessible depuis l'activité. | Risque de changement de contexte et de perte de l'action en cours. Gestion du focus à valider. | Inspection de `src/CourseModal.tsx`. |
| Notions à revoir | Tableau de révision avec contenu de progression. | Densité d'informations hors de l'action immédiate ; comportement du focus à valider. | Inspection de `src/ReviewDashboard.tsx`. |
| Réglages de confort | Préférences de lecture et contrôles modaux. | Ne remplacent pas la validation du reflow, du zoom et des technologies d'assistance. | Inspection de `src/App.tsx` et des styles associés. |
| Boîte à outils et configuration d'interro | Dialogues distincts ; configuration de l'interro propose durée et nombre de questions. | Les aides ou réglages d'épreuve peuvent brouiller la distinction entre entraînement et évaluation. | Inspection de `src/App.tsx`. |
| Interro existante | Entraînement chronométré avec catégories, durée et nombre de questions configurables. | Ne pas la présenter comme les contrôles scolaires spécifiés dans les documents pédagogiques. | Inspection de `src/App.tsx`. |
| Solutions et inspection QA | Pages/outils de diagnostic, distincts du parcours normal de l'élève. | Confusion possible si la frontière QA/parcours apprenant n'est pas nette. | Inspection de `src/qa/LabSolutionsPage.tsx`, `ActivityInspector.tsx`. |

## Constats importants sur le Laboratoire Variables

La première activité de découverte demande de placer trois cartes dans des emplacements `NOM`, `DONNER`, `CONTENU`. Le constructeur expose également des commandes d'édition. La mémoire PIX peut s'afficher dans l'état initial, y compris avec une mémoire vide et une énergie à zéro. L'étape partielle contient un champ de nom et un champ de valeur, et une prévisualisation Python est produite.

Ces détails ne réfutent pas les retours utilisateurs antérieurs :

1. **Compréhension initiale — retour utilisateur antérieur :** trop de lignes, commandes, termes techniques et choix avant la première action.
2. **Correction d'erreur — retour utilisateur antérieur :** retirer une carte mal placée était difficile. Le code comporte une action de retrait après sélection ; sa découvrabilité et son usage réel restent à tester.
3. **Champs — retour utilisateur antérieur :** nom et valeur n'étaient pas distingués immédiatement. La présence de libellés ou d'une prévisualisation ne suffit pas à démontrer leur clarté.
4. **Densité — retour utilisateur antérieur :** mission, progression, cartes, code, mémoire, radiographie, console, feedback et commandes pouvaient apparaître simultanément.

## Accessibilité repérée et limites

- **Inspection du code :** `src/index.css` fournit un style générique de focus visible.
- **Inspection du code :** `src/App.css` retire l'outline de `.editor-body textarea`. L'effet combiné avec les styles globaux n'a pas été confirmé par un parcours clavier : traiter cela comme un risque important à vérifier, pas comme un échec utilisateur déjà mesuré.
- **Inspection du code :** aucun lien d'évitement avant la navigation n'a été repéré dans `App.tsx`.
- **Inspection du code :** les dialogues n'ont pas une gestion de focus uniforme. Réglages et Laboratoire présentent certains comportements explicites ; d'autres modales ne montrent pas toutes entrée, confinement et restauration du focus.
- **Non vérifié :** ordre de tabulation effectif, annonces, noms accessibles, lecteurs d'écran, mouvements réduits, contraste, cibles tactiles, 320 px et zoom 200 %.

Un attribut `aria-modal` ou un style de focus dans le code ne constitue pas, à lui seul, une preuve d'accessibilité opérationnelle.

## Écrans non équivalents à ne pas confondre

- L'interro chronométrée existante est une activité d'entraînement.
- Les mini-évaluations, contrôles de chapitre et contrôles blancs des documents pédagogiques restent des propositions de conception.
- Les activités visuelles guidées et les exercices de code autonome apportent des preuves d'apprentissage différentes ; réussir l'assemblage de cartes ne prouve pas la programmation indépendante.
- Les outils de QA ne sont pas des écrans d'apprentissage.

## Conclusion

La structure observée justifie de concevoir une hiérarchie progressive et de prototyper d'abord le Laboratoire Variables. Elle ne permet pas de conclure à une validation UX, à une conformité WCAG ou à une incompréhension universelle. Les risques et priorités sont détaillés dans [02-cognitive-load-review.md](./02-cognitive-load-review.md), [07-accessibility-behavior.md](./07-accessibility-behavior.md) et [09-prioritized-ux-backlog.md](./09-prioritized-ux-backlog.md).
