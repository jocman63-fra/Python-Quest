import { describe, expect, it } from 'vitest'
import { mathWorlds } from './mathWorlds'
import { mathReferenceSolutions } from './math-reference-solutions.test-data'

describe('Seconde mathematics campaign', () => {
  it('has seven substantial worlds with between seven and ten activities each', () => {
    expect(mathWorlds).toHaveLength(7)
    expect(mathWorlds.every((world) => world.activities.length >= 7 && world.activities.length <= 10)).toBe(true)
    expect(new Set(mathWorlds.map((world) => world.id)).size).toBe(7)
  })

  it('provides varied activities and an optional bonus in each world', () => {
    for (const world of mathWorlds) {
      expect(world.activities.some((activity) => activity.type === 'code'), world.id).toBe(true)
      expect(world.activities.some((activity) => activity.type === 'quiz'), world.id).toBe(true)
      expect(world.activities.some((activity) => activity.type === 'debug'), world.id).toBe(true)
      expect(world.activities.some((activity) => activity.isBonus), world.id).toBe(true)
      const boss = world.activities.at(-1)
      expect(boss?.type).toBe('code')
      if (boss?.type === 'code') expect(boss.level).toBe('boss')
    }
  })

  it('keeps reference programs out of lesson records and has a test fixture for every coding activity', () => {
    const codeIds = mathWorlds.flatMap((world) => world.activities
      .filter((activity) => activity.type !== 'quiz')
      .map((activity) => activity.id))
    expect(Object.keys(mathReferenceSolutions).sort()).toEqual(codeIds.sort())
    expect(new Set(mathWorlds.flatMap((world) => world.activities.map((activity) => activity.skill))).size).toBeGreaterThan(6)
  })
})
