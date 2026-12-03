import { getActivityKey, worlds } from './content/worlds'
import { mathWorlds } from './content/mathWorlds'
import { allCourseIds, courseSheetForId, courseSheetForLegacyId, courseSheets, skillLessons } from './content/courses'
import {
  VARIABLE_LAB_VARIANTS,
  VARIABLE_LAB_LEGACY_STEPS,
  VARIABLE_LAB_STEPS,
  createVariableLabProgress,
  getNextVariableLabStep,
  type VariableLabAttemptStep,
  type VariableLabError,
  type VariableLabProgress,
  type VariableLabStep,
} from './lab/labModel'

export type MasteryState = 'discovered' | 'in-progress' | 'consolidate' | 'mastered' | 'review'
export type TextSize = 'normal' | 'large' | 'very-large'
export type ReadingFont = 'standard' | 'verdana'
export type LineSpacing = 'standard' | 'airy' | 'very-airy'
export type TextSpacing = 'standard' | 'comfort' | 'wide'
export type DisplayDensity = 'standard' | 'comfort'
export type ReadingPreset = 'default' | 'comfort' | 'custom'

export interface ReadingPreferences {
  readingFont: ReadingFont
  textSize: TextSize
  lineSpacing: LineSpacing
  textSpacing: TextSpacing
  displayDensity: DisplayDensity
  readingPreset: ReadingPreset
}

export interface ReviewAssignment {
  skill: string
  sourceKey: string
  targetKey: string
  dueAfterCompleted: number
}

export interface ActivityLearningRecord {
  skill: string
  activeMs: number
  attempts: number
  codeRuns: number
  errors: Record<string, number>
  hintsUsed: number
  solutionViewed: boolean
  finalSuccess: boolean
  autonomousSuccess: boolean
  guidedSuccess: boolean
  abandoned: boolean
  mastery: MasteryState
  lastAttemptAt?: number
  lastCompletedAt?: number
}

export interface CourseLearningRecord {
  activeMs: number
  exampleRuns: number
  completed: boolean
  markedForReview: boolean
  viewed: boolean
  understood: boolean
  reviewDismissedAt?: number
}

export interface Progress {
  version: 7
  xp: number
  completed: string[]
  drafts: Record<string, string>
  learning: Record<string, ActivityLearningRecord>
  reviews: ReviewAssignment[]
  courseProgress: Record<string, CourseLearningRecord>
  courseDrafts: Record<string, string>
  reviewSkills: string[]
  preferences: ReadingPreferences
  deferredCourseReviews: Record<string, number>
  labProgress: VariableLabProgress
}

export function emptyCourseLearningRecord(): CourseLearningRecord {
  return {
    activeMs: 0,
    exampleRuns: 0,
    completed: false,
    markedForReview: false,
    viewed: false,
    understood: false,
  }
}

const STORAGE_KEY = 'python-quest-progress-v1'
const defaultPreferences: ReadingPreferences = {
  readingFont: 'standard',
  textSize: 'large',
  lineSpacing: 'standard',
  textSpacing: 'standard',
  displayDensity: 'standard',
  readingPreset: 'default',
}
const fallbackProgress: Progress = {
  version: 7,
  xp: 0,
  completed: [],
  drafts: {},
  learning: {},
  reviews: [],
  courseProgress: {},
  courseDrafts: {},
  reviewSkills: [],
  preferences: defaultPreferences,
  deferredCourseReviews: {},
  labProgress: createVariableLabProgress(),
}
const activities = [...worlds, ...mathWorlds].flatMap((world) => world.activities.map((activity) => ({
  key: getActivityKey(world.id, activity.id),
  canHaveDraft: activity.type !== 'quiz',
  skill: activity.skill,
})))
const knownActivityKeys = new Set(activities.map((activity) => activity.key))
const draftKeys = new Set(activities.filter((activity) => activity.canHaveDraft).map((activity) => activity.key))
const knownCourseIds = new Set(allCourseIds)
const knownSkills = new Set([...skillLessons.map((lesson) => lesson.skill), ...courseSheets.map((sheet) => sheet.skill)])

