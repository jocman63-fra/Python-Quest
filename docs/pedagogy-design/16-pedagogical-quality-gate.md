# Contrôle qualité pédagogique avant toute implémentation

**Statut :** grille de validation proposée pour les 17 documents de conception. Cette grille ne signifie pas que les points sont déjà passés. Aucun changement de code produit n’est autorisé par le présent dossier.

## Utilisation

Chaque critère reçoit un statut **À faire / En cours / Conforme / Non conforme / Non applicable**, une preuve liée et un responsable. Ne pas confondre une revue de documents par IA avec un essai d’enseignant, une passation élève ou une validation de production. Une porte ne passe à **Conforme** qu’avec la preuve attendue.

## Porte 0 — Périmètre et traçabilité

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Conserver exactement les 53 identifiants d’objectifs et les 11 modules approuvés comme base de travail. | Concordance de 02, 03, 10, 11 et 15; aucun objectif nouveau présenté comme acquis. | Propriétaire du projet + enseignant |
| Distinguer proposition, contenu existant, implémentation et validation. | Chaque document porte un statut; les labs futurs sont identifiés comme idées. | Propriétaire du projet |
| Ne pas modifier activités, validateur, progression, sauvegardes, fiches de cours, code produit ou Skills dans cette phase documentaire. | Liste des fichiers modifiés limitée aux docs de conception autorisés; contrôle Git final. | Propriétaire du projet |
| Préserver les deux campagnes Python et mathématiques et ne pas présenter les mathématiques comme compétences Python supplémentaires. | Revue des documents de portée et des exemples de transfert. | Enseignant + propriétaire |

**Échec de porte :** tout décalage d’identifiant, ajout non validé, affirmation d’implémentation inexistante ou modification de périmètre bloque l’approbation.

## Porte 1 — Objectifs, progression et séquences

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Chacun des 53 objectifs possède une formulation observable, des prérequis cohérents et une preuve adaptée. | Carte 02 et matrice 15 comparées ligne à ligne. | Enseignant |
| Les prérequis ne créent pas de cycle et ne rendent pas le débogage rétroactivement bloquant. | Revue du graphe et parcours d’exemple. | Concepteur pédagogique |
| Chaque idée nouvelle est suivie d’une pratique immédiate; plusieurs idées sont séparées en séquences minces. | Séquences 10; revue de chaque séquence par le concepteur. | Concepteur pédagogique |
| Une activité visuelle n’est jamais utilisée comme seule preuve de code autonome. | Distinction R/M/C/T/A/D dans 03, 10, 12 et 15. | Enseignant |
| Les durées de 3–7 minutes et des mini-évaluations de 5–10 minutes sont vérifiées par passation chronométrée. | Temps observés par activité et retours de plusieurs élèves; pas une estimation rédactionnelle seule. | Enseignant |
| Les révisions différées utilisent une surface nouvelle et une aide réduite. | Items REV-M01–M11 relus; date/format consignés lors d’un éventuel pilote. | Concepteur pédagogique |

## Porte 2 — Catalogue d’exercices et visuels

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Les 21 fiches ont un identifiant proposé unique; E01–E11 renvoient à 06 et E12–E21 donnent une fiche complète. | Index de 11 et correspondance des sections de 06. | Propriétaire + concepteur |
| Chaque exercice présente énoncé, action, matériel, solution, résultat, explication, erreur/feedback, transfert, autonomie, reprise, cours associé et critère. | Liste de contrôle par fiche, avec exceptions explicitement justifiées. | Concepteur pédagogique |
| Le code de référence répond à la consigne et ne demande pas une notion non enseignée. | Revue technique Python, exécution locale des solutions exécutables et cas annoncés. | Relecteur Python |
| Les contextes et noms de variables n’introduisent pas d’ambiguïté linguistique ou mathématique. | Relecture enseignant; tests de compréhension avec élèves avant production. | Enseignant |
| Les visuels respectent les conventions existantes, ne reposent pas seulement sur la couleur et ont un équivalent textuel. | Revue V1–V6 avec vérification d’accessibilité et de cohérence visuelle. | Design/Accessibilité |
| Les propositions de cartes restent non implémentées et passent ensuite par une décision produit distincte. | Approbation écrite de périmètre avant ticket technique. | Propriétaire du projet |

