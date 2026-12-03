import { mathWorlds } from './content/mathWorlds'
import { courseForSkill, courseSheetForId, courseSheetForLegacyId, type CourseSheet } from './content/courses'
import { worlds } from './content/worlds'
import type { ActivityLearningRecord, Progress } from './progress'
import { VARIABLE_LAB_ID, isVariableLabConsolidationDue } from './lab/labModel'

export interface ReviewTopic {
  id: string
  worldId: string
  worldTitle: string
  title: string
  skill: string
  status: 'À revoir' | 'À consolider' | 'Révision prévue'
  reasons: string[]
  lastWorkedAt?: number
  manual: boolean
  adaptive: boolean
  due: boolean
  labReview?: boolean
  labRecommended?: boolean
}

const errorGuidance: Record<string, string> = {
  syntax: 'Une erreur de syntaxe est revenue : vérifie les parenthèses, les guillemets et les deux-points.',
  indentation: 'L’indentation a demandé plusieurs ajustements : vérifie les blocs et leurs espaces.',
  'undefined-name': 'Un nom de variable a été difficile à repérer : relis son orthographe à chaque endroit.',
  'type-conversion': 'Les types de données ont demandé de l’attention : vérifie si tu manipules du texte ou un nombre.',
  'division-by-zero': 'Le calcul a rencontré une division par zéro : vérifie les valeurs possibles du diviseur.',
  assertion: 'Le résultat attendu n’a pas encore été obtenu : compare les valeurs intermédiaires au résultat demandé.',
  output: 'La sortie affichée ne correspondait pas encore : vérifie le texte et les valeurs produits.',
  'incorrect-answer': 'Plusieurs essais indiquent qu’un rappel rapide de cette notion pourrait aider.',
}

