// @vitest-environment node

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { loadPyodide, type PyodideAPI } from 'pyodide'
import { executePythonLab } from './execute'
import { variableLabExercises } from '../lab/variableLabExercises'

let pyodide: PyodideAPI

beforeAll(async () => {
  pyodide = await loadPyodide()
}, 60_000)

afterAll(() => {
  pyodide?.globals.destroy()
})

describe('PIX Variables Lab execution in the real Python runtime', () => {
  for (const exercise of variableLabExercises) {
    it(`executes mission ${exercise.number} solution with real Pyodide`, async () => {
      expect(exercise.solution.python.trim()).not.toBe('')

      for (const variable of exercise.solution.expectedVariables) {
        const result = await executePythonLab(pyodide, exercise.solution.python, variable.name)
        expect(result.state, exercise.title).toBe('success')
        expect(result.variable).toEqual({
          exists: true,
          type: variable.type,
          repr: variable.repr,
        })
        expect(result.output.trim(), exercise.title).toBe(exercise.solution.consoleOutput ?? '')
      }
    })
  }

  it('reports the value, Python type, repr, and learner output', async () => {
    const result = await executePythonLab(pyodide, 'score = 42\nprint("score assigned")', 'score')

    expect(result).toEqual({
      state: 'success',
      output: 'score assigned',
      variable: { exists: true, type: 'int', repr: '42' },
    })
  })

  it('inspects strings and the final value after reassignment', async () => {
    const stringResult = await executePythonLab(pyodide, 'message = "Bonjour PIX"', 'message')
    const overwrittenResult = await executePythonLab(pyodide, 'answer = 1\nanswer = "two"', 'answer')

    expect(stringResult.variable).toEqual({ exists: true, type: 'str', repr: "'Bonjour PIX'" })
    expect(overwrittenResult.variable).toEqual({ exists: true, type: 'str', repr: "'two'" })
  })

  it('reports an unassigned inspected name when code only compares values', async () => {
    const result = await executePythonLab(pyodide, '1 == 1', 'answer')

    expect(result).toEqual({
      state: 'success',
      output: '',
      variable: { exists: false, type: null, repr: null },
    })
  })

  it('reports an incorrect instruction order and allows a corrected program', async () => {
    const incorrect = await executePythonLab(pyodide, 'print(energie)\nenergie = 80', 'energie')
    const corrected = await executePythonLab(pyodide, 'energie = 80\nprint(energie)', 'energie')

    expect(incorrect.state).toBe('python-error')
    expect(incorrect.error).toContain('NameError')
    expect(corrected).toMatchObject({
      state: 'success',
      output: '80',
      variable: { exists: true, type: 'int', repr: '80' },
    })
  })

  it('reports Python syntax failures and rejects invalid variable names without executing code', async () => {
    const syntaxResult = await executePythonLab(pyodide, 'value =', 'value')
    const invalidNameResult = await executePythonLab(pyodide, 'print("must not run")', 'value); print("injected")')
    const keywordResult = await executePythonLab(pyodide, 'print("must not run")', 'class')

    expect(syntaxResult.state).toBe('python-error')
    expect(syntaxResult.error).toContain('SyntaxError')
    expect(invalidNameResult).toEqual({
      state: 'engine-error',
      output: '',
      error: 'Invalid Python variable name.',
      variable: { exists: false, type: null, repr: null },
    })
    expect(keywordResult.state).toBe('engine-error')
    expect(keywordResult.output).toBe('')
  })

  it('uses a fresh namespace for each lab execution', async () => {
    await executePythonLab(pyodide, 'secret = "first run"', 'secret')
    const result = await executePythonLab(pyodide, 'print("second run")', 'secret')

    expect(result.output).toBe('second run')
    expect(result.variable).toEqual({ exists: false, type: null, repr: null })
  })
})
