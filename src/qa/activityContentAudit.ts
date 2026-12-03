import activityInventoryRaw from '../../docs/activity-inventory-after.json?raw'
import { mathWorlds } from '../content/mathWorlds'
import { mathReferenceSolutions } from '../content/math-reference-solutions.test-data'
import { referenceSolutions } from '../content/reference-solutions.test-data'
import { worlds } from '../content/worlds'

export type ClarityStatus = 'green' | 'orange' | 'red'
export type ActivityAuditFilter =
  | 'parameters'
  | 'variables'
  | 'result'
  | 'example'
  | 'validator'
  | 'awaiting-human'

export type ActivityAuditIssue = {
  clarity: ClarityStatus
  priority: 'P0' | 'P1' | 'P2'
  reason: string
  beforePrompt: string
  beforeStarter?: string
  filters: ActivityAuditFilter[]
  implementationStatus: 'implemented'
  technicalStatus: 'pending' | 'passed'
  humanValidationStatus: 'pending'
}

const referenceSolutionsById = { ...referenceSolutions, ...mathReferenceSolutions }

function promptSnapshot(heading: string, intro: string, goal: string, example?: string): string {
  return [
    `Titre : ${heading}`,
    `Contexte : ${intro}`,
    `Objectif : ${goal}`,
    ...(example ? [`Exemple : ${example}`] : []),
  ].join('\n')
}

function completedIssue(
  clarity: ClarityStatus,
  priority: ActivityAuditIssue['priority'],
  reason: string,
  beforePrompt: string,
  filters: ActivityAuditFilter[],
  beforeStarter?: string,
): ActivityAuditIssue {
  return {
    clarity,
    priority,
    reason,
    beforePrompt,
    beforeStarter,
    filters,
    implementationStatus: 'implemented',
    technicalStatus: 'passed',
    humanValidationStatus: 'pending',
  }
}

