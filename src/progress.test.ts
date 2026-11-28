import { beforeEach, describe, expect, it } from 'vitest'
import { courseSheets } from './content/courses'
import { loadProgress, normalizeProgress, saveProgress } from './progress'

describe('saved progress', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts fresh and round-trips progress and code drafts', () => {
    expect(loadProgress()).toEqual({
      version: 6,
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
    })
    const progress = {
      version: 6 as const,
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
    }
    saveProgress(progress)
    expect(loadProgress()).toEqual(progress)
  })

  it('migrates the earlier format without marking obsolete missions as complete', () => {
    const migrated = normalizeProgress({ version: 1, xp: 80, completed: ['bases:hello'] })
    expect(migrated).toMatchObject({
      version: 6,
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
    expect(normalized.version).toBe(6)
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
      version: 6,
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
    expect(migrated.version).toBe(6)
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
      version: 6,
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
})