export function normalizeProgress(value: unknown): Progress {
  if (!value || typeof value !== 'object') throw new Error('Invalid progress')
  const candidate = value as {
    version?: unknown
    xp?: unknown
    completed?: unknown
    drafts?: unknown
    learning?: unknown
    reviews?: unknown
    courseProgress?: unknown
    courseDrafts?: unknown
    reviewSkills?: unknown
    preferences?: unknown
    deferredCourseReviews?: unknown
    labProgress?: unknown
  }
  if (typeof candidate.xp !== 'number' || !Number.isFinite(candidate.xp)) throw new Error('Invalid XP')

  if (candidate.version === 1) {
    return { ...fallbackProgress, xp: Math.max(0, Math.floor(candidate.xp)) }
  }
  if (![2, 3, 4, 5, 6, 7].includes(candidate.version as number) || !Array.isArray(candidate.completed)) {
    throw new Error('Unsupported progress format')
  }

  const completed = [...new Set(candidate.completed.filter(
    (item): item is string => typeof item === 'string' && knownActivityKeys.has(item),
  ))]
  const drafts: Record<string, string> = {}
  if (candidate.drafts && typeof candidate.drafts === 'object' && !Array.isArray(candidate.drafts)) {
    for (const [key, draft] of Object.entries(candidate.drafts)) {
      if (draftKeys.has(key) && typeof draft === 'string' && draft.length <= 100_000) {
        drafts[key] = draft
      }
    }
  }
  const learning: Record<string, ActivityLearningRecord> = {}
  if (candidate.learning && typeof candidate.learning === 'object' && !Array.isArray(candidate.learning)) {
    for (const [key, record] of Object.entries(candidate.learning)) {
      const activity = activities.find((item) => item.key === key)
      if (!activity || !record || typeof record !== 'object') continue
      const value = record as Partial<ActivityLearningRecord>
      learning[key] = {
        skill: activity.skill,
        activeMs: finiteNonNegative(value.activeMs),
        attempts: finiteNonNegative(value.attempts),
        codeRuns: finiteNonNegative(value.codeRuns),
        errors: normalizeErrors(value.errors),
        hintsUsed: finiteNonNegative(value.hintsUsed),
        solutionViewed: value.solutionViewed === true,
        finalSuccess: value.finalSuccess === true,
        autonomousSuccess: value.autonomousSuccess === true,
        guidedSuccess: value.guidedSuccess === true,
        abandoned: value.abandoned === true,
        mastery: isMasteryState(value.mastery) ? value.mastery : 'discovered',
        lastAttemptAt: finiteTimestamp(value.lastAttemptAt),
        lastCompletedAt: finiteTimestamp(value.lastCompletedAt),
      }
    }
  }
  const reviews: ReviewAssignment[] = Array.isArray(candidate.reviews)
    ? candidate.reviews.flatMap((review) => {
      if (!review || typeof review !== 'object') return []
      const item = review as Partial<ReviewAssignment>
      if (
        typeof item.skill !== 'string'
        || !knownActivityKeys.has(item.sourceKey ?? '')
        || !knownActivityKeys.has(item.targetKey ?? '')
        || item.sourceKey === item.targetKey
      ) return []
      return [{
        skill: item.skill.slice(0, 80),
        sourceKey: item.sourceKey!,
        targetKey: item.targetKey!,
        dueAfterCompleted: finiteNonNegative(item.dueAfterCompleted),
      }]
    })
    : []
  const directCourseProgress: Record<string, CourseLearningRecord> = {}
  const migratedCourseProgress: Record<string, CourseLearningRecord> = {}
  if (candidate.courseProgress && typeof candidate.courseProgress === 'object' && !Array.isArray(candidate.courseProgress)) {
    for (const [id, record] of Object.entries(candidate.courseProgress)) {
      if (!knownCourseIds.has(id) || !record || typeof record !== 'object') continue
      const value = record as Partial<CourseLearningRecord>
      const sheet = courseSheetForId(id) ?? courseSheetForLegacyId(id)
      if (!sheet) continue
      const normalizedRecord: CourseLearningRecord = {
        activeMs: finiteNonNegative(value.activeMs),
        exampleRuns: finiteNonNegative(value.exampleRuns),
        completed: value.completed === true,
        markedForReview: value.markedForReview === true,
        viewed: value.viewed === true || value.completed === true || value.markedForReview === true,
        understood: value.understood === true,
        reviewDismissedAt: finiteTimestamp(value.reviewDismissedAt),
      }
      if (courseSheetForId(id)) {
        directCourseProgress[sheet.id] = normalizedRecord
      } else {
        const previous = migratedCourseProgress[sheet.id] ?? emptyCourseLearningRecord()
        migratedCourseProgress[sheet.id] = {
          activeMs: Math.max(previous.activeMs, normalizedRecord.activeMs),
          exampleRuns: Math.max(previous.exampleRuns, normalizedRecord.exampleRuns),
          completed: previous.completed || normalizedRecord.completed,
          markedForReview: previous.markedForReview || normalizedRecord.markedForReview,
          viewed: previous.viewed || normalizedRecord.viewed,
          understood: previous.understood || normalizedRecord.understood,
          reviewDismissedAt: Math.max(previous.reviewDismissedAt ?? 0, normalizedRecord.reviewDismissedAt ?? 0) || undefined,
        }
      }
    }
  }
  const courseProgress = { ...migratedCourseProgress, ...directCourseProgress }
  const courseDrafts: Record<string, string> = {}
  if (candidate.courseDrafts && typeof candidate.courseDrafts === 'object' && !Array.isArray(candidate.courseDrafts)) {
    for (const [id, draft] of Object.entries(candidate.courseDrafts)) {
      if (!knownCourseIds.has(id) || typeof draft !== 'string' || draft.length > 100_000) continue
      const sheet = courseSheetForId(id) ?? courseSheetForLegacyId(id)
      if (!sheet) continue
      if (courseSheetForId(id) || courseDrafts[sheet.id] === undefined) courseDrafts[sheet.id] = draft
    }
  }
  const reviewSkills = Array.isArray(candidate.reviewSkills)
    ? [...new Set(candidate.reviewSkills.filter((skill): skill is string => typeof skill === 'string' && knownSkills.has(skill)))]
    : []
  const storedPreferences = candidate.preferences && typeof candidate.preferences === 'object'
    ? candidate.preferences as Partial<Record<keyof ReadingPreferences, unknown>> & { textSize?: unknown }
    : undefined
  const preferences: ReadingPreferences = {
    readingFont: storedPreferences?.readingFont === 'verdana' ? 'verdana' : 'standard',
    textSize: isTextSize(storedPreferences?.textSize) ? storedPreferences.textSize : defaultPreferences.textSize,
    lineSpacing: isLineSpacing(storedPreferences?.lineSpacing) ? storedPreferences.lineSpacing : 'standard',
    textSpacing: isTextSpacing(storedPreferences?.textSpacing) ? storedPreferences.textSpacing : 'standard',
    displayDensity: storedPreferences?.displayDensity === 'comfort' ? 'comfort' : 'standard',
    readingPreset: isReadingPreset(storedPreferences?.readingPreset)
      ? storedPreferences.readingPreset
      : 'default',
  }
  const deferredCourseReviews: Record<string, number> = {}
  if (candidate.deferredCourseReviews && typeof candidate.deferredCourseReviews === 'object' && !Array.isArray(candidate.deferredCourseReviews)) {
    for (const [id, deferredUntil] of Object.entries(candidate.deferredCourseReviews)) {
      if (courseSheets.some((sheet) => sheet.id === id)) {
        const timestamp = finiteTimestamp(deferredUntil)
        if (timestamp !== undefined) deferredCourseReviews[id] = timestamp
      }
    }
  }
  const labProgress = normalizeVariableLabProgress(candidate.labProgress)
  return {
    version: 7,
    xp: Math.max(0, Math.floor(candidate.xp)),
    completed,
    drafts,
    learning,
    reviews,
    courseProgress,
    courseDrafts,
    reviewSkills,
    preferences,
    deferredCourseReviews,
    labProgress,
  }
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallbackProgress
    const stored = JSON.parse(raw) as unknown
    const normalized = normalizeProgress(stored)
    if (
      stored
      && typeof stored === 'object'
      && ('bossLives' in stored || (stored as { version?: unknown }).version !== 7)
    ) {
      try {
        saveProgress(normalized)
      } catch {
        return normalized
      }
    }
    return normalized
  } catch {
    return fallbackProgress
  }
}

