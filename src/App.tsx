import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { getActivityKey, gradeQuiz, worlds, type Activity, type CodeActivity, type QuizActivity } from './content/worlds'
import { mathWorlds } from './content/mathWorlds'
import { courseForSkill, courseForWorld, coursePages, courseSheetForId, courseSheets } from './content/courses'
import { CourseModal } from './CourseModal'
import { ReviewDashboard } from './ReviewDashboard'
import { collectReviewTopics } from './reviewTopics'
import { VariableLab } from './lab/VariableLab.tsx'
import { getActivityFeedback } from './feedback'
import { bossSupport, emptyLearningRecord, incrementHintUse, markActivityAbandoned, recordActivityOutcome, shouldCountActiveTime } from './learning'
import {
  loadProgress,
  normalizeProgress,
  saveProgress,
  emptyCourseLearningRecord,
  type Progress,
  type ReadingPreferences,
  type ReadingPreset,
  type ReviewAssignment,
} from './progress'
import { PythonRunnerError, runPython, type RunResult } from './engine/pythonRunner'
import './App.css'

type CampaignId = 'python' | 'math'
type AssessmentKind = 'python' | 'math' | 'mixed'
interface AssessmentSession {
  kind: AssessmentKind
  questionKeys: string[]
  index: number
  correct: number
  endsAt: number
}
type InspectorComponent = ComponentType<{ onClose: () => void }>

const allWorlds = [...worlds, ...mathWorlds]

