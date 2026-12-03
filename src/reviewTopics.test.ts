import { describe, expect, it } from 'vitest'
import { courseSheets, skillLessons } from './content/courses'
import { mathWorlds } from './content/mathWorlds'
import { worlds } from './content/worlds'
import { normalizeProgress } from './progress'
import { collectReviewTopics } from './reviewTopics'

describe('course review topics', () => {
  it('lists manually marked sheets with a learner-centered reason', () => {
    const sheet = courseSheets[0]
    const progress = normalizeProgress({
      version: 6,
      xp: 0,
      completed: [],
      courseProgress: { [sheet.id]: { markedForReview: true } },
    })

    expect(collectReviewTopics(progress)).toMatchObject([{
      id: sheet.id,
      title: sheet.title,
      status: 'À revoir',
      manual: true,
      adaptive: false,
      reasons: ['Tu as marqué cette notion pour y revenir.'],
    }])
  })

  it('adds an adaptive reason from repeated attempts and preserves last-worked time', () => {
    const sheet = courseSheets.find((candidate) => candidate.skill === 'python-foundations')
    if (!sheet) throw new Error('Missing course sheet for Python foundations')
    const activity = [...worlds, ...mathWorlds]
      .flatMap((world) => world.activities.map((item) => ({ world, item })))
      .find(({ item }) => item.skill === sheet.skill)
    if (!activity) throw new Error('Missing activity for course sheet skill')
    const lastAttemptAt = 123456
    const progress = normalizeProgress({
      version: 6,
      xp: 0,
      completed: [],
      learning: {
        [`${activity.world.id}:${activity.item.id}`]: {
          skill: sheet.skill,
          attempts: 2,
          finalSuccess: false,
          mastery: 'in-progress',
          errors: { syntax: 2 },
          lastAttemptAt,
        },
      },
    })

    expect(collectReviewTopics(progress)).toMatchObject([{
      id: sheet.id,
      status: 'À consolider',
      adaptive: true,
      manual: false,
      reasons: ['Une erreur de syntaxe est revenue : vérifie les parenthèses, les guillemets et les deux-points.'],
      lastWorkedAt: lastAttemptAt,
    }])
  })

  it('keeps postponed sheets out of the active list until their defer time', () => {
    const sheet = courseSheets[0]
    const now = 5000
    const progress = normalizeProgress({
      version: 6,
      xp: 0,
      completed: [],
      courseProgress: { [sheet.id]: { markedForReview: true } },
      deferredCourseReviews: { [sheet.id]: now + 1000 },
    })

    expect(collectReviewTopics(progress, now)).toEqual([])
    expect(collectReviewTopics(progress, now + 1001)).toHaveLength(1)
  })

  it('honors a mastery dismissal until a new learning attempt provides evidence to revisit', () => {
    const sheet = courseSheets[0]
    const activity = [...worlds, ...mathWorlds]
      .flatMap((world) => world.activities.map((item) => ({ world, item })))
      .find(({ item }) => item.skill === sheet.skill)
    if (!activity) throw new Error('Missing activity for course sheet skill')
    const base = {
      version: 6,
      xp: 0,
      completed: [],
      reviewSkills: [sheet.skill],
      courseProgress: { [sheet.id]: { understood: true, reviewDismissedAt: 100 } },
    }
    const dismissed = normalizeProgress({
      ...base,
      learning: {
        [`${activity.world.id}:${activity.item.id}`]: {
          skill: sheet.skill,
          attempts: 3,
          finalSuccess: false,
          mastery: 'consolidate',
          lastAttemptAt: 50,
        },
      },
    })
    expect(collectReviewTopics(dismissed)).toEqual([])

    const newerAttempt = normalizeProgress({
      ...base,
      learning: {
        [`${activity.world.id}:${activity.item.id}`]: {
          skill: sheet.skill,
          attempts: 4,
          finalSuccess: false,
          mastery: 'consolidate',
          lastAttemptAt: 101,
        },
      },
    })
    expect(collectReviewTopics(newerAttempt)).toHaveLength(1)
  })

  it('maps previous world and skill lesson markers onto the new sheet catalog', () => {
    const oldLesson = skillLessons.find((lesson) => lesson.worldId === 'pix-awakening')
    if (!oldLesson) throw new Error('Missing legacy skill lesson')
    const matchingSheet = courseSheets.find((sheet) => sheet.skill === oldLesson.skill)
    if (!matchingSheet) throw new Error('Missing replacement course sheet')
    const progress = normalizeProgress({
      version: 5,
      xp: 10,
      completed: [],
      courseProgress: { [oldLesson.id]: { markedForReview: true, completed: true } },
      courseDrafts: { [oldLesson.id]: 'print("brouillon conservé")' },
      preferences: { textSize: 'very-large' },
    })

    expect(progress.version).toBe(7)
    expect(progress.courseProgress[matchingSheet.id]).toMatchObject({ markedForReview: true, viewed: true })
    expect(progress.courseDrafts[matchingSheet.id]).toBe('print("brouillon conservé")')
    expect(progress.preferences.textSize).toBe('very-large')
    expect(collectReviewTopics(progress)[0]?.id).toBe(matchingSheet.id)
  })

  it('recommends the optional lab when foundation work shows variable-name confusion', () => {
    const progress = normalizeProgress({
      version: 7,
      xp: 0,
      completed: [],
      reviewSkills: ['python-foundations'],
      learning: {
        'pix-awakening:pix-status': {
          skill: 'python-foundations',
          attempts: 1,
          finalSuccess: false,
          errors: { 'undefined-name': 1 },
        },
      },
    })

    expect(collectReviewTopics(progress)).toMatchObject([{
      skill: 'python-foundations',
      adaptive: true,
      labRecommended: true,
    }])
  })

  it('adds a lab consolidation review only after its due timestamp', () => {
    const progress = normalizeProgress({
      version: 7,
      xp: 0,
      completed: [],
      labProgress: {
        currentStep: 'autonomous',
        completedSteps: ['discover', 'assemble', 'understand', 'overwrite', 'transfer', 'partial', 'autonomous'],
        steps: {},
        consolidation: { dueAt: 24_000, variantId: 'tools-review', attempts: 0 },
      },
    })

    expect(collectReviewTopics(progress, 23_999)).toEqual([])
    expect(collectReviewTopics(progress, 24_000)).toMatchObject([{
      id: 'pix-variables',
      title: 'Consolider les variables et l’affectation',
      status: 'À revoir',
      due: true,
      labReview: true,
      labRecommended: true,
    }])
  })
})