const knownIssues: Record<string, ActivityAuditIssue> = {
  'math-numbers-boss': completedIssue('red', 'P0', 'Le rôle des paramètres, le sens des deux valeurs renvoyées et leur ordre manquaient de précision; un test utilisateur a signalé un blocage.', promptSnapshot('Défi final : partage exact', 'PIX doit calculer combien de boîtes remplir et ce qui restera.', 'Écris partager(n, capacite), qui renvoie (nombre_de_boites, reste). La capacité est positive.'), ['parameters', 'variables', 'result', 'example', 'awaiting-human']),
  'math-geometry-debug-alignment': completedIssue('red', 'P0', 'Le starter utilisait un nom différent de celui attendu par le validateur; les couches de contenu doivent partager le nom alignes.', promptSnapshot('Repérer un point hors de la droite', 'PIX teste l’alignement de A(0,0), B(2,2) et C(4,4).', 'Corrige le calcul pour que alignes soit vrai.'), ['validator', 'awaiting-human'], 'A = (0, 0)\nB = (2, 2)\nC = (4, 4)\nlignes = (B[0] - A[0]) * (C[1] - A[1]) == (B[1] - A[1]) * (C[0] - A[0]) + 1\nassert alignes is True'),
  'cargo-boss': completedIssue('orange', 'P1', 'Le contexte promettait de signaler les réserves faibles, mais le contrat, la référence et les tests ne calculaient que la somme.', promptSnapshot('Fais le bilan du chargement', 'Le cargo doit compter ses unités et signaler les réserves faibles.', 'Crée bilan(stock) qui renvoie la somme des quantités et fonctionne avec différentes listes.'), ['validator', 'awaiting-human']),
  'math-numbers-square-root': completedIssue('orange', 'P2', 'L’exemple de circonférence était peu relié à la longueur recherchée.', promptSnapshot('Calculer une racine', 'Le carré d’une distance mesurée vaut 144.', 'Utilise math.sqrt() et affecte 12 à racine.', 'import math\nrayon = 9\ncirconference = 2 * math.pi * rayon'), ['example', 'awaiting-human']),
  'math-equations-short': completedIssue('orange', 'P2', 'L’exemple du périmètre n’illustrait pas le calcul demandé et le résultat attendu n’était pas nommé.', promptSnapshot('Calculer une expression', 'PIX vérifie la valeur de 2(x + 3) pour x = 4.', 'Calcule expression en respectant les parenthèses.', 'largeur = 5\nperimetre_carre = 4 * largeur'), ['result', 'example', 'awaiting-human']),
  'math-geometry-midpoint': completedIssue('orange', 'P2', 'L’exemple sur le premier et le dernier élément était sans rapport avec le milieu; le format et l’ordre des coordonnées étaient implicites.', promptSnapshot('Programmer un milieu', 'Deux points sont repérés par leurs coordonnées.', 'Écris milieu(A, B) qui renvoie les coordonnées du milieu sous forme de tuple.', 'def premier_et_dernier(valeurs):\n    return (valeurs[0], valeurs[-1])'), ['parameters', 'result', 'example', 'awaiting-human']),
  'math-geometry-translation': completedIssue('orange', 'P2', 'L’exemple illustrait une symétrie, et non la translation demandée.', promptSnapshot('Calculer des coordonnées', 'PIX déplace le point (2, -1) du vecteur (3, 4).', 'Crée image, le point obtenu en ajoutant le vecteur aux coordonnées.', 'point = (2, 3)\nsymetrique = (-point[0], -point[1])'), ['result', 'example', 'awaiting-human']),
  'math-statistics-frequency': completedIssue('orange', 'P2', 'L’exemple de moyenne était sans rapport direct avec les nombres de succès et d’essais; la variable attendue n’était pas nommée.', promptSnapshot('Calculer une proportion', 'Un événement est observé 12 fois sur 40 essais.', 'Calcule frequence sous forme décimale.', 'def moyenne(notes):\n    return sum(notes) / len(notes)'), ['variables', 'result', 'example', 'awaiting-human']),
  'loop-boss': completedIssue('green', 'P2', 'La liste attendue et le résultat pour une liste vide n’étaient pas explicités; la boucle reste une exigence de cette mission.', promptSnapshot('Répare la navigation', 'Le chronomètre et le journal doivent fonctionner ensemble.', 'Écris la fonction compter(durees) qui renvoie la somme des durées avec une boucle. Elle doit fonctionner pour plusieurs listes.'), ['parameters', 'result', 'awaiting-human']),
  'function-define': completedIssue('green', 'P2', 'Le rôle du paramètre générique n était implicite.', promptSnapshot('Fabrique une fonction', 'Une fonction donne un nom à une action réutilisable.', 'Crée double(n) qui renvoie n multiplié par deux.'), ['parameters', 'result', 'awaiting-human']),
  'function-debug-indent': completedIssue('green', 'P2', 'Le paramètre n du cube n’était pas défini dans le contexte.', promptSnapshot('Le bloc est décalé', 'Le code du module n’est pas rangé dans la fonction.', 'Corrige l’indentation pour que cube(3) renvoie 27.'), ['parameters', 'awaiting-human']),
  'function-max': completedIssue('green', 'P2', 'Les deux paramètres a et b n’étaient pas reliés explicitement aux deux valeurs à comparer; l’exemple de liste n’illustrait pas cette comparaison.', promptSnapshot('Crée un outil de comparaison', 'PIX compare deux sources d’énergie.', 'Crée meilleure(a, b) qui renvoie la plus grande valeur.', 'def premier_element(liste):\n    return liste[0]'), ['parameters', 'result', 'example', 'awaiting-human']),
  'mars-function': completedIssue('green', 'P2', 'Le contexte parlait de conversion alors que l’activité additionne une liste de distances.', promptSnapshot('Écris un calcul réutilisable', 'PIX doit convertir des unités de navigation.', 'Crée distance_totale(etapes) qui renvoie la somme des nombres reçus.'), ['parameters', 'result', 'awaiting-human']),
  'mars-crew': completedIssue('green', 'P2', 'Le contenu de la liste noms et le cas de la liste vide n’étaient pas explicités.', promptSnapshot('Prépare le manifeste humain', 'PIX doit compter les membres avant de fermer l’écoutille.', 'Crée une fonction compter_equipage(noms) qui renvoie le nombre de personnes.'), ['parameters', 'result', 'awaiting-human']),
  'mars-boss': completedIssue('green', 'P2', 'Les types de paramètres et le comportement avec une liste d’étapes vide n’étaient pas définis.', promptSnapshot('Pilote la mission finale', 'PIX doit vérifier plusieurs étapes du trajet et décider si l’atterrissage est sûr.', 'Crée atterrissage(etapes, energie) : la fonction renvoie « ok » si chaque étape est positive et l’énergie au moins 50, sinon « attente ». Teste toutes les entrées.'), ['parameters', 'result', 'awaiting-human']),
  'math-numbers-prime': completedIssue('green', 'P2', 'Le type de n et les deux valeurs booléennes renvoyées n’étaient pas nommés.', promptSnapshot('Chercher un diviseur', 'PIX doit vérifier si 29 peut être divisé autrement que par 1 et lui-même.', 'Écris est_premier(n), en testant les diviseurs jusqu’à la racine carrée de n.'), ['parameters', 'result', 'awaiting-human']),
  'math-percentages-boss': completedIssue('green', 'P2', 'Les rôles des paramètres étaient implicites et les taux pouvaient être lus comme des décimaux plutôt que comme des pourcentages.', promptSnapshot('Défi final : évolutions successives', 'Le budget subit deux évolutions avant le départ.', 'Écris evolution(montant, taux1, taux2) qui renvoie le montant final exact.'), ['parameters', 'result', 'awaiting-human']),
  'math-equations-solve': completedIssue('green', 'P2', 'Le rôle des coefficients a et b dans l’équation n’était pas rappelé.', promptSnapshot('Écrire une fonction de résolution', 'Le solveur doit aussi signaler le cas où a vaut zéro.', 'Écris resoudre(a, b) qui renvoie -b/a si a ≠ 0 et None sinon.'), ['parameters', 'result', 'awaiting-human']),
  'math-equations-factorisation': completedIssue('green', 'P2', 'Le paramètre x et la valeur renvoyée par la fonction étaient peu explicites.', promptSnapshot('Pour aller plus loin', 'PIX compare x² - 9 avec (x - 3)(x + 3) sur plusieurs valeurs.', 'Écris difference_carres(x) et vérifie l’égalité numériquement pour x de -5 à 5.'), ['parameters', 'result', 'awaiting-human']),
  'math-equations-boss': completedIssue('green', 'P2', 'Le rôle de borne et son domaine n’étaient pas définis.', promptSnapshot('Défi final : recherche exhaustive', 'Le terminal connaît une équation, mais pas la valeur de x.', 'Écris solutions_entieres(a, b, c, borne) pour lister les entiers x tels que ax + b = c dans [-borne, borne].'), ['parameters', 'result', 'awaiting-human']),
  'math-functions-affine': completedIssue('green', 'P2', 'Le paramètre x et le fait que f renvoie son image n’étaient pas explicites.', promptSnapshot('Calculer une image', 'Une fonction affine transforme une valeur en une autre.', 'Programme f(x) = 2x + 3 puis vérifie que f(5) vaut 13.'), ['parameters', 'result', 'awaiting-human']),
  'math-functions-debug-inverse': completedIssue('green', 'P2', 'Le rôle de x était implicite dans le contrat de correction.', promptSnapshot('Gérer le domaine', 'Le capteur ne doit pas diviser par zéro.', 'Corrige inverse(x) : elle renvoie None si x vaut 0, sinon 1/x.'), ['parameters', 'result', 'awaiting-human']),
  'math-functions-sqrt-domain': completedIssue('green', 'P2', 'Le rôle de x était implicite dans la fonction de racine.', promptSnapshot('Contrôler une entrée', 'La racine carrée réelle n’est définie que pour x ≥ 0.', 'Écris racine(x) qui renvoie None si x < 0, sinon math.sqrt(x).'), ['parameters', 'result', 'awaiting-human']),
  'math-functions-lambda-bonus': completedIssue('green', 'P2', 'Le paramètre de la fonction lambda n’était pas décrit comme une entrée.', promptSnapshot('Pour aller plus loin', 'Une fonction courte peut aussi être décrite par une expression lambda.', 'Crée double avec lambda pour renvoyer le double d’un nombre.'), ['parameters', 'result', 'awaiting-human']),
  'math-functions-boss': completedIssue('green', 'P2', 'Le rôle de chaque paramètre dans les deux forfaits n’était pas distingué.', promptSnapshot('Défi final : seuil de rentabilité', 'Deux forfaits ont un coût fixe et un coût par unité.', 'Écris moins_cher(a_fixe, a_unite, b_fixe, b_unite, x) qui renvoie "A", "B" ou "egal".'), ['parameters', 'result', 'awaiting-human']),
  'math-geometry-distance': completedIssue('green', 'P2', 'Le format des paramètres A et B et la nature du résultat n’étaient pas précisés.', promptSnapshot('Mesurer un trajet', 'PIX compare deux points sur une carte.', 'Écris distance(A, B) avec la formule et math.sqrt().'), ['parameters', 'result', 'awaiting-human']),
  'math-geometry-parallel': completedIssue('green', 'P2', 'Les paramètres a1, b1, a2 et b2 n’étaient pas associés aux deux équations de droites.', promptSnapshot('Tester le parallélisme', 'Deux droites non verticales ont le même coefficient directeur.', 'Écris paralleles(a1, b1, a2, b2) pour comparer les pentes.'), ['parameters', 'result', 'awaiting-human']),
  'math-geometry-boss': completedIssue('green', 'P2', 'Le format des sommets et la valeur booléenne renvoyée n’étaient pas explicités.', promptSnapshot('Défi final : vérifier une figure', 'PIX reçoit quatre sommets A, B, C et D dans l’ordre.', 'Écris parallelogramme(A, B, C, D) en comparant les milieux des diagonales.'), ['parameters', 'result', 'awaiting-human']),
  'math-statistics-mean': completedIssue('green', 'P2', 'Le contenu de la liste valeurs n’était pas explicitement relié aux durées de parcours.', promptSnapshot('Calculer une moyenne', 'Trois trajets ont duré 4, 5 et 9 minutes.', 'Écris moyenne(valeurs) qui renvoie None pour une liste vide, sinon la moyenne.'), ['parameters', 'result', 'awaiting-human']),
  'math-statistics-median': completedIssue('green', 'P2', 'Le type de données de valeurs et le cas vide n’étaient pas rappelés dans l’objectif.', promptSnapshot('Programmer la médiane', 'La convention ici est la médiane usuelle : moyenne des deux valeurs centrales si l’effectif est pair.', 'Écris mediane(valeurs), en triant une copie de la liste.'), ['parameters', 'result', 'awaiting-human']),
  'math-statistics-quartiles': completedIssue('green', 'P2', 'Le contenu de valeurs et l’ordre des valeurs renvoyées pouvaient être plus explicites; l’exemple de minimum ne montrait pas les quartiles.', promptSnapshot('Calculer Q1 et Q3', 'Convention utilisée : rangs ceil(n/4) et ceil(3n/4) dans la liste triée, rangs comptés à partir de 1.', 'Écris quartiles(valeurs) qui renvoie (Q1, Q3) ou None si la liste est vide.', 'effectif = len(donnees)\nminimum = min(donnees)'), ['parameters', 'result', 'example', 'awaiting-human']),
  'math-statistics-boss': completedIssue('green', 'P2', 'Les clés exactes du dictionnaire attendu n’étaient pas spécifiées.', promptSnapshot('Défi final : analyser des séries', 'Deux équipes ont relevé plusieurs temps de parcours.', 'Écris bilan(donnees) qui renvoie moyenne, médiane, minimum, maximum et étendue dans un dictionnaire. Une liste vide renvoie None.'), ['parameters', 'result', 'awaiting-human']),
  'math-probability-frequency': completedIssue('green', 'P2', 'Le contenu des paramètres resultats et cible et le format du résultat n’étaient pas assez directs.', promptSnapshot('Compter un événement', 'Les résultats d’une expérience sont déjà enregistrés.', 'Écris frequence(resultats, cible) en gérant une liste vide par None.'), ['parameters', 'result', 'awaiting-human']),
}

