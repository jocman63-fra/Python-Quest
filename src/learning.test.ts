import { describe, expect, it } from 'vitest'
import { worlds } from './content/worlds'
import { mathWorlds } from './content/mathWorlds'
import { createVariableLabProgress } from './lab/labModel'
import { emptyLearningRecord, recordActivityOutcome, shouldCountActiveTime, classifyError, bossSupport } from './learning'
import type { Progress } from './progress'

const initial: Progress = {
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
  labProgress: createVariableLabProgress(),
  preferences: {
    readingFont: 'standard',
    textSize: 'normal',
    lineSpacing: 'standard',
    textSpacing: 'standard',
    displayDensity: 'standard',
    readingPreset: 'default',
  },
}

describe('local learning records', () => {
  it('records outcomes, errors, code runs, and non-punitive persistence bonuses', () => {
    const activity = worlds[0].activities[0]
    let progress = recordActivityOutcome(initial, 'pix-awakening:pix-hello', activity, {
      passed: false,
      error: "NameError: name 'Print' is not defined",
      countsAsCodeRun: true,
      hintsUsed: 1,
      delayedReview: false,
    }).progress
    expect(progress.xp).toBe(0)
    expect(progress.learning['pix-awakening:pix-hello'].errors['undefined-name']).toBe(1)
    const completed = recordActivityOutcome(progress, 'pix-awakening:pix-hello', activity, {
      passed: true,
      countsAsCodeRun: true,
      hintsUsed: 1,
      delayedReview: true,
    })
    progress = completed.progress
    expect(completed.xpGained).toBe(30)
    expect(progress.learning['pix-awakening:pix-hello'].mastery).toBe('mastered')
    expect(recordActivityOutcome(progress, 'pix-awakening:pix-hello', activity, {
      passed: true,
      countsAsCodeRun: true,
      hintsUsed: 1,
      delayedReview: false,
    }).xpGained).toBe(0)
  })

  it('counts only visible, focused, recently active time', () => {
    expect(shouldCountActiveTime({ visible: true, focused: true, lastInteractionAt: 0, now: 59_999 })).toBe(true)
    expect(shouldCountActiveTime({ visible: true, focused: true, lastInteractionAt: 0, now: 60_000 })).toBe(false)
    expect(shouldCountActiveTime({ visible: false, focused: true, lastInteractionAt: 0, now: 1 })).toBe(false)
    expect(shouldCountActiveTime({ visible: true, focused: false, lastInteractionAt: 0, now: 1 })).toBe(false)
  })

  it('classifies common errors and escalates boss support without blocking retries', () => {
    expect(classifyError('IndentationError')).toBe('indentation')
    expect(classifyError('TypeError: int + str')).toBe('type-conversion')
    expect(bossSupport(1, 'detail')).toContain('ton code est conservé')
    expect(bossSupport(2, 'detail')).toContain('detail')
    expect(bossSupport(3, 'detail', 'rappel')).toContain('rappel')
    expect(bossSupport(10, 'detail')).toContain('À consolider')
    expect(emptyLearningRecord('python-loops').skill).toBe('python-loops')
  })

  it('lets every boss be retried without losing XP or completing it on a wrong attempt', () => {
    const bosses = [...worlds, ...mathWorlds].flatMap((world) => world.activities
      .filter((activity) => activity.type === 'code' && activity.level === 'boss')
      .map((activity) => ({ key: `${world.id}:${activity.id}`, activity })))
    expect(bosses).toHaveLength(13)
    for (const { key, activity } of bosses) {
      let progress = initial
      for (let attempt = 1; attempt <= 8; attempt += 1) {
        progress = recordActivityOutcome(progress, key, activity, {
          passed: false,
          error: 'AssertionError',
          countsAsCodeRun: true,
          hintsUsed: 0,
          delayedReview: false,
        }).progress
      }
      expect(progress.xp, key).toBe(initial.xp)
      expect(progress.completed, key).not.toContain(key)
      expect(progress.learning[key].attempts, key).toBe(8)
    }
  })
})
