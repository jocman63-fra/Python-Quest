export type RunState = 'passed' | 'needs-review' | 'python-error'

export interface RunResult {
  state: RunState
  passed: boolean
  output: string
  error?: string
  message?: string
  failureType?: 'code' | 'timeout' | 'engine'
}

export interface LabPythonResult {
  state: 'success' | 'python-error' | 'timeout' | 'engine-error'
  output: string
  error?: string
  variable: {
    exists: boolean
    type: string | null
    repr: string | null
  }
}
