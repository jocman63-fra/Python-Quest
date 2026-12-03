# Grammaire visuelle proposée pour les cartes

## Principe

Cette grammaire est une spécification de cohérence à valider, pas une demande de nouveau composant ni une modification de la palette existante. Pour chaque famille, conserver la cohérence entre **type, couleur, forme, libellé et comportement**. La couleur ne doit jamais être le seul indice.

L'inspection a repéré des données de conception des cartes dans `src/lab/labCardDesign.ts`, le constructeur dans `src/lab/BlockBuilder.tsx` et les styles dans `src/lab/variableLab.css`. Les noms exacts, teintes et compatibilité de chaque catégorie doivent être confirmés contre les cartes réelles avant d'adopter la table ci-dessous.

## Familles à distinguer

| Famille | Rôle apprenant | Indice non chromatique requis | Exemple de libellé |
|---|---|---|---|
| Variable | Nom désignant une valeur | Étiquette « variable » ou pictogramme cohérent | `energie` |
| Valeur | Donnée littérale ou résultat | Étiquette « valeur » / style de contenu | `100` |
| Affectation | Relation de mise à jour | Symbole et texte annoncés, jamais une couleur seule | `=` / « reçoit » |
| Opérateur | Opération de calcul | Symbole accompagné d'un nom compréhensible | `+` / « additionner » |
| Comparaison | Test de relation | Symbole et lecture explicite | `>` / « supérieur à » |
| Action / fonction | Instruction à exécuter | Forme/étiquette d'action distinctive | nom de fonction |
| Structure | Contrôle de flux ou bloc logique | Contour/forme de bloc et nom textuel | `si`, `répéter` |
| Ponctuation | Délimiteur ou séparateur | Caractère visible et vocalisable | `(`, `:`, `,` |

La distinction entre une valeur textuelle, un nombre, un booléen et un nom de variable doit être enseignée par le contenu, pas supposée à partir de la seule couleur. La terminologie française doit être introduite au niveau approprié.

## États requis

| État | Apparence et information | Comportement |
|---|---|---|
| Disponible | Famille, contenu et consigne de destination lisibles | Sélectionnable par clic/toucher et clavier. |
| Sélectionné | Indicateur supplémentaire (bordure/repère/texte) et nom accessible annonçant l'état | L'emplacement cible est indiqué clairement ; l'état ne dépend pas de la couleur. |
| Focus | Anneau visible avec contraste suffisant, distinct de la sélection | Tab/Shift+Tab atteignent la carte et les actions. |
| Déplacé / placé | Ordre ou emplacement présenté visuellement et dans le nom accessible | Annoncer la nouvelle position sans voler le focus. |
| Erreur | Message textuel près de la zone concernée ; indication non chromatique | Dire quoi corriger, garder le contenu modifiable. |
| Correct | Confirmation textuelle et indicateur visuel distinct | Ne pas se limiter à une animation ou à un changement de teinte. |
| Désactivé | Raison expliquée, contraste toujours lisible | Ne pas créer de carte visuellement disponible mais impossible à utiliser. |

## Comportement et récupération

- Le glisser-déposer peut rester une voie rapide, mais ne doit pas être la seule voie.
- Le chemin clic-emplacement puis clic-carte doit être indiqué au moment utile.
- Chaque carte placée doit pouvoir être repositionnée ou retirée sans perdre les autres cartes.
- Si annuler/rétablir sont présents, ils ont des noms précis et un état activé/désactivé compréhensible. La commande de retrait reste découvrable même si une action d'annulation existe.
- Après déplacement ou retrait par clavier, conserver un focus prévisible : carte déplacée, emplacement destination, ou action suivante explicitement définie.
- La banque de cartes et le programme utilisent la même grammaire, avec la même famille, le même libellé et les mêmes affordances.
- Ne pas imposer de cible minuscule ni un geste tactile précis ; vérifier les dimensions sur prototype.

## Alternative textuelle

Le nom accessible d'une carte combine, si utile, son contenu et sa famille (ex. « valeur, 100 »), puis sa position/son état. Les instructions de déplacement et les commandes de correction doivent être atteignables avec clavier, lecteur d'écran et tactile. Le contrôle vocal doit pouvoir distinguer plusieurs cartes au contenu identique par contexte ou position.

## Validation

Tester la discrimination de familles en monochrome, au clavier, avec zoom et lecteur d'écran. Demander à l'élève d'identifier la carte, de la placer, de l'annuler, de la retirer et de corriger une erreur. La répétition d'un code couleur sans test ne prouve pas une grammaire compréhensible.

Les comportements d'accessibilité communs sont détaillés dans [07-accessibility-behavior.md](./07-accessibility-behavior.md) et les critères dans [09-prioritized-ux-backlog.md](./09-prioritized-ux-backlog.md).