## Porte 3 — Évaluations et barèmes

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Le dossier comprend 11 mini-évaluations (5–10 min) associées aux 11 modules. | Liste MINI-01 à MINI-11 et revue de durée. | Enseignant |
| Il comprend 7 chapitres et deux formes A/B pour chacun, soit 14 sujets (15–25 min). | Liste CH1-A/B à CH7-A/B, tableau des objectifs, revue des deux formes côte à côte. | Enseignant |
| Les formes A/B visent les mêmes objectifs, mêmes types de tâche, longueur et critères; leur équivalence statistique n’est pas revendiquée sans étude. | Grille comparative et éventuel essai chronométré. | Enseignant + évaluateur |
| Trois contrôles blancs distincts sont fournis, 30–45 min, chacun noté sur 20, sans cartes ni indices. | BLANC-01 à BLANC-03, consignes et barèmes. | Enseignant |
| Les corrigés couvrent chaque sujet; les alternatives valides et le crédit partiel sont explicités. | Tableau 13/14 vérifié sujet par sujet. | Enseignant |
| Logique, structure, syntaxe, résultat et autonomie ne sont pas confondus dans les points. | Barèmes analytiques, absence de doubles pénalités, test de correction par deux évaluateurs si possible. | Enseignant |
| L’environnement réel, ressources permises, aménagements, supervision et conditions d’exécution sont confirmés. | Fiche de passation et accord de l’établissement. | Enseignant |
| Les mini-évaluations ne servent pas à conclure seules à une maîtrise durable ou à bloquer l’élève. | Règles d’usage, tableau de profil et mécanisme de reprise. | Propriétaire + enseignant |

## Porte 4 — Vérification technique des solutions

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Chaque bloc de solution Python est analysé pour sa syntaxe; les extraits volontairement fautifs sont étiquetés comme tels. | Liste des blocs vérifiés, erreurs attendues séparées des solutions. | Relecteur Python |
| Chaque solution exécutable est lancée localement dans Python lorsque possible. | Version Python, code/scénario, sortie réelle et statut consignés. | Relecteur Python |
| Les cas normaux, limites et absents/presents annoncés correspondent aux sorties observées. | Tableau d’assertions ou journal d’exécution reproductible. | Relecteur Python |
| Toute solution non exécutée porte exactement une mention honnête de revue statique, sans résultat inventé. | Étiquette « Solution revue statiquement, non exécutée ». | Relecteur Python |
| Les snippets d’évaluation n’utilisent aucune dépendance externe ni comportement non enseigné. | Exécution dans l’environnement Python standard ciblé et revue de niveau. | Relecteur Python |

## Porte 5 — Revue humaine et pilote

| Critère vérifiable | Preuve attendue | Décideur |
|---|---|---|
| Un enseignant confirme la profondeur du programme de Seconde et les conditions réelles d’évaluation. | Commentaires annotés et décisions consignées; pas de déclaration de conformité complète implicite. | Enseignant |
| Les consignes, distracteurs, temps et feedback sont essayés avec des élèves représentatifs. | Notes de passation, erreurs observées et modifications traçables; consentement et confidentialité respectés. | Équipe pédagogique |
| Les supports restent utilisables au clavier, en lecteur d’écran et sans perception des couleurs. | Vérifications d’accessibilité et solution textuelle équivalente. | Responsable accessibilité |
| Les résultats séparés par compétence ne confondent pas manipulation guidée, code autonome et reprise différée. | Revue du modèle d’évaluation et exemples d’interprétation. | Enseignant + produit |
| Les risques d’algorithme adaptatif sont examinés : explication des recommandations, possibilité de continuer, absence de pénalité cachée. | Revue de l’expérience apprenant et décisions de gouvernance. | Propriétaire du produit |
| L’approbation finale précise les parties acceptées, à réviser, abandonnées et éventuellement autorisées à entrer en développement. | Décision signée et périmètre de la prochaine phase. | Propriétaire du projet |

## Portes et décisions en attente

| Porte | État au moment de la rédaction | Blocage principal |
|---|---|---|
| 0 — Périmètre | Documentairement conforme; contrôle Git final requis | Approbation du propriétaire |
| 1 — Progression | Proposition complète | Validation humaine des prérequis, durées et formulations |
| 2 — Exercices/visuels | Fiches proposées | Exécuter les solutions, tester compréhension/accessibilité |
| 3 — Évaluations | Sujets et corrigés proposés | Revue enseignant, chronométrage, équivalence A/B |
| 4 — Technique | À vérifier | Exécution des solutions et comparaison des résultats |
| 5 — Pilote | Non réalisé | Accès à des enseignants/élèves et autorisation de test |

**Décision demandée avant développement :** valider ou amender le périmètre et les sujets; désigner un enseignant/relecteur Python; choisir les participants et conditions du pilote; confirmer l’environnement et les aménagements; autoriser séparément toute implémentation ultérieure. Aucun silence ne vaut approbation.
