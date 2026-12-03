/// <reference lib="webworker" />

import { loadPyodide, type PyodideAPI } from 'pyodide'
import { executePythonActivity, executePythonLab } from '../engine/execute'
import type { CodeValidationSpec } from '../content/worlds'

type RunRequest = {
  id: number
  mode: 'activity'
  code: string
  input: string
  validation: CodeValidationSpec
} | {
  id: number
  mode: 'lab'
  code: string
  inspectVariable: string
}

const scope = self as DedicatedWorkerGlobalScope
let runtime: Promise<PyodideAPI> | undefined

scope.onmessage = async (event: MessageEvent<RunRequest>) => {
  const request = event.data
  const { id, code } = request
  const indexURL = new URL(
    'pyodide/',
    new URL(import.meta.env.BASE_URL, scope.location.origin),
  ).href
  runtime ??= loadPyodide({ indexURL })
  let pyodide: PyodideAPI
  try {
    pyodide = await runtime
  } catch (error) {
    runtime = undefined
    scope.postMessage({
      id,
      result: request.mode === 'lab' ? {
        state: 'engine-error',
        output: '',
        error: error instanceof Error ? error.message : String(error),
        variable: { exists: false, type: null, repr: null },
      } : {
        passed: false,
        state: 'python-error',
        output: '',
        error: error instanceof Error ? error.message : String(error),
        failureType: 'engine',
      },
    })
    return
  }

  try {
    const result = request.mode === 'lab'
      ? await executePythonLab(pyodide, code, request.inspectVariable)
      : await executePythonActivity(pyodide, code, request.input, request.validation)
    scope.postMessage({ id, result })
  } catch (error) {
    scope.postMessage({
      id,
      result: request.mode === 'lab' ? {
        state: 'engine-error',
        output: '',
        error: error instanceof Error ? error.message : String(error),
        variable: { exists: false, type: null, repr: null },
      } : {
        state: 'python-error',
        passed: false,
        output: '',
        error: error instanceof Error ? error.message : String(error),
        failureType: 'code',
      },
    })
  }
}
