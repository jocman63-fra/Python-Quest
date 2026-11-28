import { describe, expect, it } from 'vitest'
import { getActivityKey, worlds } from './worlds'
import { referenceSolutions } from './reference-solutions.test-data'

describe('PIX curriculum structure', () => {
  it('has six narrative worlds with nine activities each', () => {
    expect(worlds).toHaveLength(6)
    expect(worlds.every((world) => world.activities.length === 9)).toBe(true)
    expect(new Set(worlds.map((world) => world.id)).size).toBe(6)
  })

  it('stays close to the requested code, comprehension, and debugging mix', () => {
    const activities = worlds.flatMap((world) => world.activities)
    const codeCount = activities.filter((activity) => activity.type === 'code').length
    const quizCount = activities.filter((activity) => activity.type === 'quiz').length
    const debugCount = activities.filter((activity) => activity.type === 'debug').length
    expect({ codeCount, quizCount, debugCount }).toEqual({ codeCount: 36, quizCount: 12, debugCount: 6 })
  })

  it('ends each world with a solution-free boss and keeps every solution test-only', () => {
    for (const world of worlds) {
      const boss = world.activities.at(-1)
      expect(boss?.type).toBe('code')
      if (boss?.type === 'code') {
        expect(boss.level).toBe('boss')
        expect(boss.example).toBeUndefined()
        expect(boss.hint).toBeUndefined()
      }
    }

    const codeIds = worlds.flatMap((world) => world.activities
      .filter((activity) => activity.type !== 'quiz')
      .map((activity) => activity.id))
    expect(Object.keys(referenceSolutions).sort()).toEqual(codeIds.sort())
  })

  it('keeps the first PIX activity short, exact, and reassuring', () => {
    const first = worlds[0].activities[0]
    expect(first.type).toBe('code')
    if (first.type !== 'code') return
    expect(first.goal).toContain('Bonjour PIX')
    expect(first.starter).toBe('# Réveille PIX !\nprint("???")')
    expect(first.example).toBe('print("Bienvenue !")')
    expect(first.validation.stdout).toEqual({ expected: 'Bonjour PIX', match: 'exact' })
    expect(first.successMessage).toBe('PIX ouvre les yeux ! Premier programme réussi.')
  })

  it('uses globally unique activity IDs and stable world/activity keys', () => {
    const ids = worlds.flatMap((world) => world.activities.map((activity) => activity.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(getActivityKey('pix-awakening', 'pix-hello')).toBe('pix-awakening:pix-hello')
  })

  it('keeps PIX in every world story and includes a short teaching note in each world', () => {
    for (const world of worlds) {
      expect(world.story).toContain('PIX')
      expect(world.activities.some((activity) => Boolean(activity.microLesson))).toBe(true)
    }
  })
})
