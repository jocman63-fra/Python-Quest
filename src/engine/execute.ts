import type { PyodideAPI } from 'pyodide'
import type { CodeValidationSpec } from '../content/worlds'
import type { RunResult } from './types'

export async function executePythonActivity(
  pyodide: PyodideAPI,
  code: string,
  input: string,
  validation: CodeValidationSpec,
  filename = 'mission.py',
): Promise<RunResult> {
  const namespace = pyodide.runPython('dict()')
  const inputLines = input.split(/\r?\n/)
  let stdout = ''
  let stderr = ''
  pyodide.setStdout({ batched: (text) => { stdout += `${text}\n` } })
  pyodide.setStderr({ batched: (text) => { stderr += `${text}\n` } })
  pyodide.setStdin({ stdin: () => inputLines.shift() ?? null, autoEOF: true })

  try {
    try {
      await pyodide.runPythonAsync(code, { globals: namespace, filename })
    } catch (error) {
      return {
        state: 'python-error',
        passed: false,
        output: combineOutput(stdout, stderr),
        error: formatPythonError(error),
        failureType: 'code',
      }
    }

    pyodide.setStdout({ batched: () => undefined })
    pyodide.setStderr({ batched: () => undefined })
    try {
      await pyodide.runPythonAsync(validation.checks, { globals: namespace, filename: 'mission_checks.py' })
    } catch (error) {
      const diagnostic = formatPythonError(error)
      return {
        state: 'needs-review',
        passed: false,
        output: combineOutput(stdout, stderr),
        error: diagnostic.startsWith('AssertionError') ? undefined : diagnostic,
        message: 'Le programme s’exécute, mais la mission n’est pas encore validée.',
        failureType: 'code',
      }
    }

    const actualStdout = normalizeOutput(stdout)
    if (validation.stdout && !matchesOutput(actualStdout, validation.stdout.expected, validation.stdout.match)) {
      return {
        state: 'needs-review',
        passed: false,
        output: combineOutput(stdout, stderr),
        message: 'Le programme s’exécute, mais son affichage ne correspond pas encore à la mission.',
        failureType: 'code',
      }
    }

    return { state: 'passed', passed: true, output: combineOutput(stdout, stderr) }
  } finally {
    namespace.destroy()
  }
}

export function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, '\n').replace(/\n$/, '')
}

function matchesOutput(actual: string, expected: string, match: 'contains' | 'exact'): boolean {
  return match === 'exact' ? actual === expected : actual.includes(expected)
}

function combineOutput(stdout: string, stderr: string): string {
  return [normalizeOutput(stdout), normalizeOutput(stderr)].filter(Boolean).join('\n')
}

function formatPythonError(error: unknown): string {
  const text = error instanceof Error ? error.message : String(error)
  const exception = text.match(/(?:^|\n)([A-Za-z_][A-Za-z_0-9]*(?:Error|Exception))(?::[ \t]*([^\r\n]*))?/)
  return exception ? `${exception[1]}${exception[2] ? `: ${exception[2]}` : ''}` : text.split(/\r?\n/).at(-1) ?? text
}
