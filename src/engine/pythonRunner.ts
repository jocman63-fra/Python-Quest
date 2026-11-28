import type { CodeValidationSpec } from '../content/worlds'
import type { RunResult } from './types'

export type { RunResult } from './types'

interface WorkerResponse {
  id: number
  result?: RunResult
  error?: string
}

let worker: Worker | undefined
let nextId = 1
const pending = new Map<number, { resolve: (result: RunResult) => void; reject: (error: Error) => void; timer: number }>()

function failWorker(instance: Worker, error: Error) {
  for (const request of pending.values()) {
    window.clearTimeout(request.timer)
    request.reject(error)
  }
  pending.clear()
  instance.terminate()
  if (worker === instance) worker = undefined
}

function createWorker() {
  const instance = new Worker(new URL('../workers/python.worker.ts', import.meta.url), { type: 'module' })
  instance.onmessage = (event: MessageEvent<WorkerResponse>) => {
    const request = pending.get(event.data.id)
    if (!request) return
    window.clearTimeout(request.timer)
    pending.delete(event.data.id)
    if (event.data.error) request.reject(new PythonRunnerError(event.data.error, 'engine'))
    else request.resolve(event.data.result ?? {
      state: 'python-error',
      passed: false,
      output: '',
      error: 'Le moteur Python a renvoyé une réponse vide.',
      failureType: 'engine',
    })
  }
  instance.onerror = () => {
    failWorker(instance, new PythonRunnerError('Le moteur Python a rencontré une erreur inattendue.', 'engine'))
  }
  return instance
}

export function runPython(code: string, input: string, validation: CodeValidationSpec, timeoutMs = 20000): Promise<RunResult> {
  const id = nextId++
  const instance = worker ?? (worker = createWorker())
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      failWorker(instance, new PythonRunnerError(`Temps maximal dépassé (${Math.round(timeoutMs / 1000)} s). Le moteur a été réinitialisé; vérifie ton code.`, 'timeout'))
    }, timeoutMs)
    pending.set(id, { resolve, reject, timer })
    instance.postMessage({ id, code, input, validation })
  })
}

export class PythonRunnerError extends Error {
  readonly failureType: 'timeout' | 'engine'

  constructor(message: string, failureType: 'timeout' | 'engine') {
    super(message)
    this.failureType = failureType
    this.name = 'PythonRunnerError'
  }
}
