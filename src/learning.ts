import type { ActivityLearningRecord, Progress } from './progress'
import type { Activity } from './content/worlds'

export interface ActivityOutcome {
  passed: boolean
  error?: string
  countsAsCodeRun: boolean
  hintsUsed: number
  delayedReview: boolean
}

export function emptyLearningRecord(skill: string): ActivityLearningRecord {
  return {
    skill,
    activeMs: 0,
    attempts: 0,
    codeRuns: 0,
    errors: {},
    hintsUsed: 0,
    solutionViewed: false,
    finalSuccess: false,
    autonomousSuccess: false,
    guidedSuccess: false,
    abandoned: false,
    mastery: 'discovered',
  }
}

export function recordActivityOutcome(
  progress: Progress,
  key: string,
  activity: Activity,
  outcome: ActivityOutcome,
): { progress: Progress; xpGained: number; record: ActivityLearningRecord } {
  const previous = progress.learning[key] ?? emptyLearningRecord(activity.skill)
  const attempts = previous.attempts + 1
  const category = outcome.error ? classifyError(outcome.error) : outcome.passed ? undefined : 'incorrect-answer'
  const errors = category
    ? { ...previous.errors, [category]: (previous.errors[category] ?? 0) + 1 }
    : previous.errors
  const record: ActivityLearningRecord = {
    ...previous,
    skill: activity.skill,
    attempts,
    codeRuns: previous.codeRuns + (outcome.countsAsCodeRun ? 1 : 0),
    errors,
    hintsUsed: Math.max(previous.hintsUsed, outcome.hintsUsed),
    finalSuccess: previous.finalSuccess || outcome.passed,
    autonomousSuccess: previous.autonomousSuccess || (outcome.passed && outcome.hintsUsed === 0),
    guidedSuccess: previous.guidedSuccess || (outcome.passed && outcome.hintsUsed > 0),
    abandoned: false,
    mastery: outcome.passed ? 'mastered' : attempts >= 3 ? 'consolidate' : 'in-progress',
    lastAttemptAt: Date.now(),
    lastCompletedAt: outcome.passed ? Date.now() : previous.lastCompletedAt,
  }
  const alreadyCompleted = progress.completed.includes(key)
  const newlyCompleted = outcome.passed && !alreadyCompleted
  let xpGained = 0
  if (newlyCompleted) {
    xpGained = 20
    if (attempts >= 3) xpGained += 5
    if (activity.type === 'debug') xpGained += 5
    if (outcome.delayedReview) xpGained += 10
  }
  return {
    progress: {
      ...progress,
      completed: newlyCompleted ? [...progress.completed, key] : progress.completed,
      xp: progress.xp + xpGained,
      learning: { ...progress.learning, [key]: record },
    },
    xpGained,
    record,
  }
}

export function incrementHintUse(progress: Progress, key: string, activity: Activity): Progress {
  const previous = progress.learning[key] ?? emptyLearningRecord(activity.skill)
  return {
    ...progress,
    learning: {
      ...progress.learning,
      [key]: { ...previous, skill: activity.skill, hintsUsed: previous.hintsUsed + 1 },
    },
  }
}

export function markActivityAbandoned(progress: Progress, key: string): Progress {
  const previous = progress.learning[key]
  if (!previous || previous.finalSuccess || previous.attempts === 0) return progress
  return {
    ...progress,
    learning: { ...progress.learning, [key]: { ...previous, abandoned: true } },
  }
}

export function classifyError(error: string): string {
  if (/IndentationError/.test(error)) return 'indentation'
  if (/SyntaxError/.test(error)) return 'syntax'
  if (/NameError/.test(error)) return 'undefined-name'
  if (/TypeError/.test(error)) return 'type-conversion'
  if (/ZeroDivisionError/.test(error)) return 'division-by-zero'
  if (/AssertionError/.test(error)) return 'assertion'
  if (/timeout/i.test(error)) return 'timeout'
  if (/sortie|output/i.test(error)) return 'output'
  return 'other'
}

export interface ActivityClockState {
  visible: boolean
  focused: boolean
  lastInteractionAt: number
  now: number
  idleLimitMs?: number
}

export function shouldCountActiveTime(state: ActivityClockState): boolean {
  return state.visible
    && state.focused
    && state.now - state.lastInteractionAt < (state.idleLimitMs ?? 60_000)
}

export function bossSupport(attempt: number, detailedFeedback: string, reminder?: string): string {
  if (attempt <= 1) return 'Première tentative : ton code est conservé. Vérifie le résultat obtenu et compare-le à l’objectif.'
  if (attempt === 2) return `Tu as une nouvelle piste : ${detailedFeedback}`
  if (attempt === 3) return `Rappel de cours : ${reminder ?? detailedFeedback}`
  return `À consolider : ${detailedFeedback}`
}
