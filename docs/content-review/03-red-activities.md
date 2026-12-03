# Activités rouges

Périmètre : 119 activités de production (54 Python, 65 mathématiques). Les
constats ci-dessous sont des propositions QA; aucun énoncé, validateur, starter
ou corrigé de production n’est modifié. Les formulations ci-dessous décrivent
le contenu observé sans prétendre citer mot pour mot les champs source; la page
QA affiche le texte exact directement depuis le catalogue.

## P0 — Partage exact · `math-numbers-boss`

**Preuve d’usage :** un test utilisateur réel a montré que la consigne ne rend
pas immédiatement explicites le rôle de `n`, celui de `capacite`, les objets à
ranger, le sens de « boîtes remplies », le reste attendu et la forme du retour.
Le texte cité dans le brief est une paraphrase, pas une transcription garantie.

**Contrat canonique observé dans l’inventaire et les références :** `partager`
reçoit deux valeurs; la capacité est positive; il renvoie le nombre de boîtes
complètes et le reste, dans cet ordre. Les tests incluent `(29, 4) → (7, 1)`,
`(20, 5) → (4, 0)` et `(0, 3) → (0, 0)`.

**Proposition prête à relire**

> **Situation** — PIX range des objets dans des boîtes de même capacité.
> **Mission** — Écris la fonction `partager` avec deux paramètres :
> - `n` : le nombre d’objets à ranger ;
> - `capacite` : le nombre maximal d’objets par boîte.
> **Résultat attendu** — La fonction renvoie un tuple dans cet ordre :
> `(nombre_de_boîtes_remplies, objets_restants)`.
> **Exemple** — 17 objets dans des boîtes de 5 donnent `(3, 2)`.
> **Contrainte** — `capacite` est un entier strictement positif.

L’exemple utilise d’autres valeurs que les cas de test. La proposition précise
le contrat sans écrire la ligne de solution ni nommer l’opérateur à choisir.
Un rappel de `//` et `%` peut rester dans le cours ou un indice progressif selon
le niveau d’autonomie visé.

## P0 — Alignement des balises · `math-geometry-debug-alignment`

**Constat vérifié dans les sources d’audit :** le starter crée `lignes`, tandis
que la validation et la référence attendent `alignes`; la référence contient
elle-même une incohérence. Le contrat visible doit désigner sans ambiguïté la
valeur attendue, et le correctif des sources de production devra être traité
dans une passe séparée après validation humaine.

**Proposition de consigne**

> Les trois balises sont A(0, 0), B(2, 2) et C(4, 4). Corrige le programme pour
> qu’il indique dans `alignes` si les trois points sont sur une même droite.
> Teste le résultat.

Cette formulation nomme le résultat attendu mais ne donne ni l’expression
correcte ni la correction du code. Avant toute intégration, la validation, la
référence et les cas de test doivent être rendus cohérents entre eux.

## Décisions humaines requises

1. Confirmer le contrat et le vocabulaire du boss `math-numbers-boss`.
2. Décider si le dossier mathématique peut inclure une liste vide pour
   `partager`; les tests de référence actuels ne l’annoncent pas dans le contrat
   décrit ici.
3. Pour `math-geometry-debug-alignment`, choisir une source canonique pour le
   nom de variable et la condition testée, puis aligner starter, validateur,
   référence et tests lors d’une phase ultérieure.

**Statut :** propositions IA — à valider humainement. Aucun correctif de
production n’est autorisé par le présent audit.