export function saveProgress(progress: Progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

function finiteNonNegative(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0
}

function finiteTimestamp(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : undefined
}

const variableLabErrors = new Set<VariableLabError>([
  'variable-name-confusion',
  'assignment-symbol-confusion',
  'value-confusion',
  'order-confusion',
  'overwrite-confusion',
  'invalid-variable-name',
  'assignment-vs-comparison',
  'variable-used-before-assignment',
  'text-python-transfer-failure',
])

function isVariableLabStep(value: unknown): value is VariableLabStep {
  return typeof value === 'string' && (VARIABLE_LAB_STEPS as readonly string[]).includes(value)
}

function isVariableLabLegacyStep(value: string): boolean {
  return (VARIABLE_LAB_LEGACY_STEPS as readonly string[]).includes(value)
}

function normalizeVariableLabProgress(value: unknown): VariableLabProgress {
  const normalized = createVariableLabProgress()
  if (!value || typeof value !== 'object' || Array.isArray(value)) return normalized
  const candidate = value as Record<string, unknown>
  const rawCompletedSteps = Array.isArray(candidate.completedSteps)
    ? [...new Set(candidate.completedSteps.filter((step): step is string => typeof step === 'string'))]
    : []
  const legacyJourney = candidate.journeyVersion !== 2
  const completedSet = new Set<VariableLabStep>()
  if (legacyJourney) {
    if (rawCompletedSteps.includes('assemble')) completedSet.add('discover')
    if (rawCompletedSteps.includes('transfer')) completedSet.add('transfer')
    if (rawCompletedSteps.includes('overwrite')) {
      completedSet.add('understand')
      completedSet.add('overwrite')
    }
    if (rawCompletedSteps.includes('partial')) completedSet.add('partial')
    if (rawCompletedSteps.includes('autonomous')) completedSet.add('autonomous')
  } else {
    for (const step of rawCompletedSteps) {
      if (isVariableLabStep(step)) completedSet.add(step)
    }
  }
  const completedSteps = VARIABLE_LAB_STEPS.filter((step) => completedSet.has(step))
  const steps: VariableLabProgress['steps'] = {}
  if (candidate.steps && typeof candidate.steps === 'object' && !Array.isArray(candidate.steps)) {
    for (const [step, item] of Object.entries(candidate.steps)) {
      if ((!isVariableLabStep(step) && !isVariableLabLegacyStep(step) && step !== 'consolidation') || !item || typeof item !== 'object' || Array.isArray(item)) continue
      const record = item as Record<string, unknown>
      const conceptualErrors: Partial<Record<VariableLabError, number>> = {}
      if (record.conceptualErrors && typeof record.conceptualErrors === 'object' && !Array.isArray(record.conceptualErrors)) {
        for (const [error, count] of Object.entries(record.conceptualErrors)) {
          if (variableLabErrors.has(error as VariableLabError) && finiteNonNegative(count) > 0) {
            conceptualErrors[error as VariableLabError] = finiteNonNegative(count)
          }
        }
      }
      const normalizedRecord = {
        attempts: finiteNonNegative(record.attempts),
        activeMs: finiteNonNegative(record.activeMs),
        blocksUsed: Array.isArray(record.blocksUsed)
          ? [...new Set(record.blocksUsed.filter((block): block is string => typeof block === 'string').map((block) => block.slice(0, 120)))].slice(0, 100)
          : [],
        conceptualErrors,
        hintsUsed: finiteNonNegative(record.hintsUsed),
        succeeded: record.succeeded === true,
        autonomous: record.autonomous === true,
        succeededAt: finiteTimestamp(record.succeededAt),
        contextId: typeof record.contextId === 'string' ? record.contextId.slice(0, 120) : undefined,
      }
      steps[step as VariableLabAttemptStep] = normalizedRecord
    }
  }
  const rawConsolidation = candidate.consolidation
  let consolidation: VariableLabProgress['consolidation']
  if (rawConsolidation && typeof rawConsolidation === 'object' && !Array.isArray(rawConsolidation)) {
    const item = rawConsolidation as Record<string, unknown>
    const dueAt = finiteTimestamp(item.dueAt)
    if (
      dueAt !== undefined
      && typeof item.variantId === 'string'
      && VARIABLE_LAB_VARIANTS.some((variant) => variant.id === item.variantId)
    ) {
      consolidation = {
        dueAt,
        variantId: item.variantId.slice(0, 80),
        attempts: finiteNonNegative(item.attempts),
        succeededAt: finiteTimestamp(item.succeededAt),
      }
    }
  }
  const legacyAssembleCurrent = legacyJourney && candidate.currentStep === 'assemble'
  const requestedStep = isVariableLabStep(candidate.currentStep)
    ? candidate.currentStep
      : undefined
  const currentStep = legacyAssembleCurrent
    ? getNextVariableLabStep(completedSteps)
    : requestedStep && (
    requestedStep === getNextVariableLabStep(completedSteps)
    || completedSteps.includes(requestedStep)
  )
    ? requestedStep
    : getNextVariableLabStep(completedSteps)
  return {
    journeyVersion: 2,
    currentStep,
    completedSteps,
    steps,
    consolidation,
  }
}

function normalizeErrors(value: unknown): Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(Object.entries(value).flatMap(([category, count]) =>
    typeof count === 'number' && Number.isFinite(count) && count > 0
      ? [[category.slice(0, 40), Math.floor(count)]]
      : [],
  ))
}

function isMasteryState(value: unknown): value is MasteryState {
  return value === 'discovered'
    || value === 'in-progress'
    || value === 'consolidate'
    || value === 'mastered'
    || value === 'review'
}

function isTextSize(value: unknown): value is TextSize {
  return value === 'normal' || value === 'large' || value === 'very-large'
}

function isLineSpacing(value: unknown): value is LineSpacing {
  return value === 'standard' || value === 'airy' || value === 'very-airy'
}

function isTextSpacing(value: unknown): value is TextSpacing {
  return value === 'standard' || value === 'comfort' || value === 'wide'
}

function isReadingPreset(value: unknown): value is ReadingPreset {
  return value === 'default' || value === 'comfort' || value === 'custom'
}