export function collectReviewTopics(progress: Progress, now = Date.now()): ReviewTopic[] {
  const topics = new Map<string, ReviewTopic>()
  const latestBySkill = new Map<string, number>()
  const recordsBySkill = new Map<string, ActivityLearningRecord[]>()
  const worldsById = new Map([...worlds, ...mathWorlds].map((world) => [world.id, world.title]))
  let variableConfusion = false

  for (const [key, record] of Object.entries(progress.learning)) {
    const records = recordsBySkill.get(record.skill) ?? []
    records.push(record)
    recordsBySkill.set(record.skill, records)
    if (
      record.skill === 'python-foundations'
      && (
        (record.errors['undefined-name'] ?? 0) > 0
        || (/:(pix-status|pix-battery|pix-label|pix-console)$/.test(key)
          && Object.values(record.errors).some((count) => count > 0))
      )
    ) variableConfusion = true
    if (record.lastAttemptAt !== undefined) {
      latestBySkill.set(record.skill, Math.max(latestBySkill.get(record.skill) ?? 0, record.lastAttemptAt))
    }
  }

  function add(sheet: CourseSheet, kind: 'manual' | 'adaptive' | 'scheduled', reason?: string, due = false) {
    const deferredUntil = progress.deferredCourseReviews[sheet.id]
    if (deferredUntil !== undefined && deferredUntil > now) return
    const topic = topics.get(sheet.id) ?? {
      id: sheet.id,
      worldId: sheet.worldId,
      worldTitle: worldsById.get(sheet.worldId) ?? 'Parcours PIX',
      title: sheet.title,
      skill: sheet.skill,
      status: 'À consolider' as const,
      reasons: [],
      lastWorkedAt: latestBySkill.get(sheet.skill),
      manual: false,
      adaptive: false,
      due: false,
      labRecommended: sheet.id === 'sheet-pix-create-variable' || sheet.id === 'sheet-pix-assignment',
    }
    if (sheet.id === 'sheet-pix-create-variable' || sheet.id === 'sheet-pix-assignment') {
      topic.labRecommended = true
    }
    if (kind === 'manual') {
      topic.manual = true
      topic.status = 'À revoir'
    } else if (kind === 'scheduled') {
      topic.status = due ? 'À revoir' : topic.status === 'À revoir' ? topic.status : 'Révision prévue'
      topic.due = topic.due || due
      topic.adaptive = true
    } else {
      topic.adaptive = true
    }
    if (reason && !topic.reasons.includes(reason)) topic.reasons.push(reason)
    topics.set(sheet.id, topic)
  }

  for (const [id, record] of Object.entries(progress.courseProgress)) {
    if (!record.markedForReview) continue
    const sheet = courseSheetForId(id) ?? courseSheetForLegacyId(id)
    if (sheet) add(sheet, 'manual', 'Tu as marqué cette notion pour y revenir.')
  }

  function isDismissedSinceLastAttempt(sheet: CourseSheet): boolean {
    const dismissedAt = progress.courseProgress[sheet.id]?.reviewDismissedAt
    return dismissedAt !== undefined && (latestBySkill.get(sheet.skill) ?? 0) <= dismissedAt
  }

  for (const skill of progress.reviewSkills) {
    const sheet = courseForSkill(skill)
    if (sheet && !isDismissedSinceLastAttempt(sheet)) {
      add(sheet, 'adaptive', 'PIX a repéré plusieurs essais sur des activités liées à cette notion.')
    }
  }

  for (const [skill, records] of recordsBySkill) {
    const unresolved = records.filter((record) => !record.finalSuccess)
    const repeatedAttempts = unresolved.reduce((sum, record) => sum + record.attempts, 0)
    const needsReview = unresolved.some((record) => record.mastery === 'consolidate' || record.mastery === 'review')
      || repeatedAttempts >= 2
    if (!needsReview) continue
    const sheet = courseForSkill(skill)
    if (!sheet || isDismissedSinceLastAttempt(sheet)) continue
    const frequentError = Object.entries(unresolved.reduce<Record<string, number>>((counts, record) => {
      for (const [category, count] of Object.entries(record.errors)) counts[category] = (counts[category] ?? 0) + count
      return counts
    }, {})).sort((left, right) => right[1] - left[1])[0]?.[0]
    const reason = frequentError && errorGuidance[frequentError]
      ? errorGuidance[frequentError]
      : 'Plusieurs tentatives montrent qu’un rappel de cette notion pourrait être utile.'
    add(sheet, 'adaptive', reason)
  }

  for (const review of progress.reviews) {
    const sheet = courseForSkill(review.skill)
    if (!sheet || isDismissedSinceLastAttempt(sheet)) continue
    const due = review.dueAfterCompleted <= progress.completed.length
    add(
      sheet,
      'scheduled',
      due
        ? 'Une activité existante est prête pour revoir cette notion dans un autre contexte.'
        : 'PIX a programmé un nouvel exercice pour revoir cette notion.',
      due,
    )
  }

  if (variableConfusion) {
    const foundations = courseForSkill('python-foundations')
    if (foundations) {
      const topic = topics.get(foundations.id)
      if (topic) topic.labRecommended = true
    }
  }

  if (isVariableLabConsolidationDue(progress.labProgress, now)) {
    topics.set(VARIABLE_LAB_ID, {
      id: VARIABLE_LAB_ID,
      worldId: 'pix-awakening',
      worldTitle: 'Parcours PIX · variables',
      title: 'Consolider les variables et l’affectation',
      skill: 'python-foundations',
      status: 'À revoir',
      reasons: ['Ton défi du Laboratoire de PIX est prêt depuis 24 heures.'],
      manual: false,
      adaptive: true,
      due: true,
      labReview: true,
      labRecommended: true,
    })
  }

  return [...topics.values()].sort((left, right) => {
    if (left.manual !== right.manual) return left.manual ? -1 : 1
    return (right.lastWorkedAt ?? 0) - (left.lastWorkedAt ?? 0) || left.title.localeCompare(right.title, 'fr')
  })
}
