import { beforeEach, describe, expect, it } from 'vitest'
import { courseSheets } from './content/courses'
import { createVariableLabProgress } from './lab/labModel'
import { loadProgress, normalizeProgress, saveProgress } from './progress'

describe('saved progress', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts fresh and round-trips progress and code drafts', () => {
    expect(loadProgress()).toEqual({
      version: 7,
      xp: 0,
      completed: [],
      drafts: {},
      learning: {},
      reviews: [],
      courseProgress: {},
      courseDrafts: {},
      reviewSkills: [],
      deferredCourseReviews: {},
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
      labProgress: createVariableLabProgress(),
    })
    const progress = {
      version: 7 as const,
      xp: 20,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-boss': '# mon essai' },
      learning: {},
      reviews: [],
      courseProgress: { [courseSheets[0].id]: { activeMs: 1200, exampleRuns: 1, completed: true, markedForReview: false, viewed: true, understood: false } },
      courseDrafts: { [courseSheets[0].id]: 'print("un autre signal")' },
      reviewSkills: ['python-foundations'],
      deferredCourseReviews: {},
      preferences: {
        readingFont: 'verdana' as const,
        textSize: 'very-large' as const,
        lineSpacing: 'very-airy' as const,
        textSpacing: 'wide' as const,
        displayDensity: 'comfort' as const,
        readingPreset: 'custom' as const,
      },
      labProgress: {
        journeyVersion: 2 as const,
        currentStep: 'discover' as const,
        completedSteps: ['discover' as const],
        steps: {
          discover: {
            attempts: 2,
            activeMs: 1200,
            blocksUsed: ['variable-energie'],
            conceptualErrors: { 'variable-name-confusion': 1 },
            hintsUsed: 1,
            succeeded: true,
            autonomous: false,
            succeededAt: 12345,
          },
        },
        consolidation: { dueAt: 86_400_000, variantId: 'tools-review', attempts: 0 },
      },
    }
    saveProgress(progress)
    expect(loadProgress()).toEqual(progress)
  })

  it('migrates the earlier format without marking obsolete missions as complete', () => {
    const migrated = normalizeProgress({ version: 1, xp: 80, completed: ['bases:hello'] })
    expect(migrated).toMatchObject({
      version: 7,
      xp: 80,
      completed: [],
      drafts: {},
      learning: {},
      reviews: [],
      courseProgress: {},
      courseDrafts: {},
      reviewSkills: [],
      deferredCourseReviews: {},
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
      labProgress: createVariableLabProgress(),
    })
  })

  it('migrates version 2 progress and discards legacy bossLives', () => {
    const normalized = normalizeProgress({
      version: 2,
      xp: 999,
      completed: ['pix-awakening:pix-hello', 'unknown:activity'],
      bossLives: { 'pix-awakening:pix-boss': 8, 'pix-awakening:pix-hello': 1 },
      drafts: { 'pix-awakening:pix-boss': 'print("PIX")', 'mars-mission:mars-predict': 'answer' },
    })
    expect(normalized.completed).toEqual(['pix-awakening:pix-hello'])
    expect(normalized.drafts).toEqual({ 'pix-awakening:pix-boss': 'print("PIX")' })
    expect(normalized).not.toHaveProperty('bossLives')
    expect(normalized.version).toBe(7)
    expect(normalized.preferences.textSize).toBe('large')
  })

  it('rewrites a legacy local save without the bossLives property', () => {
    localStorage.setItem('python-quest-progress-v1', JSON.stringify({
      version: 2,
      xp: 30,
      completed: ['pix-awakening:pix-hello'],
      bossLives: { 'pix-awakening:pix-boss': 0 },
      drafts: { 'pix-awakening:pix-boss': 'print("PIX")' },
    }))
    const migrated = loadProgress()
    expect(migrated.completed).toContain('pix-awakening:pix-hello')
    expect(migrated.drafts['pix-awakening:pix-boss']).toBe('print("PIX")')
    expect(JSON.parse(localStorage.getItem('python-quest-progress-v1') ?? '{}')).not.toHaveProperty('bossLives')
  })

  it('falls back to fresh progress when stored data is malformed', () => {
    localStorage.setItem('python-quest-progress-v1', '{')
    expect(loadProgress()).toEqual({
      version: 7,
      xp: 0,
      completed: [],
      drafts: {},
      learning: {},
      reviews: [],
      courseProgress: {},
      courseDrafts: {},
      reviewSkills: [],
      deferredCourseReviews: {},
      preferences: {
        readingFont: 'standard',
        textSize: 'large',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
      labProgress: createVariableLabProgress(),
    })
    expect(() => normalizeProgress({ version: 9, xp: 1, completed: [] })).toThrow()
  })

  it('migrates version 3 while preserving validated mission data and adding course progress', () => {
    const migrated = normalizeProgress({
      version: 3,
      xp: 45,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-hello': 'print("Bonjour PIX")' },
      courseDrafts: { 'course-pix-awakening': 'print("autre")', unknown: 'discard' },
      reviewSkills: ['python-foundations', 'unknown'],
      bossLives: { 'pix-awakening:pix-boss': 0 },
    })
    expect(migrated.version).toBe(7)
    expect(migrated.completed).toEqual(['pix-awakening:pix-hello'])
    expect(migrated.courseDrafts).toEqual({ [courseSheets[0].id]: 'print("autre")' })
    expect(migrated.reviewSkills).toEqual(['python-foundations'])
    expect(migrated).not.toHaveProperty('bossLives')
  })

  it('migrates version 4 reading preferences and preserves learner progress', () => {
    const migrated = normalizeProgress({
      version: 4,
      xp: 105,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-boss': 'print("PIX est prêt")' },
      learning: {
        'pix-awakening:pix-hello': {
          activeMs: 3000,
          attempts: 2,
          codeRuns: 2,
          errors: {},
          hintsUsed: 1,
          mastery: 'in-progress',
        },
      },
      courseProgress: { 'course-pix-awakening': { activeMs: 1200, exampleRuns: 1, completed: true, viewed: true, understood: false } },
      preferences: { textSize: 'normal' },
      bossLives: { 'pix-awakening:pix-boss': 0 },
    })
    expect(migrated).toMatchObject({
      version: 7,
      xp: 105,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-boss': 'print("PIX est prêt")' },
      learning: { 'pix-awakening:pix-hello': { activeMs: 3000, attempts: 2 } },
      courseProgress: { [courseSheets[0].id]: { activeMs: 1200, completed: true, viewed: true, understood: false } },
      preferences: {
        readingFont: 'standard',
        textSize: 'normal',
        lineSpacing: 'standard',
        textSpacing: 'standard',
        displayDensity: 'standard',
        readingPreset: 'default',
      },
    })
    expect(migrated).not.toHaveProperty('bossLives')
  })

  it('normalizes invalid reading preferences without changing learner XP', () => {
    const migrated = normalizeProgress({
      version: 6,
      xp: 15,
      completed: [],
      preferences: {
        readingFont: 'remote-font',
        textSize: 'tiny',
        lineSpacing: 'tight',
        textSpacing: 'extreme',
        displayDensity: 'compact',
        readingPreset: 'unknown',
      },
    })
    expect(migrated.preferences).toEqual({
      readingFont: 'standard',
      textSize: 'large',
      lineSpacing: 'standard',
      textSpacing: 'standard',
      displayDensity: 'standard',
      readingPreset: 'default',
    })
    expect(migrated.xp).toBe(15)
  })

  it('loads version 6 progress intact and initializes the optional lab', () => {
    localStorage.setItem('python-quest-progress-v1', JSON.stringify({
      version: 6,
      xp: 46,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-boss': 'print("PIX")' },
      reviewSkills: ['python-foundations'],
    }))
    const migrated = loadProgress()

    expect(migrated).toMatchObject({
      version: 7,
      xp: 46,
      completed: ['pix-awakening:pix-hello'],
      drafts: { 'pix-awakening:pix-boss': 'print("PIX")' },
      reviewSkills: ['python-foundations'],
      labProgress: createVariableLabProgress(),
    })
    expect(JSON.parse(localStorage.getItem('python-quest-progress-v1') ?? '{}').version).toBe(7)
  })

  it('drops malformed lab fields while preserving valid lab progress', () => {
    const normalized = normalizeProgress({
      version: 7,
      xp: 5,
      completed: [],
      labProgress: {
        currentStep: 'not-a-step',
        completedSteps: ['discover', 'unknown', 'assemble', 'discover'],
        steps: {
          discover: {
            attempts: -3,
            activeMs: 'bad',
            blocksUsed: ['variable-energie', 4, 'variable-energie'],
            conceptualErrors: { 'variable-name-confusion': 2, unsupported: 20 },
            hintsUsed: 1.8,
            succeeded: true,
            autonomous: 'yes',
            succeededAt: -1,
          },
          unknown: { attempts: 9, succeeded: true },
        },
        consolidation: { dueAt: 12, variantId: 'unknown-variant', attempts: -1 },
      },
    })

    expect(normalized.labProgress).toEqual({
      journeyVersion: 2,
      currentStep: 'transfer',
      completedSteps: ['discover'],
      steps: {
        discover: {
          attempts: 0,
          activeMs: 0,
          blocksUsed: ['variable-energie'],
          conceptualErrors: { 'variable-name-confusion': 2 },
          hintsUsed: 1,
          succeeded: true,
          autonomous: false,
          succeededAt: undefined,
          contextId: undefined,
        },
      },
      consolidation: undefined,
    })
  })

  it('does not treat the old discovery quiz as the new first build exercise', () => {
    const normalized = normalizeProgress({
      version: 7,
      xp: 0,
      completed: [],
      labProgress: {
        currentStep: 'assemble',
        completedSteps: ['discover'],
        steps: {
          discover: {
            attempts: 3,
            activeMs: 1200,
            blocksUsed: [],
            conceptualErrors: {},
            hintsUsed: 0,
            succeeded: true,
            autonomous: false,
          },
        },
      },
    })

    expect(normalized.labProgress).toMatchObject({
      journeyVersion: 2,
      currentStep: 'discover',
      completedSteps: [],
      steps: { discover: { succeeded: true, attempts: 3 } },
    })
  })

  it('maps a completed legacy assembly to the new first step without moving returning learners backward', () => {
    const normalized = normalizeProgress({
      version: 7,
      xp: 0,
      completed: [],
      labProgress: {
        currentStep: 'understand',
        completedSteps: ['discover', 'assemble'],
        steps: {
          discover: { attempts: 3, succeeded: true },
          assemble: { attempts: 2, succeeded: true },
        },
      },
    })

    expect(normalized.labProgress).toMatchObject({
      journeyVersion: 2,
      currentStep: 'transfer',
      completedSteps: ['discover'],
      steps: {
        discover: { attempts: 3, succeeded: true },
        assemble: { attempts: 2, succeeded: true },
      },
    })
  })
})
