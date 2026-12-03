# Contrôle qualité éditorial

## But et limites

Ce contrôle aide à repérer des consignes à relire avant leur intégration. Il
produit des **avertissements**, jamais une preuve qu’un élève comprend la tâche.
La qualification Vert / Orange / Rouge et la validation finale restent humaines.

## Contrôles automatiques recommandés

Appliquer les règles au texte exact de l’activité, puis conserver le résultat et
les éléments de preuve dans le dossier QA.

| Contrôle | Signal d’alerte | Revue humaine nécessaire |
|---|---|---|
| Fonction demandée | Une fonction semble attendue sans que le mot « fonction » ou une forme équivalente apparaisse | Confirmer si l’élève doit définir, appeler ou modifier une fonction |
| Paramètres | Plusieurs noms de paramètres apparaissent sans rôle explicite pour chacun | Vérifier les données, leur nature et leurs contraintes |
| Variable générique | `n`, `x`, `a`, `b` ou un autre identifiant abstrait apparaît sans définition proche | Confirmer que le rôle est réellement nécessaire et compréhensible |
| Valeur renvoyée | La consigne mentionne une fonction sans distinguer `return` de l’affichage | Vérifier si la validation attend une valeur, une sortie console ou les deux |
| Résultat composé | Un tuple ou plusieurs valeurs sont demandés sans sens et ordre explicités | Vérifier le contrat réel et le comparer aux cas de test |
| Unité | Une grandeur ou mesure semble utilisée sans unité | Déterminer si l’unité change le sens du problème |
| Action | Aucun verbe d’action identifiable ne précise ce que l’élève fait | Choisir entre écrire, compléter, prédire, corriger, ordonner ou expliquer |
| Résultat | La sortie, la valeur calculée ou la valeur renvoyée n’est pas repérable | Écrire le résultat observable et son format |
| Exemple | Aucun exemple alors que les données ou le contrat restent ambigus | Ajouter un exemple distinct des cas de validation, sans donner la solution |
| Répétition | Une formulation répète la même information sans préciser ni le sens ni l’action | Supprimer la répétition, mais garder le rappel utile |
| Longueur | Le texte est exceptionnellement court ou long par rapport aux activités comparables | Vérifier les informations manquantes ou les actions concurrentes; ne pas classer sur le seul nombre de mots |
| Starter | Le starter semble contredire le contrat ou fournir une forme différente | Exécuter les cas concernés et examiner le code, sans modifier le starter |
| Validation | Le validateur ou les tests semblent vérifier autre chose que la compétence annoncée | Comparer les tests, les solutions et les erreurs acceptées; escalader toute divergence |
| Exemple / test | L’exemple visible reprend exactement une donnée du test final | Déterminer s’il révèle le cas évalué plutôt que le principe |

Une détection par mots-clés ou expressions régulières est un indice à vérifier.
Ne pas déduire automatiquement qu’un contexte est décoratif, qu’une relation
mathématique est correcte, qu’un rappel révèle la solution ou qu’un test prouve
la maîtrise.

## Contrat éditorial requis dans la fiche d’audit

Chaque activité reçoit une fiche vérifiable comportant :

- identifiant canonique, campagne, monde, titre, type, niveau et statut de boss;
- notion visée et objectif observable;
- énoncé exact, matériel et starter réellement présentés;
- signification des variables et paramètres, unités et contraintes;
- action de l’élève et forme attendue du résultat;
- besoin et présence d’un exemple, rappel pédagogique et niveau d’aide;
- cours associé, tests et cas limites examinés;
- solution de référence et feedback;
- alignement constaté entre l’objectif, le contrat et la validation;
- classe de clarté, priorité, motif et proposition;
- état humain de la proposition.

Utiliser **Non applicable** lorsqu’un champ ne concerne pas l’activité et
**Non vérifié** lorsqu’une source manque ou n’a pas été examinée. Ne jamais
transformer une information absente en constat favorable.

## Vérification des fonctions

Pour chaque activité qui demande de définir ou d’appeler une fonction, consigner :

1. le nom attendu;
2. chaque paramètre et la donnée qu’il représente;
3. les contraintes d’entrée;
4. l’action de la fonction;
5. la valeur ou les valeurs renvoyées, avec ordre et type si nécessaires;
6. la distinction entre renvoyer et afficher;
7. des cas de test ordinaires et limites;
8. le cours et le rappel disponibles au niveau concerné.

## Vérification des activités mathématiques

Consigner séparément les grandeurs, leur unité, la relation mathématique, la
réponse mathématique attendue et l’action Python attendue. Un échec dû à une
relation ou à une unité non définie ne doit pas être interprété comme une lacune
Python.

## Protection contre les faux positifs

- Tous les avertissements sont non bloquants et renvoient à une ligne ou un
  champ précis.
- Les données libres et les termes techniques ne sont pas interprétés comme des
  erreurs certaines.
- Les affirmations d’alignement nécessitent une comparaison de la consigne avec
  le code réel du starter, du validateur, de la solution et des tests.
- Le contrôle de couverture vérifie seulement que chaque identifiant attendu a
  une fiche unique; il ne valide pas la qualité de son diagnostic.
- Les propositions affichent par défaut : **Proposition IA — à valider
  humainement**.
- La page QA ne fournit aucune action pour modifier l’activité de production.

## Critères d’acceptation de l’outil QA

- Toutes les activités du périmètre sont présentes, sans doublon ni identifiant
  manquant.
- Chaque ligne affiche l’énoncé actuel et le diagnostic.
- Toute activité Orange ou Rouge possède une proposition concrète.
- Les fonctions et résultats composés ont un contrat d’entrée/sortie explicite
  ou un avertissement visible.
- La solution, le matériel, le starter et les cas testés peuvent être consultés
  sans quitter la fiche.
- Les filtres combinables exposent leur nom, leur état et le nombre de résultats.
- Une vue Avant / Après permet de comparer les formulations et la solution.
- Les états de couleur ont aussi un libellé textuel.
- La page indique clairement que l’analyse automatique ne valide pas la
  compréhension.