function parseInventoryIds(raw: string): Set<string> {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) throw new Error('L’inventaire QA doit être un tableau.')

  const ids = parsed.map((item: unknown) => {
    if (typeof item !== 'object' || item === null || !('id' in item) || typeof item.id !== 'string') {
      throw new Error('Un enregistrement de l’inventaire QA ne contient pas d’identifiant valide.')
    }
    return item.id
  })

  const uniqueIds = new Set(ids)
  if (uniqueIds.size !== ids.length) throw new Error('L’inventaire QA contient des identifiants en double.')
  return uniqueIds
}

export const productionActivityEntries = [...worlds, ...mathWorlds].flatMap((world, worldIndex) => (
  world.activities.map((activity, order) => ({
    campaign: worldIndex < worlds.length ? 'Python' : 'Mathématiques',
    world,
    order: order + 1,
    activity,
    reference: referenceSolutionsById[activity.id],
  }))
))

const inventoryIds = parseInventoryIds(activityInventoryRaw)
const productionIds = productionActivityEntries.map(({ activity }) => activity.id)
const productionIdSet = new Set(productionIds)
const missingIds = [...inventoryIds].filter((id) => !productionIdSet.has(id))
const unexpectedIds = [...productionIdSet].filter((id) => !inventoryIds.has(id))

