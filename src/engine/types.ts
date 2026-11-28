export type RunState = 'passed' | 'needs-review' | 'python-error'

export interface RunResult {
  state: RunState
  passed: boolean
  output: string
  error?: string
  message?: string
  failureType?: 'code' | 'timeout' | 'engine'
}
