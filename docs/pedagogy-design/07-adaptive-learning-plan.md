# Plan pédagogique pour l’adaptation et les révisions

**Statut :** recommandations de conception seulement. Aucune règle adaptative, progression ou sauvegarde de l’application n’a été modifiée.

## 1. Ce qui existe déjà

- Les activités ordinaires gardent les tentatives, exécutions, catégories d’erreurs, indices, succès guidé/autonome et abandon.
- Dans [`src/learning.ts`](../../src/learning.ts), `mastered` correspond à la réussite de la validation de cette activité; `autonomousSuccess` est associé à une réussite sans indice, et `guidedSuccess` à une réussite avec indice.
- Dans [`src/reviewTopics.ts`](../../src/reviewTopics.ts), les révisions affichent des cours ou activités existants en fonction des erreurs, des tentatives non résolues, des marqueurs manuels ou des révisions programmées.
- Une révision de parcours ordinaire peut être due après un nombre d’activités terminées; le délai de progression n’est donc pas nécessairement un nombre de jours.
- Le Laboratoire Variables garde des preuves spécifiques aux étapes et une révision d’un contexte différent programmée 24 heures après le succès autonome.
- Le système actuel n’établit pas de diagnostic scolaire ou médical. Les erreurs, essais et aides ne retirent pas l’XP et ne bloquent pas le parcours.

Ces signaux sont des traces de tâche. Une réussite « sans indice » ne prouve pas automatiquement une écriture autonome sans autre aide; la maîtrise d’une mission ne prouve pas la maîtrise générale d’une compétence.

## 2. Modèle de preuves recommandé

Séparer les preuves par dimension, plutôt que d’utiliser un indicateur unique de « maîtrise » :

| Dimension | Exemple de preuve | Règle d’interprétation |
|---|---|---|
| Reconnaissance | Repérer une affectation ou prédire un résultat. | Preuve de lecture/compréhension locale seulement. |
| Manipulation guidée | Assembler une expression ou déplacer des lignes. | Noter que l’aide visuelle a été utilisée. |
| Compréhension | Expliquer une valeur, une branche ou la borne d’une boucle. | Une réponse exacte isolée est une preuve limitée. |
| Transfert | Résoudre un exercice aux valeurs, noms ou contexte différents. | Vérifier les prérequis et ne pas recopier le même modèle de surface. |
| Autonomie | Écrire et exécuter le code sans cartes ni solution. | Conserver le contexte, les aides et le résultat; ne pas assimiler « aucun indice » à « aucune aide ». |
| Consolidation | Réussir plus tard une tâche indépendante et nouvelle. | Seul un résultat réussi enregistre cette preuve différée. |

Conserver pour chaque activité son propre contrat : objectif, méthode exigée ou non, cas testés, aides disponibles et solution de référence. Les erreurs sont des indices pédagogiques, pas des diagnostics.

## 3. Parcours de remédiation sans pénalité

1. **Premier essai :** préserver le code et demander à l’élève d’observer le résultat; ne pas donner la réponse.
2. **Après une difficulté :** proposer une question d’orientation sur la notion concernée, par exemple « quelle valeur a été affectée en dernier ? »
3. **Si la difficulté se répète :** proposer au choix la fiche de cours, une activité guidée différente, le Laboratoire Variables lorsqu’il est pertinent, ou la poursuite d’une autre activité.
4. **Après une réussite guidée :** offrir un transfert avec des noms et des données nouveaux.
5. **Pour attester l’autonomie :** proposer séparément une tâche sans cartes, sans code solution visible, et avec les prérequis annoncés.
6. **Pour consolider :** planifier une reprise différée et vérifier le concept avec un problème distinct. Ne pas compter l’ouverture du cours, l’activité due ou un clic comme une réussite.

Toutes les recommandations doivent rester explicables, non bloquantes et réversibles par l’élève. Ne pas attribuer une note scolaire, retirer des points, limiter les essais ou déduire un profil médical/accessibilité.

## 4. Espacement proposé

- Première reprise : **3 à 7 jours** après la preuve autonome, avec un exemple nouveau.
- Une autre reprise peut être proposée après un intervalle plus long seulement si le signal d’apprentissage le justifie et si le calendrier d’usage le permet.
- Si la plateforme ne sait pas programmer selon le temps réel, marquer cette limite et proposer une révision manuelle; ne pas présenter un compteur de missions comme un espacement en jours.
- La révision du Laboratoire Variables après 24 h est un comportement existant spécifique. Ne pas le généraliser ni le modifier dans le cadre de ce dossier.
- La date d’échéance, le fuseau, le cas de retour tardif et la révision manuelle doivent être décidés avant tout changement du système adaptatif.

## 5. Données et respect de l’apprenant

Toute évolution ultérieure doit minimiser les données, rester cohérente avec le stockage local décrit dans [`LEARNING-DATA.md`](../../LEARNING-DATA.md), conserver les sauvegardes existantes et expliquer à l’élève pourquoi une suggestion apparaît. Ne pas ajouter de suivi de frappe, de données de santé, de profil de handicap ou de diagnostic. Ne pas créer de nouvelle sauvegarde de code autonome sans décision explicite et analyse de confidentialité.

## 6. Validation humaine de l’adaptation

Avant de qualifier une règle d’« adaptative efficace », observer au minimum :

- si la suggestion correspond à la difficulté rencontrée;
- si l’élève comprend la raison de la suggestion;
- s’il conserve le choix de continuer, revoir le cours ou essayer une autre activité;
- si les indices aident sans révéler la réponse d’un défi autonome;
- si les réussites sur cartes, code guidé, code autonome et révision différée restent distinctes;
- si les élèves ayant des besoins différents peuvent refuser ou parcourir les aides sans blocage.

Les tests de code peuvent vérifier la persistance et la règle de programmation; seuls des essais d’usage peuvent renseigner la clarté et l’utilité vécue.
