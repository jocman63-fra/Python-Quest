# Matrice de visibilité

## Convention

- **Visible par défaut** : indispensable à l'action de l'écran.
- **Visible sur demande** : aide ou contexte facultatif, accessible sans interrompre le parcours.
- **Révélé après action** : résultat ou explication qui n'a de sens qu'après une réponse, une exécution ou une construction.
- **Hors exercice** : information de navigation, de suivi ou de réglage, disponible ailleurs ou dans une zone secondaire.

La colonne « Visible par défaut » peut dépendre du modèle. La matrice ne signifie pas qu'un élément est supprimé : une fonction nécessaire doit garder un accès utilisable au clavier et au tactile.

| Élément | Visible par défaut | Visible sur demande | Révélé après action | Hors exercice | Justification | Exceptions |
|---|---|---|---|---|---|---|
| Mission / question | Oui, une seule | — | — | — | Définit l'action attendue. | Leçon : objectif d'apprentissage. |
| Contexte narratif | Une phrase si utile | Détails | — | — | Maintient le fil sans rivaliser avec la tâche. | Peut être absent si décoratif. |
| Objectif pédagogique | En formulation apprenant, bref | Formulation détaillée | Lien vers la notion après feedback | Suivi de maîtrise | Clarifie le but sans introduire du vocabulaire non enseigné. | Évaluation : critères annoncés avant le contrôle. |
| Cartes | Seulement les cartes utiles | Cartes optionnelles requises par tâche | Python obtenu après réussite | — | Limiter les choix visibles. | Parcours explicitement exploratoire. |
| Programme / zone de construction | Oui, principale | — | — | — | Zone d'action centrale. | Adapter au modèle. |
| Éditeur Python | Oui en autonome/débogage | — | Peut apparaître après construction visuelle | — | Éviter la double tâche dans la construction guidée. | Peut être consultable plus tôt si c'est l'objectif. |
| Code généré | Non dans l'état initial de construction | Ouvrir le code | Après construction/réussite | — | Le code traduit est utile mais peut détourner l'attention initiale. | Activité de correspondance cartes-code. |
| Mémoire de variables | Seulement si la mémoire est la notion enseignée | Rappel de définition | Après modification/exécution | — | Une mémoire vide n'apporte pas de preuve utile. | Leçon sur variables persistantes ou mutation. |
| Radiographie / trace | Non | Détails | Après exécution si elle explique le résultat | — | Éviter plusieurs visualisations simultanées. | Activité dédiée de visualisation. |
| Console vide | Non | — | — | — | N'offre aucun résultat et consomme de l'espace. | Interface technique de QA, hors parcours apprenant. |
| Console avec sortie/erreur | Non avant exécution | Détails supplémentaires | Oui après exécution | — | Résultat immédiatement après l'action. | Sortie en cours de streaming : annoncer les mises à jour sans voler le focus. |
| Cours long | Non | Oui, lien/carte d'aide | Explication courte après erreur | Bibliothèque de cours | Le cours doit rester accessible sans concurrencer l'exercice. | Activité de leçon. |
| Exemple | Bref si indispensable | Exemple supplémentaire | — | Bibliothèque | Un exemple réduit l'ambiguïté s'il répond au besoin immédiat. | Contrôle : seulement si autorisé. |
| Indice | Non en première vue | Oui en entraînement | — | — | Préserve l'essai autonome. | Jamais offert pendant l'évaluation si interdit. |
| Feedback | État d'instruction seulement avant action | — | Oui, près de la zone active | Historique détaillé | Le feedback suit l'action et dit quoi faire ensuite. | Pas de feedback qui révèle la réponse en contrôle. |
| Solution complète | Non | Non pendant exercice | Après validation ou abandon, selon pédagogie | Corrigé de référence | Ne pas court-circuiter l'objectif. | Contrôle : après clôture. |
| Maîtrise détaillée | Non | Ouvrir un bilan | Mise à jour après preuve | Tableau de progression | Distinguer action immédiate et synthèse longitudinale. | Bilan de module. |
| XP / récompense | Résumé discret, après réussite | Détails | Après action validée | Historique | Ne pas concurrencer le feedback pédagogique. | Récompense est elle-même l'objectif d'un écran. |
| Progression dans le parcours | Repère compact | Détails/navigation | Actualisée après action | Tableau global | Situe l'élève sans montrer toutes les statistiques. | Évaluation : progression dans le contrôle visible. |
| Historique | Non | Accès secondaire | Après activité si utile | Espace de suivi | Rarement utile à l'action actuelle. | Annuler/rétablir reste accessible là où nécessaire. |
| Notions à revoir | Non | Accès secondaire | Après bilan ou erreur significative | Tableau de révision | Eviter de transformer chaque exercice en tableau de bord. | Demande explicite de l'élève. |
| Statistiques | Non | Détails de suivi | Dans bilan | Tableau de bord | Charge peu utile à l'action immédiate. | Enseignant/profil autorisé. |
| Réglages de confort | Entrée discrète, accessible | Oui, persistent | — | Préférences globales | Réglages utiles, notamment accessibilité, ne doivent pas être enfermés ou perdus. | Ne pas masquer dans Mode Focus. |
| Navigation globale | Repère minimal | Menus secondaires | — | — | Conserver orientation et sortie, réduire les choix concurrents. | Réduire sans rendre les destinations inaccessibles. |
| Commandes de modification | Principale action visible ; correction découvrable | Annuler/rétablir/réinitialiser en second niveau | Confirmation après changement | — | La récupération doit être simple mais ne pas dominer l'écran. | Ne jamais cacher la seule solution pour retirer une carte. |
| Sortie / quitter | Disponible | — | — | — | L'élève doit pouvoir sortir sans piège. | Dialogues : confirmer uniquement une perte réelle. |

## Règles d'exception

1. Le lecteur d'écran doit connaître le feedback même si un panneau est visuellement replié.
2. Les fonctions de correction restent trouvables et utilisables au clavier ; « discret » ne signifie pas inaccessible.
3. Le code traduit peut être visible plus tôt lorsque la comparaison cartes/Python est l'objectif.
4. L'état mémoire ne s'affiche que si le lien avec l'objectif est expliqué.
5. Les contrôles d'évaluation ne doivent pas réutiliser les aides de l'entraînement sans décision pédagogique explicite.

La spécification du Mode Focus et les risques de divulgation sont dans [05-specification-mode-focus.md](./05-focus-mode-specification.md). Les vérifications d'accessibilité restent ouvertes dans [07-comportement-accessibilite.md](./07-accessibility-behavior.md).
