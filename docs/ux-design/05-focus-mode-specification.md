# Spécification proposée : Mode Focus

## Statut et objectif

**Proposition à décider, non implémentée.** Le nom « Mode Focus » est provisoire. Son objectif est de rendre l'action courante plus saillante, sans retirer le soutien nécessaire, ni forcer le plein écran du navigateur.

Le mode s'applique à une activité ou un contrôle précis. Il ne remplace ni une navigation accessible ni les préférences de confort.

## Ce qui entre dans le mode

- Une mission et une étape active.
- Une zone de travail selon le modèle.
- Une action principale clairement identifiée.
- Un repère de position compact (étape ou question).
- L'accès persistant aux réglages de confort et à l'aide autorisée.
- Une commande « Quitter le Mode Focus » visible et nommée.
- Le feedback associé à l'action, révélé après celle-ci.

La navigation de campagne, les autres activités, tableaux de bord, statistiques, maîtrise détaillée, récompenses étendues, mémoire non pertinente, radiographie non nécessaire et console vide sont masqués ou relégués. « Masqué » signifie non affiché dans l'espace principal, pas supprimé du produit.

## Ce qui en sort

- La mission ou question active.
- Le travail saisi, construit ou la réponse.
- Les informations nécessaires pour reprendre.
- L'indication de progression.
- Les réglages de confort actifs.

En quittant le mode, la progression est conservée. Avant toute action destructrice (abandon d'un contrôle, perte d'une réponse), demander confirmation et expliquer ce qui sera conservé. Ne jamais confirmer une sortie sans raison.

## Contrat d'interaction

1. Entrer dans le mode depuis l'activité courante et annoncer le changement de contexte.
2. Garder la position d'entrée mémorisée.
3. Présenter le titre de l'activité puis sa consigne, sans déplacer le focus de manière surprenante.
4. À la fin, le focus reste dans la zone de travail ou va au feedback si l'action l'exige ; ne pas le placer sur une commande masquée.
5. Quitter avec un bouton accessible en permanence ; Escape peut être une alternative si elle est cohérente avec l'application et si elle ne détruit pas le travail.
6. À la sortie, restaurer le focus au déclencheur d'entrée ; si celui-ci n'existe plus, placer le focus sur le titre de l'activité et expliquer le contexte.

Le mode ne doit pas créer un piège clavier. Un confinement du focus est pertinent uniquement si le mode est techniquement un dialogue/modal ; dans ce cas, l'entrée, la sortie, le confinement et la restauration doivent tous être vérifiés. Un simple écran simplifié ne doit pas capturer Tab.

## Mobile, zoom et technologies d'assistance

- À 320 px et à 200 % de zoom, la mission, le contrôle d'action, la sortie et la zone active doivent rester disponibles sans défilement horizontal global.
- Les commandes secondaires peuvent se replier, mais leur nom et leur état doivent rester accessibles.
- L'ordre de lecture suit l'ordre visuel : contexte, mission, zone, action, feedback, quitter.
- Le lecteur d'écran reçoit le titre du mode, les changements d'étape et les erreurs utiles. Ne pas annoncer chaque frappe ou chaque animation.
- Les zones tactiles et cibles de carte doivent être assez grandes selon les critères retenus par le projet ; mesurer la taille réelle sur prototype avant de conclure.
- Respecter `prefers-reduced-motion`; ne pas faire dépendre la compréhension d'une animation.
- Conserver contraste, focus visible, noms accessibles et indicateurs non basés uniquement sur la couleur.

Ces points sont des exigences de conception à vérifier, pas des conformités déjà acquises.

## Aide sans distraction

L'aide est facultative et progressive : rappel court, puis détail supplémentaire si l'élève le demande. Le cours complet est un accès secondaire. Dans un contrôle, l'accès dépend des règles de l'évaluation annoncées à l'avance. Le Mode Focus ne doit jamais masquer les commandes de correction, la sortie ou un feedback nécessaire.

## Scénario de référence

```text
Étape 2 sur 5                 Quitter le Mode Focus
Mission : donner une valeur à energie.
[Rappel bref, disponible sur demande]
[Zone de construction]
[Tester]
Après action : résultat ou erreur corrigeable
```

Le wireframe n'impose pas une interface ni un composant ; il sert à valider les priorités avec les élèves et le propriétaire du projet. Les décisions ouvertes figurent dans [11-décisions-ux-à-valider.md](./11-ux-decisions-for-validation.md).
