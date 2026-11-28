// @vitest-environment node

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { loadPyodide, type PyodideAPI } from 'pyodide'
import { executePythonActivity } from '../engine/execute'
import { allCoursePages, courseForSkill, coursePages, courseSheets, courseSheetsForWorld, courseSheetForLegacyId, skillLessons } from './courses'
import { worlds } from './worlds'
import { mathWorlds } from './mathWorlds'

let pyodide: PyodideAPI

beforeAll(async () => {
  pyodide = await loadPyodide()
}, 60_000)

afterAll(() => {
  pyodide?.globals.destroy()
})

describe('PIX learning courses', () => {
  it('provides a chapter course for all thirteen worlds and covers every activity skill', () => {
    const allWorlds = [...worlds, ...mathWorlds]
    const coveredWorlds = new Set(coursePages.map((course) => course.worldId))
    const coveredSkills = new Set(skillLessons.map((lesson) => lesson.skill))
    const activitySkills = new Set(allWorlds.flatMap((world) => world.activities.map((activity) => activity.skill)))
    expect(coursePages).toHaveLength(13)
    expect(allCoursePages).toHaveLength(26)
    expect(coveredWorlds).toEqual(new Set(allWorlds.map((world) => world.id)))
    expect([...activitySkills].filter((skill) => !coveredSkills.has(skill))).toEqual([])
  })

  it('includes a complete short lesson, independent runnable example, and self-check on every page', async () => {
    const emptyValidation = { kind: 'code' as const, mode: 'behavior' as const, checks: 'pass' }
    for (const page of allCoursePages) {
      expect(page.goal, page.id).toBeTruthy()
      expect(page.concept, page.id).toBeTruthy()
      expect(page.syntax, page.id).toBeTruthy()
      expect(page.commonMistake, page.id).toBeTruthy()
      expect(page.takeaway, page.id).toBeTruthy()
      expect(page.check.answer, page.id).toBeGreaterThanOrEqual(0)
      expect(page.check.answer, page.id).toBeLessThan(page.check.choices.length)
      const example = await executePythonActivity(pyodide, page.exampleCode, '', emptyValidation, `${page.id}-example.py`)
      expect(example.state, `${page.id} runnable example`).toBe('passed')
    }
  }, 120_000)

  it('covers all thirteen worlds with distinct, usable atomic course sheets', async () => {
    const allWorlds = [...worlds, ...mathWorlds]
    const worldIds = new Set(allWorlds.map((world) => world.id))
    const activitySkills = new Set(allWorlds.flatMap((world) => world.activities.map((activity) => activity.skill)))
    expect(courseSheets).toHaveLength(106)
    expect(new Set(courseSheets.map((sheet) => sheet.id)).size).toBe(courseSheets.length)
    expect(courseSheets.map((sheet) => sheet.skill).every((skill) => activitySkills.has(skill))).toBe(true)
    expect([...activitySkills].filter((skill) => !courseForSkill(skill))).toEqual([])

    for (const sheet of courseSheets) {
      expect(worldIds.has(sheet.worldId), sheet.id).toBe(true)
      expect(sheet.purpose, sheet.id).toBeTruthy()
      expect(sheet.concept, sheet.id).toBeTruthy()
      expect(sheet.syntax, sheet.id).toBeTruthy()
      expect(sheet.exampleCode, sheet.id).toBeTruthy()
      expect(sheet.explanation, sheet.id).toBeTruthy()
      expect(sheet.commonMistake, sheet.id).toBeTruthy()
      expect(sheet.takeaway, sheet.id).toBeTruthy()
      expect(sheet.estimatedMinutes, sheet.id).toBeGreaterThan(0)
      expect(sheet.check.choices.length, sheet.id).toBeGreaterThanOrEqual(2)
      expect(sheet.check.answer, sheet.id).toBeGreaterThanOrEqual(0)
      expect(sheet.check.answer, sheet.id).toBeLessThan(sheet.check.choices.length)
    }

    for (const world of allWorlds) {
      expect(courseSheetsForWorld(world.id).length, world.id).toBeGreaterThanOrEqual(4)
      expect(courseSheetForLegacyId(skillLessons.find((lesson) => lesson.worldId === world.id)?.id ?? '')?.worldId).toBe(world.id)
    }

    const runnable = { kind: 'code' as const, mode: 'behavior' as const, checks: 'pass' }
    for (const sheet of courseSheets) {
      const example = await executePythonActivity(pyodide, sheet.exampleCode, '', runnable, `${sheet.id}-example.py`)
      expect(example.state, `${sheet.id} example must execute`).toBe('passed')
    }
  }, 120_000)

  it('keeps every chapter example from directly solving an activity in its own world', async () => {
    const emptyValidation = { kind: 'code' as const, mode: 'behavior' as const, checks: 'pass' }
    for (const page of coursePages) {
      const world = [...worlds, ...mathWorlds].find((candidate) => candidate.id === page.worldId)
      if (!world) throw new Error(`Missing world for course ${page.id}`)
      for (const activity of world.activities) {
        if (activity.type === 'quiz') continue
        const result = await executePythonActivity(pyodide, page.exampleCode, activity.stdin ?? '', activity.validation, `${page.id}-against-${activity.id}.py`)
        expect(result.passed, `${page.id} example must not solve ${activity.id}`).toBe(false)
      }
      const independentlyRuns = await executePythonActivity(pyodide, page.exampleCode, '', emptyValidation, `${page.id}-independent.py`)
      expect(independentlyRuns.passed, `${page.id} example still runs on its own`).toBe(true)
    }
  }, 120_000)

  it('keeps every atomic course example from directly solving a mission in its world', async () => {
    for (const sheet of courseSheets) {
      const world = [...worlds, ...mathWorlds].find((candidate) => candidate.id === sheet.worldId)
      if (!world) throw new Error(`Missing world for course sheet ${sheet.id}`)
      for (const activity of world.activities) {
        if (activity.type === 'quiz') continue
        const result = await executePythonActivity(pyodide, sheet.exampleCode, activity.stdin ?? '', activity.validation, `${sheet.id}-against-${activity.id}.py`)
        expect(result.passed, `${sheet.id} example must not solve ${activity.id}`).toBe(false)
      }
    }
  }, 120_000)
})
