/// <reference lib="webworker" />

import { loadPyodide, type PyodideAPI } from 'pyodide'
import { executePythonActivity } from '../engine/execute'
import type { CodeValidationSpec } from '../content/worlds'

interface RunRequest {
  id: number
  code: string
  input: string
  validation: CodeValidationSpec
}

const scope = self as DedicatedWorkerGlobalScope
let runtime: Promise<PyodideAPI> | undefined

scope.onmessage = async (event: MessageEvent<RunRequest>) => {
  const { id, code, input, validation } = event.data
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
      result: {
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
    const result = await executePythonActivity(pyodide, code, input, validation)
    scope.postMessage({ id, result })
  } catch (error) {
    scope.postMessage({
      id,
      result: {
        state: 'python-error',
        passed: false,
        output: '',
        error: error instanceof Error ? error.message : String(error),
        failureType: 'code',
      },
    })
  }
}