if (
  productionActivityEntries.length !== 119
  || productionIdSet.size !== productionActivityEntries.length
  || missingIds.length > 0
  || unexpectedIds.length > 0
) {
  throw new Error(
    `Couverture QA incohérente : ${productionActivityEntries.length} activités, `
    + `${missingIds.length} ID(s) manquant(s), ${unexpectedIds.length} ID(s) inattendu(s).`,
  )
}

const unknownIssueIds = Object.keys(knownIssues).filter((id) => !productionIdSet.has(id))
if (unknownIssueIds.length > 0) {
  throw new Error(`L’audit QA contient des ID inconnus : ${unknownIssueIds.join(', ')}.`)
}

export function getActivityAuditIssue(activityId: string): ActivityAuditIssue | undefined {
  return knownIssues[activityId]
}

export function getActivityClarity(activityId: string): ClarityStatus {
  if (!productionIdSet.has(activityId)) {
    throw new Error(`Aucune activité auditée ne correspond à l’ID ${activityId}.`)
  }
  return knownIssues[activityId]?.clarity ?? 'green'
}

export function getActivityFunctionIds(): Set<string> {
  return new Set(productionActivityEntries.flatMap(({ activity, reference }) => {
    const skillTags = [activity.skill, ...(activity.secondarySkills ?? [])]
    const taggedForFunctions = skillTags.some((skill) => /function|return|parameter/i.test(skill))
    const definesFunction = /\bdef\s+[A-Za-z_]\w*\s*\(/.test(reference?.solution ?? '')
    const quizText = activity.type === 'quiz'
      ? [
          activity.prompt,
          ...(activity.options ?? []).map((option) => option.text),
        ].join(' ')
      : ''
    const quizChecksFunctionConcept = /function|return|parameter|paramètre|fonction/i.test(quizText)
    return taggedForFunctions || definesFunction || quizChecksFunctionConcept ? [activity.id] : []
  }))
}

const actionVerbPattern = /\b(écris|ecris|crée|cree|complète|complete|corrige|choisis|choisir|affiche|afficher|calcule|calculer|renvoie|renvoyer|retourne|retourner|prédis|predis|ordonne|construis|teste|vérifie|verifie|cherche|trouve|détermine|determine|sélectionne|selectionne)\b/iu
const resultPattern = /\b(renvoie|renvoyer|retourne|retourner|affiche|afficher|résultat|resultat|sortie|vaut|égal|égale|également|contient|liste)\b/iu

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function getAutomaticEditorialWarnings(
  entry: (typeof productionActivityEntries)[number],
): string[] {
  const { activity, reference } = entry
  const text = activity.type === 'quiz'
    ? `${activity.heading} ${activity.intro} ${activity.prompt}`
    : `${activity.heading} ${activity.intro} ${activity.goal}`
  const warnings: string[] = []

  if (!actionVerbPattern.test(text)) warnings.push('Action attendue à vérifier : aucun verbe d’action reconnu par la règle automatique.')
  if (activity.type !== 'quiz' && !resultPattern.test(text)) warnings.push('Résultat attendu à vérifier : la règle automatique ne repère pas de sortie ou de valeur.')

  const wordCount = text.trim().split(/\s+/u).filter(Boolean).length
  if (wordCount > 120) warnings.push(`Consigne longue à relire (${wordCount} mots); ce seuil est un signal, pas une limite de qualité.`)

  const functionDefinition = reference?.solution.match(/\bdef\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/)
  if (functionDefinition) {
    const [, functionName, rawParameters] = functionDefinition
    if (!/\bfonction\b/iu.test(text) && !text.includes(functionName)) {
      warnings.push(`La référence définit ${functionName}; vérifier si l’énoncé précise qu’il faut écrire ou appeler une fonction.`)
    }

    const parameters = rawParameters
      .split(',')
      .map((parameter) => parameter.trim().split(/[=:]/u)[0].trim())
      .filter((parameter) => parameter.length > 0 && parameter !== 'self')
    const missingParameters = parameters.filter((parameter) => !new RegExp(`\\b${escapeRegex(parameter)}\\b`, 'u').test(text))
    if (missingParameters.length > 0) {
      warnings.push(`Paramètre(s) de la référence non repéré(s) dans l’énoncé : ${missingParameters.join(', ')}.`)
    }
  }

  const returnsTuple = /\breturn\s*\([^)\n]+,\s*[^)\n]+\)|\breturn\s+[^,\n]+,\s*[^,\n]+/u.test(reference?.solution ?? '')
  if (returnsTuple && !/\b(tuple|ordre|premier|première|second|seconde|deuxième|dans cet ordre)\b/iu.test(text)) {
    warnings.push('La référence renvoie plusieurs valeurs; vérifier que leur sens et leur ordre sont expliqués.')
  }

  if (activity.type !== 'quiz' && activity.example && reference?.solution) {
    const normalize = (value: string) => value.replace(/\s+/gu, '').replace(/["']/gu, '')
    if (normalize(activity.example) === normalize(reference.solution)) {
      warnings.push('L’exemple est identique à la solution de référence; vérifier qu’il ne révèle pas le cas final.')
    }
  }

  return warnings
}
