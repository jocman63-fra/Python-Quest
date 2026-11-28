// @vitest-environment node

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { loadPyodide, type PyodideAPI } from 'pyodide'
import { executePythonActivity } from '../engine/execute'
import { worlds } from './worlds'
import { mathWorlds } from './mathWorlds'
import { referenceSolutions } from './reference-solutions.test-data'
import { mathReferenceSolutions } from './math-reference-solutions.test-data'
import type { CodeActivity, DebugActivity } from './worlds'

let pyodide: PyodideAPI

beforeAll(async () => {
  pyodide = await loadPyodide()
}, 60_000)

afterAll(() => {
  pyodide?.globals.destroy()
})

async function satisfies(activity: CodeActivity | DebugActivity, code: string): Promise<boolean> {
  const result = await executePythonActivity(pyodide, code, activity.stdin ?? '', activity.validation, `${activity.id}.py`)
  return result.passed
}

describe('programming activity contracts in the real Python runtime', () => {
  const programmingActivities = [...worlds, ...mathWorlds].flatMap((world) => world.activities
    .filter((activity): activity is CodeActivity | DebugActivity => activity.type !== 'quiz'))
  const allReferenceSolutions = { ...referenceSolutions, ...mathReferenceSolutions }

  it('requires every starter to fail, every reference answer to pass, and every example to stay distinct', async () => {
    expect(programmingActivities).toHaveLength(93)
    expect(Object.keys(allReferenceSolutions)).toHaveLength(programmingActivities.length)

    for (const activity of programmingActivities) {
      const fixture = allReferenceSolutions[activity.id]
      expect(fixture, `${activity.id} reference fixture`).toBeDefined()
      expect(await satisfies(activity, activity.starter), `${activity.id} starter must not pass`).toBe(false)
      expect(await satisfies(activity, fixture.solution), `${activity.id} reference solution must pass`).toBe(true)
      if (activity.example) {
        expect(await satisfies(activity, activity.example), `${activity.id} example must not solve the activity`).toBe(false)
      }
      for (const [index, variant] of (fixture.variants ?? []).entries()) {
        expect(await satisfies(activity, variant), `${activity.id} accepted variant ${index + 1}`).toBe(true)
      }
    }
  }, 120_000)

  it('provides multiple valid implementations for each boss', async () => {
    const bosses = programmingActivities.filter((activity) => activity.type === 'code' && activity.level === 'boss')
    expect(bosses).toHaveLength(13)
    for (const boss of bosses) {
      const fixture = allReferenceSolutions[boss.id]
      expect(fixture.variants?.length, `${boss.id} must accept alternate implementations`).toBeGreaterThan(0)
      for (const variant of fixture.variants ?? []) {
        expect(await satisfies(boss, variant), `${boss.id} alternate implementation`).toBe(true)
      }
    }
  }, 120_000)

  it('rejects extra output on the first mission even when the requested message appears', async () => {
    const firstMission = worlds[0].activities[0]
    if (firstMission.type === 'quiz') throw new Error('Expected the first activity to be a coding mission.')
    expect(await satisfies(firstMission, 'print("Bonjour PIX")\nprint("texte en trop")')).toBe(false)
  })

  it('keeps test output out of the learner terminal', async () => {
    const firstMission = worlds[0].activities[0]
    if (firstMission.type === 'quiz') throw new Error('Expected the first activity to be a coding mission.')
    const result = await executePythonActivity(pyodide, 'print("Bonjour PIX")', '', {
      ...firstMission.validation,
      checks: "import sys\nprint('sortie stdout cachée')\nprint('sortie stderr cachée', file=sys.stderr)\nassert True",
    })
    expect(result.passed).toBe(true)
    expect(result.output).toBe('Bonjour PIX')
    expect(result.output).not.toContain('sortie stdout cachée')
    expect(result.output).not.toContain('sortie stderr cachée')
  })
})