function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [campaign, setCampaign] = useState<CampaignId>('python')
  const campaignWorlds = campaign === 'python' ? worlds : mathWorlds
  const [worldIndex, setWorldIndex] = useState(0)
  const [activityIndex, setActivityIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([])
  const [shortAnswer, setShortAnswer] = useState('')
  const [standardInput, setStandardInput] = useState('')
  const [result, setResult] = useState<RunResult | null>(null)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [reviewingKey, setReviewingKey] = useState('')
  const [targetedPracticeReturn, setTargetedPracticeReturn] = useState<{ campaign: CampaignId; worldIndex: number; activityIndex: number } | null>(null)
  const [showToolbox, setShowToolbox] = useState(false)
  const [showVariableLab, setShowVariableLab] = useState(false)
  const [showCourse, setShowCourse] = useState(false)
  const [selectedCourseId, setSelectedCourseId] = useState('')
  const [selectedCourseSheetId, setSelectedCourseSheetId] = useState('')
  const [courseRunResult, setCourseRunResult] = useState<RunResult>()
  const [courseRunBusy, setCourseRunBusy] = useState(false)
  const [showReviewDashboard, setShowReviewDashboard] = useState(false)
  const [qaInspector, setQaInspector] = useState<InspectorComponent | null>(null)
  const [showQaInspector, setShowQaInspector] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settingsOpenedInLab, setSettingsOpenedInLab] = useState(false)
  const [showAssessmentSetup, setShowAssessmentSetup] = useState(false)
  const [assessmentKind, setAssessmentKind] = useState<AssessmentKind>('python')
  const [assessmentMinutes, setAssessmentMinutes] = useState(10)
  const [assessment, setAssessment] = useState<AssessmentSession | null>(null)
  const [assessmentSeconds, setAssessmentSeconds] = useState(0)
  const [reviewClock, setReviewClock] = useState(Date.now())
  const closeVariableLab = useCallback(() => setShowVariableLab(false), [])
  const progressRef = useRef(progress)
  const fileInput = useRef<HTMLInputElement>(null)
  const settingsTriggerRef = useRef<HTMLButtonElement>(null)
  const labSettingsTriggerRef = useRef<HTMLButtonElement>(null)
  const settingsCloseRef = useRef<HTMLButtonElement>(null)
  const reviewTriggerRef = useRef<HTMLButtonElement>(null)
  const world = campaignWorlds[worldIndex]
  const activity = world.activities[activityIndex]
  const activityKey = getActivityKey(world.id, activity.id)
  const completed = useMemo(() => new Set(progress.completed), [progress.completed])
  const reviewTopics = useMemo(() => collectReviewTopics(progress, reviewClock), [progress, reviewClock])
  const isComplete = completed.has(activityKey)
  const isBoss = activity.type === 'code' && activity.level === 'boss'
  const learning = progress.learning[activityKey] ?? emptyLearningRecord(activity.skill)
  const code = activity.type === 'quiz' ? '' : progress.drafts[activityKey] ?? activity.starter
  const activityInput = activity.type === 'quiz' ? undefined : activity.stdin
  const currentCourse = courseForWorld(world.id)
  const skillCourse = courseForSkill(activity.skill)
  const goalParts = goalSegments(activity.goal)
  const labReviewDueAt = progress.labProgress.consolidation?.dueAt

  function persist(next: Progress): boolean {
    progressRef.current = next
    setProgress(next)
    try {
      saveProgress(next)
      setNotice('')
      return true
    } catch (error) {
      setNotice(`Progression conservée uniquement jusqu’à la fermeture : ${error instanceof Error ? error.message : String(error)}`)
      return false
    }
  }

  function updateReadingPreferences(changes: Partial<ReadingPreferences>) {
    persist({
      ...progress,
      preferences: { ...progress.preferences, ...changes, readingPreset: 'custom' },
    })
  }

  function applyReadingPreset(preset: ReadingPreset) {
    if (preset === 'custom') {
      updateReadingPreferences({ readingPreset: 'custom' })
      return
    }
    const comfort = preset === 'comfort'
    persist({
      ...progress,
      preferences: {
        readingFont: comfort ? 'verdana' : 'standard',
        textSize: 'large',
        lineSpacing: comfort ? 'airy' : 'standard',
        textSpacing: comfort ? 'comfort' : 'standard',
        displayDensity: comfort ? 'comfort' : 'standard',
        readingPreset: preset,
      },
    })
  }

  const closeSettings = useCallback(() => {
    setShowSettings(false)
    window.requestAnimationFrame(() => {
      const trigger = settingsOpenedInLab && showVariableLab
        ? labSettingsTriggerRef.current
        : settingsTriggerRef.current
      trigger?.focus()
    })
    setSettingsOpenedInLab(false)
  }, [settingsOpenedInLab, showVariableLab])

  function openSettings() {
    setSettingsOpenedInLab(false)
    setShowSettings(true)
  }

  function openLabSettings(trigger: HTMLButtonElement) {
    labSettingsTriggerRef.current = trigger
    setSettingsOpenedInLab(true)
    setShowSettings(true)
  }

  useEffect(() => {
    progressRef.current = progress
  }, [progress])

  useEffect(() => {
    if (!import.meta.env.DEV || new URLSearchParams(window.location.search).get('qa') !== '1') return
    let active = true
    void import('./qa/ActivityInspector').then(({ ActivityInspector }) => {
      if (active) {
        setQaInspector(() => ActivityInspector)
        setShowQaInspector(true)
      }
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let lastTick = Date.now()
    let lastInteractionAt = lastTick
    let unflushedMs = 0
    const noteInteraction = () => { lastInteractionAt = Date.now() }
    const flush = () => {
      if (unflushedMs < 1000) return
      const current = progressRef.current
      const record = current.learning[activityKey] ?? emptyLearningRecord(activity.skill)
      const next = {
        ...current,
        learning: {
          ...current.learning,
          [activityKey]: { ...record, skill: activity.skill, activeMs: record.activeMs + unflushedMs },
        },
      }
      unflushedMs = 0
      persist(next)
    }
    const interval = window.setInterval(() => {
      const now = Date.now()
      const elapsed = Math.min(now - lastTick, 2000)
      if (!showCourse && !showReviewDashboard && !showSettings && !showVariableLab && shouldCountActiveTime({
        visible: document.visibilityState === 'visible',
        focused: document.hasFocus(),
        lastInteractionAt,
        now,
      })) unflushedMs += elapsed
      lastTick = now
      if (unflushedMs >= 10_000) flush()
    }, 1000)
    const onVisibilityChange = () => { lastTick = Date.now() }
    window.addEventListener('pointerdown', noteInteraction)
    window.addEventListener('pointermove', noteInteraction)
    window.addEventListener('keydown', noteInteraction)
    window.addEventListener('input', noteInteraction)
    window.addEventListener('scroll', noteInteraction, true)
    window.addEventListener('focus', noteInteraction)
    window.addEventListener('blur', onVisibilityChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pagehide', flush)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('pointerdown', noteInteraction)
      window.removeEventListener('pointermove', noteInteraction)
      window.removeEventListener('keydown', noteInteraction)
      window.removeEventListener('input', noteInteraction)
      window.removeEventListener('scroll', noteInteraction, true)
      window.removeEventListener('focus', noteInteraction)
      window.removeEventListener('blur', onVisibilityChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [activityKey, activity.skill, showCourse, showReviewDashboard, showSettings, showVariableLab])

  useEffect(() => {
    if (labReviewDueAt === undefined) return
    const timer = window.setTimeout(
      () => setReviewClock(Date.now()),
      Math.max(0, labReviewDueAt - Date.now()),
    )
    return () => window.clearTimeout(timer)
  }, [labReviewDueAt])

  useEffect(() => {
    if (!showSettings) return
    settingsCloseRef.current?.focus()
  }, [showSettings])

  useEffect(() => {
    if (showVariableLab || (!showSettings && !showToolbox && !showCourse && !showReviewDashboard && !showAssessmentSetup)) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (showSettings) closeSettings()
      else if (showCourse) setShowCourse(false)
      else if (showReviewDashboard) closeReviewDashboard()
      else if (showToolbox) setShowToolbox(false)
      else if (showAssessmentSetup) setShowAssessmentSetup(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [closeSettings, showAssessmentSetup, showCourse, showReviewDashboard, showSettings, showToolbox, showVariableLab])

  useEffect(() => {
    if (!showCourse || !selectedCourseSheetId) return
    let lastTick = Date.now()
    let lastInteractionAt = lastTick
    let unflushedMs = 0
    const noteInteraction = () => { lastInteractionAt = Date.now() }
    const flush = () => {
      if (unflushedMs < 1000) return
      const current = progressRef.current
      const record = current.courseProgress[selectedCourseSheetId] ?? emptyCourseLearningRecord()
      const next = {
        ...current,
        courseProgress: {
          ...current.courseProgress,
          [selectedCourseSheetId]: { ...record, activeMs: record.activeMs + unflushedMs },
        },
      }
      unflushedMs = 0
      persist(next)
    }
    const interval = window.setInterval(() => {
      const now = Date.now()
      const elapsed = Math.min(now - lastTick, 2000)
      if (shouldCountActiveTime({
        visible: document.visibilityState === 'visible',
        focused: document.hasFocus(),
        lastInteractionAt,
        now,
      })) unflushedMs += elapsed
      lastTick = now
      if (unflushedMs >= 10_000) flush()
    }, 1000)
    const onVisibilityChange = () => { lastTick = Date.now() }
    window.addEventListener('pointerdown', noteInteraction)
    window.addEventListener('pointermove', noteInteraction)
    window.addEventListener('keydown', noteInteraction)
    window.addEventListener('input', noteInteraction)
    window.addEventListener('scroll', noteInteraction, true)
    window.addEventListener('focus', noteInteraction)
    window.addEventListener('blur', onVisibilityChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pagehide', flush)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('pointerdown', noteInteraction)
      window.removeEventListener('pointermove', noteInteraction)
      window.removeEventListener('keydown', noteInteraction)
      window.removeEventListener('input', noteInteraction)
      window.removeEventListener('scroll', noteInteraction, true)
      window.removeEventListener('focus', noteInteraction)
      window.removeEventListener('blur', onVisibilityChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [showCourse, selectedCourseSheetId])

  useEffect(() => {
    if (!assessment) return
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((assessment.endsAt - Date.now()) / 1000))
      setAssessmentSeconds(remaining)
      if (remaining === 0) {
        setAssessment(null)
        setNotice(`Temps écoulé : ${assessment.correct} bonne(s) réponse(s) sur ${assessment.questionKeys.length}.`)
      }
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [assessment])

  function selectActivity(nextWorld: number, nextActivity: number) {
    const nextProgress = markActivityAbandoned(progress, activityKey)
    if (nextProgress !== progress) persist(nextProgress)
    setWorldIndex(nextWorld)
    setActivityIndex(nextActivity)
    const nextActivityContent = campaignWorlds[nextWorld].activities[nextActivity]
    setStandardInput(nextActivityContent.type === 'quiz' ? '' : nextActivityContent.stdin ?? '')
    setSelectedAnswers([])
    setShortAnswer('')
    setResult(null)
    setFeedback('')
    setHintOpen(false)
    setTargetedPracticeReturn(null)
  }

  function switchCampaign(nextCampaign: CampaignId) {
    if (campaign === nextCampaign) return
    const nextProgress = markActivityAbandoned(progress, activityKey)
    if (nextProgress !== progress) persist(nextProgress)
    setCampaign(nextCampaign)
    const nextWorlds = nextCampaign === 'python' ? worlds : mathWorlds
    setWorldIndex(0)
    setActivityIndex(0)
    setStandardInput(nextWorlds[0].activities[0].type === 'quiz' ? '' : nextWorlds[0].activities[0].stdin ?? '')
    setResult(null)
    setFeedback('')
    setReviewingKey('')
    setAssessment(null)
    setTargetedPracticeReturn(null)
  }

  function openActivityKey(key: string, delayedReview = false) {
    const target = activityForKey(key)
    if (!target) return false
    const nextProgress = markActivityAbandoned(progress, activityKey)
    if (nextProgress !== progress) persist(nextProgress)
    setCampaign(target.campaign)
    setWorldIndex(target.worldIndex)
    setActivityIndex(target.activityIndex)
    setStandardInput(target.activity.type === 'quiz' ? '' : target.activity.stdin ?? '')
    setSelectedAnswers([])
    setShortAnswer('')
    setResult(null)
    setFeedback('')
    setHintOpen(false)
    setReviewingKey(delayedReview ? key : '')
    return true
  }

  function openQuickReview() {
    const assignment = progress.reviews.find((review) => review.dueAfterCompleted <= completed.size)
    if (!assignment) {
      setNotice('Aucune révision différée n’est prête pour le moment. Continue le parcours : PIX reviendra plus tard sur une notion.')
      return
    }
    if (openActivityKey(assignment.targetKey, true)) {
      setNotice(`Révision différée : un nouveau problème travaille « ${assignment.skill} ».`)
    }
  }

  function openUnfinishedActivity() {
    const item = allWorlds.flatMap((candidateWorld) => candidateWorld.activities.map((candidate) => ({
      key: getActivityKey(candidateWorld.id, candidate.id),
      activity: candidate,
    }))).find(({ key }) => {
      const record = progress.learning[key]
      return record && record.attempts > 0 && !record.finalSuccess
    })
    if (!item || !openActivityKey(item.key)) {
      setNotice('Aucune activité à revoir pour le moment. Tu peux reprendre un défi ou lancer une interro.')
    }
  }

  function openMathChallenge() {
    const boss = mathWorlds.find((candidate) => candidate.id === 'math-numbers')?.activities.at(-1)
    if (boss) openActivityKey(getActivityKey('math-numbers', boss.id))
  }

  function openCourse(worldId: string, sheetId = '') {
    const worldCourse = courseForWorld(worldId)
    if (!worldCourse) return
    setSelectedCourseId(worldId)
    setSelectedCourseSheetId(sheetId)
    setCourseRunResult(undefined)
    setShowReviewDashboard(false)
    setShowCourse(true)
    if (sheetId) markCourseViewed(sheetId)
  }

  function openCourseSheet(sheetId: string) {
    const sheet = courseSheetForId(sheetId)
    if (sheet) openCourse(sheet.worldId, sheet.id)
  }

  function openCurrentCourse() {
    openCourse(currentCourse?.worldId ?? '')
  }

  function openVariableLab() {
    setShowVariableLab(true)
  }

  function openLabCourse() {
    openCourseSheet('sheet-pix-assignment')
    setShowToolbox(false)
    setShowReviewDashboard(false)
    setShowVariableLab(false)
    window.requestAnimationFrame(() => document.getElementById('course-title')?.focus())
  }

  function continueFromLab() {
    setShowCourse(false)
    setShowToolbox(false)
    setShowReviewDashboard(false)
    setShowVariableLab(false)
    openActivityKey(getActivityKey('pix-awakening', 'pix-status'))
  }

  function openReviewDashboard() {
    setShowCourse(false)
    setShowReviewDashboard(true)
  }

  function closeReviewDashboard() {
    setShowReviewDashboard(false)
    window.requestAnimationFrame(() => reviewTriggerRef.current?.focus())
  }

  function saveCourseExample(id: string, value: string) {
    persist({ ...progress, courseDrafts: { ...progress.courseDrafts, [id]: value } })
  }

  function markCourseViewed(id: string) {
    const record = progress.courseProgress[id] ?? emptyCourseLearningRecord()
    persist({
      ...progress,
      courseProgress: { ...progress.courseProgress, [id]: { ...record, viewed: true } },
    })
  }

  function markCourseUnderstood(id: string) {
    const record = progress.courseProgress[id] ?? emptyCourseLearningRecord()
    persist({
      ...progress,
      courseProgress: { ...progress.courseProgress, [id]: { ...record, viewed: true, understood: true } },
    })
  }

  function toggleCourseReview(id: string) {
    const sheet = courseSheetForId(id)
    if (!sheet) return
    const record = progress.courseProgress[id] ?? emptyCourseLearningRecord()
    const marked = record.markedForReview
    persist({
      ...progress,
      courseProgress: { ...progress.courseProgress, [id]: { ...record, markedForReview: !marked } },
    })
  }

  function deferReview(sheetId: string) {
    persist({
      ...progress,
      deferredCourseReviews: { ...progress.deferredCourseReviews, [sheetId]: Date.now() + 24 * 60 * 60 * 1000 },
    })
  }

  function markReviewMastered(sheetId: string) {
    const sheet = courseSheetForId(sheetId)
    if (!sheet) return
    const record = progress.courseProgress[sheetId] ?? emptyCourseLearningRecord()
    persist({
      ...progress,
      courseProgress: {
        ...progress.courseProgress,
        [sheetId]: {
          ...record,
          viewed: true,
          understood: true,
          markedForReview: false,
          reviewDismissedAt: Date.now(),
        },
      },
      reviewSkills: progress.reviewSkills.filter((skill) => skill !== sheet.skill),
      reviews: progress.reviews.filter((review) => review.skill !== sheet.skill),
      deferredCourseReviews: Object.fromEntries(
        Object.entries(progress.deferredCourseReviews).filter(([id]) => id !== sheetId),
      ),
    })
  }

  function practiceReview(skill: string) {
    const candidates = allWorlds.flatMap((candidateWorld) => candidateWorld.activities.map((candidate) => ({
      key: getActivityKey(candidateWorld.id, candidate.id),
      activity: candidate,
    }))).filter(({ key, activity: candidate }) =>
      candidate.skill === skill
      && !(candidate.type === 'code' && candidate.level === 'boss')
      && !completed.has(key),
    )
    const candidate = candidates[0] ?? allWorlds.flatMap((candidateWorld) => candidateWorld.activities.map((item) => ({
      key: getActivityKey(candidateWorld.id, item.id),
      activity: item,
    }))).find(({ activity: item }) => item.skill === skill && !(item.type === 'code' && item.level === 'boss'))
    if (!candidate || !openActivityKey(candidate.key)) {
      setNotice('Aucun exercice disponible pour cette notion. Tu peux lire sa fiche ou choisir une autre activité.')
      return
    }
    setShowReviewDashboard(false)
  }

  function selectCourseWorld(worldId: string) {
    setSelectedCourseId(worldId)
    setSelectedCourseSheetId('')
    setCourseRunResult(undefined)
  }

  function selectCourseSheet(sheetId: string) {
    const sheet = courseSheetForId(sheetId)
    if (!sheet) return
    setSelectedCourseId(sheet.worldId)
    setSelectedCourseSheetId(sheet.id)
    setCourseRunResult(undefined)
    markCourseViewed(sheet.id)
  }

  async function runCourseExample(id: string, exampleCode: string) {
    if (courseRunBusy) return
    setCourseRunBusy(true)
    setCourseRunResult(undefined)
    try {
      const result = await runPython(exampleCode, '', { kind: 'code', mode: 'behavior', checks: 'pass' })
      setCourseRunResult(result)
      const record = progress.courseProgress[id] ?? emptyCourseLearningRecord()
      persist({
        ...progress,
        courseProgress: { ...progress.courseProgress, [id]: { ...record, exampleRuns: record.exampleRuns + 1 } },
      })
    } catch (error) {
      const failureType = error instanceof PythonRunnerError ? error.failureType : 'engine'
      const message = error instanceof Error ? error.message : String(error)
      setCourseRunResult({ state: 'python-error', passed: false, output: '', error: message, failureType })
    } finally {
      setCourseRunBusy(false)
    }
  }

  function openBonusActivity() {
    const bonus = allWorlds.flatMap((candidateWorld) => candidateWorld.activities.map((candidate) => ({
      key: getActivityKey(candidateWorld.id, candidate.id),
      activity: candidate,
    }))).find(({ key, activity: candidate }) => candidate.isBonus && !completed.has(key))
    if (!bonus || !openActivityKey(bonus.key)) setNotice('Tu as découvert tous les bonus disponibles pour le moment.')
  }

  function openTargetedTraining() {
    const target = findReviewTarget(activity.skill, activityKey)
    if (!target) {
      setNotice('Aucun entraînement différent n’est disponible pour cette compétence. La boîte à outils reste accessible.')
      setShowToolbox(true)
      return
    }
    setTargetedPracticeReturn({ campaign, worldIndex, activityIndex })
    setNotice('Entraînement ciblé : même compétence, nouveau contexte. Ton code du boss reste sauvegardé.')
    openActivityKey(target.key)
  }

  function returnToTargetedChallenge() {
    if (!targetedPracticeReturn) return
    setCampaign(targetedPracticeReturn.campaign)
    setWorldIndex(targetedPracticeReturn.worldIndex)
    setActivityIndex(targetedPracticeReturn.activityIndex)
    const previousActivity = campaignWorlds[targetedPracticeReturn.worldIndex].activities[targetedPracticeReturn.activityIndex]
    setStandardInput(previousActivity.type === 'quiz' ? '' : previousActivity.stdin ?? '')
    setTargetedPracticeReturn(null)
    setReviewingKey('')
    setResult(null)
    setFeedback('')
  }

  function startAssessment() {
    const quizzes = allWorlds.flatMap((candidateWorld) => candidateWorld.activities.flatMap((candidate) => {
      if (candidate.type !== 'quiz') return []
      const candidateCampaign = mathWorlds.includes(candidateWorld) ? 'math' : 'python'
      if (assessmentKind !== 'mixed' && assessmentKind !== candidateCampaign) return []
      return [{ key: getActivityKey(candidateWorld.id, candidate.id), campaign: candidateCampaign }]
    }))
    const questionCount = Math.min(assessmentMinutes === 10 ? 5 : assessmentMinutes === 20 ? 10 : 15, quizzes.length)
    const shuffled = [...quizzes]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
    }
    const questionKeys = shuffled.slice(0, questionCount).map((question) => question.key)
    if (!questionKeys.length) return
    const first = activityForKey(questionKeys[0])
    if (!first) return
    setAssessment({
      kind: assessmentKind,
      questionKeys,
      index: 0,
      correct: 0,
      endsAt: Date.now() + assessmentMinutes * 60_000,
    })
    setAssessmentSeconds(assessmentMinutes * 60)
    setShowAssessmentSetup(false)
    setCampaign(first.campaign)
    setWorldIndex(first.worldIndex)
    setActivityIndex(first.activityIndex)
    setStandardInput('')
    setResult(null)
    setFeedback('')
    setSelectedAnswers([])
    setShortAnswer('')
  }

  function saveDraft(value: string) {
    const next = { ...progress, drafts: { ...progress.drafts, [activityKey]: value } }
    persist(next)
  }

  function findReviewTarget(skill: string, sourceKey: string): { world: number; activity: number; key: string } | undefined {
    const worldsInCampaign = campaign === 'python' ? worlds : mathWorlds
    const candidates = worldsInCampaign.flatMap((candidateWorld, candidateWorldIndex) =>
      candidateWorld.activities.flatMap((candidate, candidateActivityIndex) => {
        const key = getActivityKey(candidateWorld.id, candidate.id)
        if (key === sourceKey || candidate.skill !== skill || (candidate.type === 'code' && candidate.level === 'boss')) return []
        return [{ world: candidateWorldIndex, activity: candidateActivityIndex, key, completed: completed.has(key) }]
      }),
    )
    const target = candidates.find((candidate) => !candidate.completed) ?? candidates[0]
    return target ? { world: target.world, activity: target.activity, key: target.key } : undefined
  }

  function recordOutcome(passed: boolean, error: string | undefined, countsAsCodeRun: boolean) {
    const delayedReview = reviewingKey === activityKey
    const outcome = recordActivityOutcome(progress, activityKey, activity, {
      passed,
      error,
      countsAsCodeRun,
      hintsUsed: learning.hintsUsed,
      delayedReview,
    })
    let next = outcome.progress
    if (!passed && outcome.record.attempts >= 2 && !next.reviews.some((review) => review.sourceKey === activityKey)) {
      const target = findReviewTarget(activity.skill, activityKey)
      if (target) {
        const assignment: ReviewAssignment = {
          skill: activity.skill,
          sourceKey: activityKey,
          targetKey: target.key,
          dueAfterCompleted: next.completed.length + 2,
        }
        next = { ...next, reviews: [...next.reviews, assignment] }
      }
    }
    if (!passed && outcome.record.attempts >= 3 && !next.reviewSkills.includes(activity.skill)) {
      next = { ...next, reviewSkills: [...next.reviewSkills, activity.skill] }
    }
    if (passed && delayedReview) {
      next = { ...next, reviews: next.reviews.filter((review) => review.targetKey !== activityKey) }
      setReviewingKey('')
    }
    if (passed && next.reviewSkills.includes(activity.skill)) {
      next = { ...next, reviewSkills: next.reviewSkills.filter((skill) => skill !== activity.skill) }
    }
    persist(next)
    return outcome.record
  }

  async function submitActivity() {
    if (busy || (isBoss && isComplete)) return
    setBusy(true)
    setResult(null)
    setFeedback('')
    try {
      if (activity.type === 'quiz') {
        const selected = activity.format === 'short' ? [shortAnswer] : selectedAnswers
        const passed = gradeQuiz(activity, selected)
        const quizResult: RunResult = {
          state: passed ? 'passed' : 'needs-review',
          passed,
          output: passed ? 'Réponse validée.' : 'Réponse à revoir.',
        }
        setResult(quizResult)
        const attempt = recordOutcome(passed, passed ? undefined : 'Réponse incorrecte', false)
        if (assessment && passed) {
          setAssessment((current) => current ? { ...current, correct: current.correct + 1 } : current)
        }
        setFeedback(passed
          ? `Bien vu ! ${activity.explanation}${attempt.attempts > 1 ? ' Cette reprise confirme la notion.' : ''}`
          : `Pas encore. ${activity.explanation}`)
        return
      }

      const runResult = await runPython(code, standardInput, activity.validation)
      setResult(runResult)
      const attempt = recordOutcome(runResult.passed, runResult.error, true)
      if (runResult.passed) {
        const message = activity.type === 'code' ? activity.successMessage : undefined
        const bonus = attempt.attempts >= 3 ? ' Bonus persévérance : +5 XP.' : ''
        setFeedback((message ?? 'Mission réussie. PIX peut continuer sa route.') + bonus)
      } else {
        const detailed = getActivityFeedback(activity, runResult.error, code, runResult.state)
        setFeedback(isBoss ? bossSupport(attempt.attempts, detailed, activity.microLesson) : detailed)
      }
    } catch (error) {
      const failureType = error instanceof PythonRunnerError ? error.failureType : 'engine'
      const message = error instanceof Error ? error.message : String(error)
      setResult({ state: 'python-error', passed: false, output: '', error: message, failureType })
      const attempt = recordOutcome(false, message, true)
      if (failureType === 'engine') {
        setFeedback('Le moteur Python a rencontré un problème technique. Ton code est conservé; tu peux réessayer.')
      } else {
        const detailed = getActivityFeedback(activity, message, code, 'python-error')
        setFeedback(isBoss ? bossSupport(attempt.attempts, detailed, activity.microLesson) : detailed)
      }
    } finally {
      setBusy(false)
    }
  }

  function toggleAnswer(answerId: string) {
    if (activity.type !== 'quiz') return
    if (activity.format === 'multiple') {
      setSelectedAnswers((current) => current.includes(answerId)
        ? current.filter((item) => item !== answerId)
        : [...current, answerId])
    } else {
      setSelectedAnswers([answerId])
    }
  }

  function advance() {
    if (assessment) {
      const nextIndex = assessment.index + 1
      if (nextIndex >= assessment.questionKeys.length) {
        setAssessment(null)
        setNotice(`Interro terminée : ${assessment.correct} bonne(s) réponse(s) sur ${assessment.questionKeys.length}.`)
        return
      }
      const next = activityForKey(assessment.questionKeys[nextIndex])
      if (next) {
        setAssessment({ ...assessment, index: nextIndex })
        setCampaign(next.campaign)
        setWorldIndex(next.worldIndex)
        setActivityIndex(next.activityIndex)
        setStandardInput('')
        setResult(null)
        setFeedback('')
        setSelectedAnswers([])
        setShortAnswer('')
      }
      return
    }
    const nextActivity = activityIndex + 1
    if (nextActivity < world.activities.length) {
      selectActivity(worldIndex, nextActivity)
    } else if (worldIndex < campaignWorlds.length - 1) {
      selectActivity(worldIndex + 1, 0)
    }
  }

  function isWorldOpen(index: number) {
    return index === 0 || campaignWorlds[index - 1].activities.filter((item) => !item.isBonus).every((item) => {
      const key = getActivityKey(campaignWorlds[index - 1].id, item.id)
      if (item.type === 'code' && item.level === 'boss') {
        return completed.has(key) || (progress.learning[key]?.attempts ?? 0) >= 4
      }
      return completed.has(key)
    })
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'python-quest-progress.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  async function importProgress(file?: File) {
    if (!file) return
    try {
      const imported = normalizeProgress(JSON.parse(await file.text()) as unknown)
      if (persist(imported)) setNotice('Progression importée.')
    } catch {
      setNotice('Fichier invalide : la progression n’a pas été modifiée.')
    }
  }

  const activityName = activity.type === 'quiz'
    ? formatQuizName(activity.format)
    : activity.type === 'debug'
      ? 'Débogage'
      : formatCodeLevel(activity.level)
  const canAdvance = assessment ? Boolean(result) : isComplete || Boolean(activity.isBonus)
  const showCode = activity.type !== 'quiz'
  const QaInspector = qaInspector

  return (
    <div className={`app-shell text-${progress.preferences.textSize} reading-font-${progress.preferences.readingFont} line-spacing-${progress.preferences.lineSpacing} text-spacing-${progress.preferences.textSpacing} display-density-${progress.preferences.displayDensity}`}>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true">Py</span>
          <span>Python<span className="brand-accent">Quest</span></span>
        </a>
        <div className="pix-companion">
          <span aria-hidden="true">🤖</span><strong>PIX</strong><small>ton copilote</small>
        </div>
        <div className="top-actions">
          <div className="xp-chip" aria-label={`${progress.xp} points d’expérience`}>
            <span aria-hidden="true">✦</span> {progress.xp} XP
          </div>
          <button className="icon-button" onClick={() => setShowToolbox(true)} title="Boîte à outils Python" aria-label="Ouvrir la boîte à outils Python">⌘</button>
          <button ref={settingsTriggerRef} className="icon-button" onClick={openSettings} title="Réglages" aria-label="Ouvrir les réglages">⚙</button>
          <button className="icon-button" onClick={exportProgress} title="Exporter ma progression" aria-label="Exporter ma progression">↥</button>
          <button className="icon-button" onClick={() => fileInput.current?.click()} title="Importer une progression" aria-label="Importer une progression">↧</button>
          <input
            ref={fileInput}
            className="visually-hidden"
            type="file"
            accept="application/json,.json"
            aria-hidden="true"
            tabIndex={-1}
            onChange={(event) => {
              void importProgress(event.target.files?.[0])
              event.target.value = ''
            }}
          />
        </div>
      </header>

      <main className="layout" inert={showSettings}>
        <aside className="sidebar" aria-label="Parcours d’apprentissage">
          <div className="sidebar-label">TON VOYAGE AVEC PIX</div>
          <nav className="campaign-tabs" aria-label="Campagnes">
            <button aria-pressed={campaign === 'python'} onClick={() => switchCampaign('python')}>Aventure Python</button>
            <button aria-pressed={campaign === 'math'} onClick={() => switchCampaign('math')}>Missions mathématiques</button>
          </nav>
          <div className="journey-progress">
            <div className="journey-progress-copy">
              <span>Activités terminées</span>
              <strong>{completed.size}/{allWorlds.reduce((sum, item) => sum + item.activities.length, 0)}</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${completed.size / allWorlds.reduce((sum, item) => sum + item.activities.length, 0) * 100}%` }} />
            </div>
          </div>
          <div className="study-modes" aria-label="Modes d’apprentissage">
            <button onClick={openCurrentCourse}>Cours de ce monde</button>
            <button onClick={openVariableLab}>Ouvrir le Laboratoire de PIX</button>
            <button ref={reviewTriggerRef} onClick={openReviewDashboard}>Notions à revoir{reviewTopics.length > 0 && ` · ${reviewTopics.length}`}</button>
            <button onClick={openQuickReview}>Révision rapide {progress.reviews.filter((review) => review.dueAfterCompleted <= completed.size).length > 0 && `· ${progress.reviews.filter((review) => review.dueAfterCompleted <= completed.size).length}`}</button>
            <button onClick={openUnfinishedActivity}>Exercices à revoir</button>
            <button onClick={() => setShowAssessmentSetup(true)}>Interro</button>
            <button onClick={openMathChallenge}>Défi mathématique</button>
            <button onClick={openBonusActivity}>Bonus</button>
          </div>
          <nav className="world-list" aria-label={campaign === 'python' ? 'Mondes Python' : 'Mondes mathématiques'}>
            {campaignWorlds.map((item, index) => {
              const isOpen = isWorldOpen(index)
              const isCurrent = index === worldIndex
              return (
                <section className={`world ${isCurrent ? 'world-current' : ''}`} key={item.id}>
                  <button
                    className="world-button"
                    disabled={!isOpen}
                    onClick={() => selectActivity(index, 0)}
                    aria-label={`${item.title}${item.subtitle}`}
                    aria-expanded={isCurrent}
                  >
                    <span className={`world-icon ${isCurrent ? 'active' : ''}`} aria-hidden="true">{isOpen ? item.icon : '🔒'}</span>
                    <span className="world-copy"><strong>{item.title}</strong><small>{item.subtitle}</small></span>
                    <span className="world-chevron" aria-hidden="true">{isCurrent ? '⌄' : '›'}</span>
                  </button>
                  {isCurrent && (
                    <ol className="activity-list" aria-label={`Activités : ${item.title}`}>
                      {item.activities.map((itemActivity, itemIndex) => {
                        const itemKey = getActivityKey(item.id, itemActivity.id)
                        const done = completed.has(itemKey)
                        return (
                          <li key={itemActivity.id}>
                            <button
                              className={`activity-link ${activityIndex === itemIndex ? 'activity-selected' : ''}`}
                              onClick={() => selectActivity(index, itemIndex)}
                              aria-current={activityIndex === itemIndex ? 'step' : undefined}
                            >
                              <span className={`activity-dot ${done ? 'activity-done' : ''}`} aria-hidden="true">{done ? '✓' : itemIndex + 1}</span>
                              <span className="activity-link-copy">{itemActivity.title}</span>
                              <ActivitySymbol activity={itemActivity} />
                            </button>
                          </li>
                        )
                      })}
                    </ol>
                  )}
                </section>
              )
            })}
          </nav>
          <div className="sidebar-bottom">
            <div className="streak-card">
              <span className="streak-icon" aria-hidden="true">✨</span>
              <div><strong>PIX compte sur toi</strong><small>Une activité à la fois.</small></div>
            </div>
            <span className="sidebar-foot">Apprendre en pratiquant · v3.0</span>
          </div>
        </aside>

        <section className="workspace">
          <div className="breadcrumb">
            <span>{world.icon} {campaign === 'python' ? 'Aventure Python' : 'Missions mathématiques'} · {world.title}</span>
            <span className="crumb-separator" aria-hidden="true">/</span>
            <span>{activity.title}</span>
          </div>
          {assessment && <div className="assessment-banner" role="status">
            <strong>Interro {assessment.kind === 'mixed' ? 'mixte' : assessment.kind === 'math' ? 'mathématiques' : 'Python'}</strong>
            <span>Question {assessment.index + 1}/{assessment.questionKeys.length}</span>
            <span>Temps restant : {Math.floor(assessmentSeconds / 60)}:{String(assessmentSeconds % 60).padStart(2, '0')}</span>
          </div>}
          {(targetedPracticeReturn || reviewingKey) && <div className="targeted-practice-banner" role="status">
            <span>{targetedPracticeReturn ? 'Entraînement ciblé · même compétence, nouveau contexte.' : 'Révision différée · même notion, nouveau contexte.'}</span>
            {targetedPracticeReturn && <button onClick={returnToTargetedChallenge}>Retourner au défi</button>}
          </div>}
          <div className="pix-story" role="note">
            <span className="pix-face" aria-hidden="true">🤖</span>
            <p><strong>PIX :</strong> {world.story}</p>
          </div>
          <div className="lesson-heading">
            <div>
              <div className="eyebrow">{world.subtitle} <span aria-hidden="true">·</span> ACTIVITÉ {activityIndex + 1}/{world.activities.length}</div>
              <h1>{activity.heading}</h1>
              <p>{campaign === 'math' && <strong>Situation : </strong>}{activity.intro}</p>
            </div>
            <div className={`activity-badge ${isBoss ? 'boss-badge' : ''}`}>
              <span>{activity.type === 'quiz' ? '🧠' : activity.type === 'debug' ? '🔧' : isBoss ? '👾' : world.icon}</span>
              <small>{activityName}</small>
            </div>
          </div>

          <div className="learning-grid">
            <section className="lesson-card" aria-label="Consigne de l’activité">
              <div className="card-title">
                <span className="title-icon" aria-hidden="true">{activity.type === 'quiz' ? '◎' : activity.type === 'debug' ? '⌘' : isBoss ? '★' : '✦'}</span>
                <h2>{isBoss ? 'BOSS — MISSION AUTONOME' : activity.type === 'quiz' ? 'Question PIX' : activity.type === 'debug' ? 'À déboguer' : 'Ta mission'}</h2>
                <span className="difficulty">{activity.isBonus ? 'BONUS' : activityName}</span>
              </div>
              <div className={`mastery-status mastery-${learning.mastery}`}>
                Maîtrise : {masteryLabel(learning.mastery)}
                {learning.attempts > 0 && <span> · {learning.attempts} tentative(s)</span>}
              </div>
              {activity.microLesson && <div className="micro-lesson"><strong>À retenir</strong><p>{activity.microLesson}</p></div>}
              <button className="course-inline-link" onClick={() => openCourse(skillCourse?.worldId ?? currentCourse?.worldId ?? '', skillCourse?.id)}>
                Ouvrir le cours associé à cette notion
              </button>
              <div className="mission-description">
                {campaign === 'math' && <strong className="mission-prompt-label">À résoudre</strong>}
                {activity.goal.length > 100 && goalParts.length > 1
                  ? <ul>{goalParts.map((part, index) => <li key={index}>{part}</li>)}</ul>
                  : <p>{activity.goal}</p>}
              </div>
              {isBoss && <div className="boss-note">
                Défi de synthèse · essaie autant de fois que nécessaire. Ton code est conservé entre les tentatives.
              </div>}
              {activity.type === 'quiz' ? (
                <p className="quiz-instruction">Réponds dans le panneau de PIX à droite.</p>
              ) : (
                <>
                  {activity.example && !isBoss && <div className="example-box">
                    <div className="example-label">EXEMPLE · AUTRE SITUATION</div>
                    <pre><code>{activity.example}</code></pre>
                  </div>}
                  {!isBoss && <button className="hint-toggle" onClick={() => {
                    if (!hintOpen) persist(incrementHintUse(progress, activityKey, activity))
                    setHintOpen(!hintOpen)
                  }} aria-expanded={hintOpen}>
                    <span aria-hidden="true">☼</span> {hintOpen ? 'Masquer le coup de pouce' : 'Besoin d’un coup de pouce ?'}
                    <span className="hint-chevron" aria-hidden="true">{hintOpen ? '−' : '+'}</span>
                  </button>}
                  {hintOpen && !isBoss && 'hint' in activity && <div className="hint-content">{activity.hint}</div>}
                </>
              )}
              {isBoss && learning.attempts >= 3 && !isComplete && <div className="boss-support" role="status">
                <strong>{learning.attempts >= 4 ? 'Entraînement facultatif' : 'Rappel disponible'}</strong>
                <p>Tu peux continuer à essayer, consulter la boîte à outils ou t’exercer sur un autre problème.</p>
                {learning.attempts >= 4 && <button onClick={openTargetedTraining}>Faire un entraînement ciblé avant de retenter ce défi</button>}
                <button onClick={() => setShowToolbox(true)}>Consulter la boîte à outils</button>
                {learning.attempts >= 4 && worldIndex < campaignWorlds.length - 1 && <button onClick={() => selectActivity(worldIndex + 1, 0)}>Continuer le parcours et reprendre ce boss plus tard</button>}
              </div>}
              <div className="reward-line"><span aria-hidden="true">✦</span> Récompense de réussite : <strong>20 XP</strong> · bonus possibles pour la persévérance et le débogage</div>
            </section>

            <section className="editor-card" aria-label={activity.type === 'quiz' ? 'Réponse' : 'Atelier Python'}>
              {showCode ? (
                <>
                  <div className="editor-top">
                    <div className="editor-tab"><span className="python-dot" aria-hidden="true">●</span> mission.py</div>
                    <span className="editor-language">Python 3 · navigateur</span>
                  </div>
                  {activityInput !== undefined && <label className="stdin-input">
                    Entrées du programme (une par ligne)
                    <textarea aria-label="Entrées du programme" value={standardInput} onChange={(event) => setStandardInput(event.target.value)} />
                  </label>}
                  <div className="editor-body">
                    <div className="line-numbers" aria-hidden="true">{code.split('\n').map((_, index) => <span key={index}>{index + 1}</span>)}</div>
                    <textarea
                      aria-label="Code Python"
                      spellCheck={false}
                      value={code}
                      onChange={(event) => saveDraft(event.target.value)}
                      onKeyDown={(event) => {
                        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                          event.preventDefault()
                          void submitActivity()
                        }
                      }}
                    />
                  </div>
                  <div className="editor-footer">
                    <span><span className="live-dot" aria-hidden="true" /> Exécution Python locale</span>
                    <button className="reset-button" onClick={() => saveDraft(activity.starter)}>Réinitialiser</button>
                  </div>
                  <button className="run-button" disabled={busy || (isBoss && isComplete)} onClick={() => void submitActivity()}>
                    <span aria-hidden="true">{busy ? '◌' : '▶'}</span>
                    {busy ? 'Exécution…' : isComplete && isBoss ? 'Défi maîtrisé' : isBoss ? 'Tester mon programme' : 'Tester mon code'}
                    <kbd>Ctrl ↵</kbd>
                  </button>
                </>
              ) : (
                <>
                  <div className="editor-top">
                    <div className="editor-tab"><span className="python-dot" aria-hidden="true">●</span> Question de PIX</div>
                    <span className="editor-language">{activity.type === 'quiz' ? formatQuizName(activity.format) : ''}</span>
                  </div>
                  <div className="quiz-content">
                    {activity.type === 'quiz' && <QuizPanel
                      activity={activity}
                      selectedAnswers={selectedAnswers}
                      shortAnswer={shortAnswer}
                      onToggle={toggleAnswer}
                      onShortAnswer={setShortAnswer}
                    />}
                  </div>
                  <button className="run-button" disabled={busy} onClick={() => void submitActivity()}>
                    <span aria-hidden="true">✓</span> Vérifier ma réponse
                  </button>
                </>
              )}
              <div className="console" aria-live="polite">
                <div className="console-heading">
                  <span>{showCode ? 'TERMINAL PYTHON' : 'RÉPONSE PIX'}</span>
                  <span>{result?.state === 'passed' ? '✓ Réussi' : result?.state === 'python-error' ? '● Erreur Python' : result ? '● À vérifier' : 'En attente'}</span>
                </div>
                {result ? (
                  <pre className={result.state === 'passed' ? 'console-success' : result.state === 'python-error' ? 'console-error' : 'console-review'}>
                    {[result.output, result.error, result.message].filter(Boolean).join('\n') || (result.passed ? 'Réponse validée.' : 'La réponse ne correspond pas encore.')}
                  </pre>
                ) : (
                  <div className="console-placeholder">{showCode ? 'Le résultat de PIX apparaîtra ici…' : 'Choisis ta réponse, puis demande à PIX de vérifier.'}</div>
                )}
              </div>
              {feedback && <div className={`teaching-feedback ${result?.passed ? 'feedback-success' : 'feedback-help'}`} role="status">{feedback}</div>}
            </section>
          </div>

          <div className="lesson-navigation">
            <div className="navigation-notice">{notice && <span role="status">{notice}</span>}</div>
            <button className="next-button" onClick={advance} disabled={!canAdvance || (!assessment && worldIndex === campaignWorlds.length - 1 && activityIndex === world.activities.length - 1)}>
              {assessment ? 'Question suivante' : isComplete || activity.isBonus ? 'Continuer le voyage' : 'Valide cette activité pour continuer'} <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      </main>
      {showSettings && <div className="modal-backdrop modal-backdrop--settings">
        <section
          className="modal-card settings-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              event.stopPropagation()
              closeSettings()
              return
            }
            if (event.key !== 'Tab') return
            const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not(:disabled), select:not(:disabled), input:not(:disabled)',
            )]
            const first = focusable[0]
            const last = focusable.at(-1)
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault()
              last?.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault()
              first?.focus()
            }
          }}
        >
          <button ref={settingsCloseRef} className="modal-close" onClick={closeSettings} aria-label="Fermer les réglages">×</button>
          <h2 id="settings-title">Réglages</h2>
          <div className="reading-presets" role="group" aria-label="Préréglages de lecture">
            <button type="button" aria-pressed={progress.preferences.readingPreset === 'default'} onClick={() => applyReadingPreset('default')}>Par défaut</button>
            <button type="button" aria-pressed={progress.preferences.readingPreset === 'comfort'} onClick={() => applyReadingPreset('comfort')}>Confort de lecture</button>
            <button type="button" aria-pressed={progress.preferences.readingPreset === 'custom'} onClick={() => applyReadingPreset('custom')}>Personnalisé</button>
          </div>
          <div className="settings-controls">
            <label>Police de lecture
              <select value={progress.preferences.readingFont} onChange={(event) => updateReadingPreferences({ readingFont: event.target.value as ReadingPreferences['readingFont'] })}>
                <option value="standard">Standard</option>
                <option value="verdana">Verdana</option>
              </select>
            </label>
            <label>Taille du texte
              <select value={progress.preferences.textSize} onChange={(event) => updateReadingPreferences({ textSize: event.target.value as ReadingPreferences['textSize'] })}>
                <option value="normal">Normale</option>
                <option value="large">Grande</option>
                <option value="very-large">Très grande</option>
              </select>
            </label>
            <label>Interligne
              <select value={progress.preferences.lineSpacing} onChange={(event) => updateReadingPreferences({ lineSpacing: event.target.value as ReadingPreferences['lineSpacing'] })}>
                <option value="standard">Standard</option>
                <option value="airy">Aéré</option>
                <option value="very-airy">Très aéré</option>
              </select>
            </label>
            <label>Espacement du texte
              <select value={progress.preferences.textSpacing} onChange={(event) => updateReadingPreferences({ textSpacing: event.target.value as ReadingPreferences['textSpacing'] })}>
                <option value="standard">Standard</option>
                <option value="comfort">Confort</option>
                <option value="wide">Large</option>
              </select>
            </label>
            <label>Densité d’affichage
              <select value={progress.preferences.displayDensity} onChange={(event) => updateReadingPreferences({ displayDensity: event.target.value as ReadingPreferences['displayDensity'] })}>
                <option value="standard">Standard</option>
                <option value="comfort">Confort</option>
              </select>
            </label>
          </div>
          <section className="settings-preview" aria-label="Aperçu en direct">
            <h3>Aperçu en direct</h3>
            <p className="settings-preview-prose">PIX prépare son prochain voyage. Chaque essai aide à comprendre une nouvelle idée.</p>
            <pre className="settings-preview-code"><code>energie = 100{"\n"}print(energie)</code></pre>
          </section>
          <p>Ces réglages restent dans ce navigateur. Ils ne modifient ni les résultats, ni les recommandations de PIX.</p>
        </section>
      </div>}
      {showToolbox && <div className="modal-backdrop">
        <section className="modal-card toolbox-card" role="dialog" aria-modal="true" aria-labelledby="toolbox-title">
          <button className="modal-close" onClick={() => setShowToolbox(false)} aria-label="Fermer la boîte à outils">×</button>
          <h2 id="toolbox-title">Boîte à outils Python</h2>
          <p>Rappels généraux : ils n’affichent pas la solution de la mission en cours.</p>
          <div className="toolbox-grid">
            <section><h3>Afficher et convertir</h3><code>print(valeur) · int(texte) · float(texte) · str(nombre)</code></section>
            <section><h3>Calculer</h3><code>+  -  *  /  //  %  **  abs(x)  round(x, 2)</code><code>import math · math.sqrt(x) · math.pi</code></section>
            <section><h3>Conditions</h3><code>==  !=  &lt;  &lt;=  &gt;  &gt;=  and  or  not</code></section>
            <section><h3>Répéter</h3><code>for i in range(n):</code><code>while condition:</code></section>
            <section><h3>Listes</h3><code>len(liste) · liste.append(valeur) · sum(liste)</code><code>for valeur in liste:</code></section>
            <section><h3>Fonctions</h3><code>def calculer(x):</code><code>    return x * 2</code><span>print() affiche; return renvoie une valeur réutilisable.</span></section>
            <section><h3>Erreurs fréquentes</h3><span>Vérifie les minuscules, les parenthèses, les guillemets, les deux-points et l’indentation.</span></section>
          </div>
          <button className="review-button" onClick={openVariableLab}>Essayer le Laboratoire de PIX · variables</button>
        </section>
      </div>}
      {showCourse && <CourseModal
        worlds={coursePages}
        sheets={courseSheets}
        selectedWorldId={selectedCourseId}
        selectedSheetId={selectedCourseSheetId}
        progress={progress}
        busy={courseRunBusy}
        runResult={courseRunResult}
        onClose={() => setShowCourse(false)}
        onSelectWorld={selectCourseWorld}
        onSelectSheet={selectCourseSheet}
        onRunExample={runCourseExample}
        onSaveExample={saveCourseExample}
        onMarkViewed={markCourseViewed}
        onMarkUnderstood={markCourseUnderstood}
        onToggleReview={toggleCourseReview}
        onOpenLab={openVariableLab}
      />}
      {showReviewDashboard && <ReviewDashboard
        topics={reviewTopics}
        onClose={closeReviewDashboard}
        onOpenCourse={openCourseSheet}
        onOpenLab={openVariableLab}
        onPractice={practiceReview}
        onDefer={deferReview}
        onMastered={markReviewMastered}
      />}
      {showVariableLab && <VariableLab
        progress={progress.labProgress}
        onProgressChange={(labProgress) => persist({ ...progressRef.current, labProgress })}
        onClose={closeVariableLab}
        onContinue={continueFromLab}
        onOpenCourse={openLabCourse}
        onOpenSettings={openLabSettings}
        settingsOpen={showSettings}
      />}
      {showAssessmentSetup && <div className="modal-backdrop">
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="assessment-title">
          <button className="modal-close" onClick={() => setShowAssessmentSetup(false)} aria-label="Fermer le choix de l’interro">×</button>
          <h2 id="assessment-title">Interro d’entraînement</h2>
          <label>Parcours
            <select value={assessmentKind} onChange={(event) => setAssessmentKind(event.target.value as AssessmentKind)}>
              <option value="python">Python uniquement</option>
              <option value="math">Mathématiques avec Python</option>
              <option value="mixed">Mixte</option>
            </select>
          </label>
          <label>Durée
            <select value={assessmentMinutes} onChange={(event) => setAssessmentMinutes(Number(event.target.value))}>
              <option value={10}>10 minutes</option>
              <option value={20}>20 minutes</option>
              <option value={30}>30 minutes</option>
            </select>
          </label>
          <p>Le score est un repère d’entraînement, pas une prédiction de note scolaire.</p>
          <button className="primary-button" onClick={startAssessment}>Commencer l’interro</button>
        </section>
      </div>}
      {showQaInspector && QaInspector && <QaInspector onClose={() => setShowQaInspector(false)} />}
      <footer className="page-footer"><span>Python Quest</span><span>Un pas de code à la fois, avec PIX.</span><span>Mission après mission ♡</span></footer>
    </div>
  )
}

function goalSegments(goal: string): string[] {
  const parts = goal.split(/([;.])\s+/)
  const segments: string[] = []
  for (let index = 0; index < parts.length; index += 2) {
    const text = `${parts[index]}${parts[index + 1] ?? ''}`.trim()
    if (text) segments.push(text)
  }
  return segments
}

function QuizPanel({
  activity,
  selectedAnswers,
  shortAnswer,
  onToggle,
  onShortAnswer,
}: {
  activity: QuizActivity
  selectedAnswers: string[]
  shortAnswer: string
  onToggle: (answerId: string) => void
  onShortAnswer: (answer: string) => void
}) {
  return (
    <>
      <p className="quiz-prompt">{activity.prompt}</p>
      {activity.format === 'short' && <label className="short-answer-label">
        Ta réponse
        <input value={shortAnswer} onChange={(event) => onShortAnswer(event.target.value)} aria-label="Ta réponse courte" autoComplete="off" />
      </label>}
      {activity.options && <fieldset className="answer-options">
        <legend>{activity.format === 'multiple' ? 'Plusieurs réponses possibles' : 'Choisis une réponse'}</legend>
        {activity.options.map((option) => {
          const checked = selectedAnswers.includes(option.id)
          return (
            <label className={`answer-option ${checked ? 'answer-selected' : ''}`} key={option.id}>
              <input
                type={activity.format === 'multiple' ? 'checkbox' : 'radio'}
                name={`answer-${activity.id}`}
                checked={checked}
                onChange={() => onToggle(option.id)}
              />
              <span>{option.text}</span>
            </label>
          )
        })}
      </fieldset>}
    </>
  )
}

function ActivitySymbol({ activity }: { activity: Activity }) {
  const symbol = activity.type === 'quiz' ? 'Q' : activity.type === 'debug' ? '⌘' : activity.level === 'boss' ? '★' : '›'
  const label = activity.type === 'quiz' ? 'Question' : activity.type === 'debug' ? 'Débogage' : activity.level === 'boss' ? 'Boss' : 'Code'
  return <span className={`activity-symbol activity-${activity.type}`} role="img" aria-label={label}>{symbol}</span>
}

function formatCodeLevel(level: CodeActivity['level']) {
  return ({ guided: 'Découverte', application: 'Application', mastery: 'Maîtrise', boss: 'Boss' })[level]
}

function formatQuizName(format: QuizActivity['format']) {
  return ({ single: 'QCM · 1 réponse', multiple: 'QCM · plusieurs réponses', prediction: 'Prédiction', short: 'Réponse courte' })[format]
}

function activityForKey(key: string) {
  for (const [activityCampaign, campaignWorlds] of [['python', worlds], ['math', mathWorlds]] as const) {
    for (let worldIndex = 0; worldIndex < campaignWorlds.length; worldIndex += 1) {
      const world = campaignWorlds[worldIndex]
      const activityIndex = world.activities.findIndex((candidate) => getActivityKey(world.id, candidate.id) === key)
      if (activityIndex !== -1) return { campaign: activityCampaign, worldIndex, activityIndex, activity: world.activities[activityIndex] }
    }
  }
  return undefined
}

function masteryLabel(mastery: string) {
  return ({
    discovered: 'à découvrir',
    'in-progress': 'en cours',
    consolidate: 'à consolider',
    mastered: 'maîtrisée',
    review: 'à réviser',
  } as Record<string, string>)[mastery] ?? 'à découvrir'
}

export default App
