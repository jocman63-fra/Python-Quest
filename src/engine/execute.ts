import type { PyodideAPI } from 'pyodide'
import type { CodeValidationSpec } from '../content/worlds'
import type { LabPythonResult, RunResult } from './types'

const pythonKeywords = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class',
  'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
  'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return',
  'try', 'while', 'with', 'yield',
])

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

export async function executePythonLab(
  pyodide: PyodideAPI,
  code: string,
  inspectVariable: string,
): Promise<LabPythonResult> {
  const missingVariable: LabPythonResult['variable'] = { exists: false, type: null, repr: null }
  if (!isSimplePythonIdentifier(inspectVariable)) {
    return {
      state: 'engine-error',
      output: '',
      error: 'Invalid Python variable name.',
      variable: missingVariable,
    }
  }

  const namespace = pyodide.runPython('dict()')
  let stdout = ''
  let stderr = ''
  let state: LabPythonResult['state'] = 'success'
  let error: string | undefined
  let variable: LabPythonResult['variable'] = missingVariable
  pyodide.setStdout({ batched: (text) => { stdout += `${text}\n` } })
  pyodide.setStderr({ batched: (text) => { stderr += `${text}\n` } })

  try {
    try {
      await pyodide.runPythonAsync(code, { globals: namespace, filename: 'lab.py' })
    } catch (executionError) {
      state = 'python-error'
      error = formatPythonError(executionError)
    }

    pyodide.setStdout({ batched: () => undefined })
    pyodide.setStderr({ batched: () => undefined })

    try {
      if (namespace.has(inspectVariable)) {
        variable = { exists: true, type: null, repr: null }
        const inspectionNamespace = pyodide.runPython('dict()')
        try {
          inspectionNamespace.set('learner_namespace', namespace)
          inspectionNamespace.set('inspect_name', inspectVariable)
          pyodide.runPython(
            'inspected_value = learner_namespace[inspect_name]\ninspected_type = type(inspected_value).__name__\ninspected_repr = repr(inspected_value)',
            { globals: inspectionNamespace },
          )
          variable = {
            exists: true,
            type: inspectionNamespace.get('inspected_type') as string,
            repr: inspectionNamespace.get('inspected_repr') as string,
          }
        } finally {
          inspectionNamespace.destroy()
        }
      }
    } catch (inspectionError) {
      state = 'python-error'
      error ??= formatPythonError(inspectionError)
    }

    return { state, output: combineOutput(stdout, stderr), error, variable }
  } finally {
    pyodide.setStdout({ batched: () => undefined })
    pyodide.setStderr({ batched: () => undefined })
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

function isSimplePythonIdentifier(value: string): boolean {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(value) && !pythonKeywords.has(value)
}
