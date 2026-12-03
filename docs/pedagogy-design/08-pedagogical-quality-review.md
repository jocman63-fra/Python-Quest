# Revue critique de la conception

**Statut :** seconde lecture critique effectuée par IA, y compris une analyse contradictoire du plan. Ce n’est ni une revue indépendante par un enseignant, ni une validation humaine.

## 1. Défauts corrigés dans les documents de conception

| Sujet | Risque initial | Décision intégrée |
|---|---|---|
| Dépendances | Mélanger prérequis et révisions pouvait créer des cycles ou rendre l’aide bloquante. | Graphe orienté sans cycle; débogage transversal et non bloquant; extensions clairement séparées. |
| Surcharge | Exiger sept étapes pour chaque petite notion aurait multiplié les exercices et l’aide. | Progression proportionnée à la complexité; preuve autonome et différée séparée sans imposer sept tâches à chaque compétence. |
| Niveau de langage | Confondre « lire une variable » avec `input()`, ou paramètres avec arguments. | Les objectifs distinguent nom/contenu, affectation/comparaison, conversion/saisie et paramètre/argument. |
| Succès par cartes | Assimiler la réussite d’un puzzle à la maîtrise Python. | Les preuves de manipulation guidée, code sans cartes et consolidation sont distinctes. |
| Programme officiel | Présenter le parcours comme couvrant tout le programme de Seconde. | Le recoupement est décrit comme partiel; aucune conformité complète n’est revendiquée. |
| Visuels | Produire une illustration pour chaque notion ou scène. | Texte/code par défaut; visuels seulement pour une structure, un état ou une évolution qui gagne réellement à être montrée. |

## 2. Constats importants encore à résoudre avant approbation

| Gravité | Constat | Pourquoi c’est important | Action documentaire / décision |
|---|---|---|---|
| Bloquant pour déclarer une méthode acquise | `gate-if`, `gate-combined`, `loop-counter`, `mars-checklist` et `cargo-count` vérifient surtout un état ou une sortie; les contrats visibles ne prouvent pas toujours l’emploi de la structure annoncée. | Un résultat fixe peut être obtenu sans apprendre la méthode attendue. | Toute activité réutilisée comme preuve doit préciser si elle évalue le résultat ou l’usage de la structure. Ajouter des scénarios variés avant de revendiquer l’autonomie. Aucun contrat n’est modifié ici. |
| Important | `gate-single` et `gate-else` ont des scénarios proches et ne vérifient pas les deux issues. | Risque de répétition et d’une notion de branche incomplètement évaluée. | Déterminer si les deux objectifs sont distincts; sinon, concevoir un exercice progressif qui teste explicitement chaque branche. |
| Important | `loop-for` valide une sortie en mode « contient », alors que son objectif annonce trois affichages. | Des lignes supplémentaires peuvent être acceptées. | Distinguer une validation exacte du nombre de tours d’une simple présence de sortie dans une future spécification. |
| Important | La plupart des fiches n’ont ni prérequis déclarés ni durée observée; les contrôles sont des items isolés. | L’ordre et la charge de lecture ne peuvent pas être vérifiés à partir de leur seule existence. | Valider le graphe, estimer puis mesurer les durées, ajouter une preuve de pratique pour les objectifs d’application. |
| Important | La documentation du Laboratoire Variables décrit une étape de découverte et une étape d’assemblage, tandis que le modèle actif et `docs/pix-lab.md` listent six étapes où l’assemblage n’est pas un identifiant autonome. | Les lecteurs peuvent penser que l’application a une étape de plus que le parcours réellement suivi. | Harmoniser ces documents lors d’une mission documentaire distincte; ils restent inchangés ici, conformément au périmètre. |
| Important | L’indicateur de réussite sans indice dans le suivi ordinaire n’identifie pas toutes les formes d’assistance. | « Sans indice » ne signifie pas nécessairement « programmation indépendante ». | Utiliser l’étiquette avec prudence et ne pas la présenter comme preuve générale d’autonomie. |
| Amélioration | Les contenus Python avancés apparaissent dans des activités mathématiques (`None`, tuples, dictionnaires, `lambda`, f-strings, `input`). | Ils peuvent devenir des prérequis implicites pour un parcours Python débutant. | Présenter ces activités comme extensions ou transferts spécialisés, pas comme seuil du noyau. |
| Amélioration | Les questions de cours n’ont pas fait l’objet d’une revue exhaustive de la plausibilité des distracteurs. | La présence d’un QCM ne garantit pas sa qualité ni son niveau Bloom. | Revoir chaque item avec un enseignant et des élèves; feedback par option pour toute future question à choix. |

## 3. Vérification croisée avec les cinq Skills

| Skill utilisé | Vérification effectuée |
|---|---|
| `learning-objectives` | Objectifs observables, critères ABCD, Bloom, prérequis, transfert, code indépendant, révision différée et ressources associées. |
| `didactic-reduction` | Noyau limité à trois principes par micro-séquence; filtres exemplaire, représentatif et transférable; extensions sorties du chemin obligatoire. |
| `assessment-design` | Les propositions exigent des scénarios non triviaux, des distracteurs issus d’erreurs plausibles et des feedbacks explicatifs. Les quiz actuels restent à revoir un par un. |
| `microlearning-design` | Une seule idée par séquence, pratique immédiate, réapparition dans un nouveau contexte et reprise différée proposée. Les structures restent en attente de confirmation humaine. |
| `storyboard` | Priorité aux visuels pour les transformations et relations; textes, listes et code gardés en texte lorsque cela suffit. |

Les Skills ne sont pas cinq enseignants indépendants. Une revue automatisée peut repérer les écarts de structure, pas certifier une progression ni prédire un résultat d’apprentissage.

## 4. Accessibilité et charge cognitive

Les documents proposent des consignes courtes, un verbe d’action, un concept par scène, des erreurs non punitives, des repères textuels en complément de la couleur et un parcours clavier équivalent. Ces exigences sont des critères à valider, pas une déclaration de conformité.

Restent à vérifier avec de vrais utilisateurs : compréhension des métaphores de mémoire, effort de lecture, sens des symboles, clarté des messages d’erreur, repérage du focus, lecture par lecteur d’écran, zoom/reflow et effets d’une tâche de calcul sur la charge globale. Ne pas introduire de lecture vocale ni de surlignage synchronisé dans cette mission.

## 5. Limites de cette revue

- L’inventaire et les compteurs ont été examinés dans les fichiers réels; aucune exécution pédagogique avec un élève n’a été faite.
- Les contrats de validation ont été comparés à plusieurs objectifs représentatifs; cette revue ne certifie pas la correction ou la qualité de chaque solution de référence.
- Les retours d’erreur, la difficulté réelle, le temps moyen et les taux de réussite humains ne sont pas mesurés.
- Les sources officielles soutiennent les recoupements de programme, mais l’enseignant doit confirmer la version applicable et la couverture exacte avant toute publication.
- Aucun test logiciel n’a été exécuté, car seuls des documents de conception ont été ajoutés.

## 6. Conclusion de qualité

La conception est **prête pour une revue humaine**, mais pas pour développement sans décisions supplémentaires. Les objectifs, exemples de fiches, inventaire et priorités sont définis; les écarts de validation et de documentation sont consignés. Aucun élément n’est déclaré approuvé, testé avec utilisateur ou validé humainement.
