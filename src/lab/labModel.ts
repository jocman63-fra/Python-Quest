export const VARIABLE_LAB_ID = 'pix-variables'
export const VARIABLE_LAB_REVIEW_DELAY_MS = 24 * 60 * 60 * 1000

export const VARIABLE_LAB_STEPS = [
  'discover',
  'transfer',
  'understand',
  'overwrite',
  'partial',
  'autonomous',
] as const
export const VARIABLE_LAB_LEGACY_STEPS = ['assemble'] as const

export type VariableLabStep = (typeof VARIABLE_LAB_STEPS)[number]
export type VariableLabLegacyStep = (typeof VARIABLE_LAB_LEGACY_STEPS)[number]
export type VariableLabAttemptStep = VariableLabStep | VariableLabLegacyStep | 'consolidation'
export type VariableLabMastery =
  | 'discovered'
  | 'recognized'
  | 'assembled'
  | 'understood'
  | 'transferred'
  | 'autonomous'
  | 'consolidated'

export type VariableLabError =
  | 'variable-name-confusion'
  | 'assignment-symbol-confusion'
  | 'value-confusion'
  | 'order-confusion'
  | 'overwrite-confusion'
  | 'invalid-variable-name'
  | 'assignment-vs-comparison'
  | 'variable-used-before-assignment'
  | 'text-python-transfer-failure'

export type VariableLabBlockFamily =
  | 'variable'
  | 'value'
  | 'assignment'
  | 'comparison'
  | 'action'
  | 'operator'
  | 'structure'
  | 'punctuation'

export interface VariableLabBlock {
  id: string
  family: VariableLabBlockFamily
  label: string
  code: string
  opensBlock?: boolean
  slotIndex?: 0 | 1 | 2
}

export interface VariableLabProgramRow {
  id: string
  tokens: VariableLabBlock[]
  indentLevel: number
  parentId?: string
  children?: VariableLabProgramRow[]
}

export interface VariableLabStepRecord {
  attempts: number
  activeMs: number
  blocksUsed: string[]
  conceptualErrors: Partial<Record<VariableLabError, number>>
  hintsUsed: number
  succeeded: boolean
  autonomous: boolean
  succeededAt?: number
  contextId?: string
}

export interface VariableLabConsolidation {
  dueAt: number
  variantId: string
  attempts: number
  succeededAt?: number
}

export interface VariableLabProgress {
  journeyVersion: 2
  currentStep: VariableLabStep
  completedSteps: VariableLabStep[]
  steps: Partial<Record<VariableLabAttemptStep, VariableLabStepRecord>>
  consolidation?: VariableLabConsolidation
}

export interface VariableLabAttempt {
  passed: boolean
  activeMs?: number
  blocksUsed?: string[]
  error?: VariableLabError
  hintsUsed?: number
  autonomous?: boolean
  contextId?: string
}

export const VARIABLE_LAB_VARIANTS = [
  { id: 'energy', name: 'energie', value: '100', type: 'int' },
  { id: 'fuel', name: 'carburant', value: '60', type: 'int' },
  { id: 'level', name: 'niveau', value: '3', type: 'int' },
  { id: 'batteries', name: 'batteries', value: '4', type: 'int' },
  { id: 'message', name: 'message', value: '"Prêt"', type: 'str' },
  { id: 'tools-review', name: 'outils', value: '5', type: 'int' },
] as const

export const PYTHON_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
])

let nextProgramRowId = 1

export function createVariableLabProgress(): VariableLabProgress {
  return {
    journeyVersion: 2,
    currentStep: 'discover',
    completedSteps: [],
    steps: {},
  }
}

export function generatePython(blocks: readonly { code: string }[]): string {
  return blocks.reduce((code, block, index) => {
    if (index === 0) return block.code
    const previous = blocks[index - 1]
    const needsSpace = block.code !== '('
      && block.code !== ')'
      && block.code !== ','
      && previous.code !== '('
      && previous.code !== '.'
    return `${code}${needsSpace ? ' ' : ''}${block.code}`
  }, '')
}

export function createProgramRow(
  tokens: VariableLabBlock[] = [],
  options: { indentLevel?: number; parentId?: string; children?: VariableLabProgramRow[] } = {},
): VariableLabProgramRow {
  return {
    id: `program-row-${nextProgramRowId++}`,
    tokens: [...tokens],
    indentLevel: Math.max(0, Math.floor(options.indentLevel ?? 0)),
    parentId: options.parentId,
    children: options.children ? [...options.children] : undefined,
  }
}

export function insertProgramRow(
  rows: VariableLabProgramRow[],
  index: number,
  row = createProgramRow(),
): VariableLabProgramRow[] {
  const insertionIndex = Math.max(0, Math.min(rows.length, Math.floor(index)))
  return [...rows.slice(0, insertionIndex), row, ...rows.slice(insertionIndex)]
}

export function removeProgramRow(
  rows: VariableLabProgramRow[],
  rowId: string,
): VariableLabProgramRow[] {
  return rows.filter((row) => row.id !== rowId)
}

export function moveProgramRow(
  rows: VariableLabProgramRow[],
  rowId: string,
  direction: -1 | 1,
): VariableLabProgramRow[] {
  const sourceIndex = rows.findIndex((row) => row.id === rowId)
  const targetIndex = sourceIndex + direction
  if (sourceIndex < 0 || targetIndex < 0 || targetIndex >= rows.length) return rows
  const next = [...rows]
  const [row] = next.splice(sourceIndex, 1)
  next.splice(targetIndex, 0, row)
  return next
}

export function generateProgramPython(rows: VariableLabProgramRow[]): string {
  const renderedRows = rows.flatMap((row) => renderProgramRow(row))
  return renderedRows.join('\n')
}

function renderProgramRow(row: VariableLabProgramRow): string[] {
  const indent = '    '.repeat(Math.max(0, Math.floor(row.indentLevel)))
  const tokens = row.tokens.some((token) => token.slotIndex !== undefined)
    ? [...row.tokens].sort((left, right) => (left.slotIndex ?? 3) - (right.slotIndex ?? 3))
    : row.tokens
  return [
    `${indent}${generatePython(tokens)}`,
    ...(row.children ?? []).flatMap((child) => renderProgramRow(child)),
  ]
}

export function createVariableBlock(name: string): VariableLabBlock {
  return { id: `variable-${name}`, family: 'variable', label: `NOM · ${name}`, code: name }
}

export function createAssignmentBlock(): VariableLabBlock {
  return { id: 'assignment-equals', family: 'assignment', label: 'DONNER · =', code: '=' }
}

export function createValueBlock(code: string): VariableLabBlock {
  return { id: `value-${code}`, family: 'value', label: `CONTENU · ${code}`, code }
}

export function createActionBlock(name: string): VariableLabBlock {
  return {
    id: `action-print-${name}`,
    family: 'action',
    label: `ACTION · afficher ${name}`,
    code: `print(${name})`,
  }
}

export function createPrintFunctionBlock(): VariableLabBlock {
  return { id: 'action-print-function', family: 'action', label: 'ACTION · print', code: 'print' }
}

export function createOperatorBlock(code: '+' | '-'): VariableLabBlock {
  return { id: `operator-${code}`, family: 'operator', label: `OPÉRATEUR · ${code}`, code }
}

export function createPunctuationBlock(code: '(' | ')'): VariableLabBlock {
  return { id: `punctuation-${code === '(' ? 'open' : 'close'}`, family: 'punctuation', label: `PARENTHÈSE · ${code}`, code }
}

export function isValidPythonVariableName(name: string): boolean {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) && !PYTHON_KEYWORDS.has(name)
}

export function getVariableLabMastery(progress: VariableLabProgress): VariableLabMastery {
  if (progress.steps.consolidation?.succeeded) return 'consolidated'
  if (progress.completedSteps.includes('autonomous')) return 'autonomous'
  if (progress.completedSteps.includes('partial') && progress.completedSteps.includes('transfer')) {
    return 'transferred'
  }
  if (progress.completedSteps.includes('understand')) {
    return 'understood'
  }
  if (progress.completedSteps.includes('discover')) return 'assembled'
  if (progress.steps.discover?.succeeded) return 'recognized'
  return 'discovered'
}

export function getNextVariableLabStep(
  completedSteps: readonly VariableLabStep[],
): VariableLabStep {
  return VARIABLE_LAB_STEPS.find((step) => !completedSteps.includes(step))
    ?? VARIABLE_LAB_STEPS[VARIABLE_LAB_STEPS.length - 1]
}

export function isVariableLabStepUnlocked(
  progress: VariableLabProgress,
  step: VariableLabStep,
): boolean {
  const index = VARIABLE_LAB_STEPS.indexOf(step)
  return index === 0 || progress.completedSteps.includes(VARIABLE_LAB_STEPS[index - 1])
}

export function isVariableLabConsolidationDue(
  progress: VariableLabProgress,
  now = Date.now(),
): boolean {
  const review = progress.consolidation
  return Boolean(
    review
    && progress.completedSteps.includes('autonomous')
    && !progress.steps.consolidation?.succeeded
    && review.dueAt <= now,
  )
}

export function recordVariableLabHint(
  progress: VariableLabProgress,
  step: VariableLabStep,
): VariableLabProgress {
  if (!isVariableLabStepUnlocked(progress, step)) return progress
  const previous = progress.steps[step] ?? {
    attempts: 0,
    activeMs: 0,
    blocksUsed: [],
    conceptualErrors: {},
    hintsUsed: 0,
    succeeded: false,
    autonomous: false,
  }
  return {
    ...progress,
    steps: {
      ...progress.steps,
      [step]: { ...previous, hintsUsed: previous.hintsUsed + 1 },
    },
  }
}

export function recordVariableLabActiveTime(
  progress: VariableLabProgress,
  step: VariableLabStep,
  activeMs: number,
): VariableLabProgress {
  if (!isVariableLabStepUnlocked(progress, step) || activeMs <= 0) return progress
  const previous = progress.steps[step] ?? {
    attempts: 0,
    activeMs: 0,
    blocksUsed: [],
    conceptualErrors: {},
    hintsUsed: 0,
    succeeded: false,
    autonomous: false,
  }
  return {
    ...progress,
    steps: {
      ...progress.steps,
      [step]: { ...previous, activeMs: previous.activeMs + Math.round(activeMs) },
    },
  }
}

export function recordVariableLabAttempt(
  progress: VariableLabProgress,
  step: VariableLabAttemptStep,
  attempt: VariableLabAttempt,
  now = Date.now(),
): VariableLabProgress {
  if (step === 'consolidation') {
    if (!isVariableLabConsolidationDue(progress, now)) return progress
  } else if (step !== 'assemble' && !isVariableLabStepUnlocked(progress, step)) {
    return progress
  }

  const previous = progress.steps[step] ?? {
    attempts: 0,
    activeMs: 0,
    blocksUsed: [],
    conceptualErrors: {},
    hintsUsed: 0,
    succeeded: false,
    autonomous: false,
  }
  const conceptualErrors = { ...previous.conceptualErrors }
  if (attempt.error) conceptualErrors[attempt.error] = (conceptualErrors[attempt.error] ?? 0) + 1
  const record: VariableLabStepRecord = {
    attempts: previous.attempts + 1,
    activeMs: previous.activeMs + Math.max(0, attempt.activeMs ?? 0),
    blocksUsed: [...new Set([...previous.blocksUsed, ...(attempt.blocksUsed ?? [])])],
    conceptualErrors,
    hintsUsed: previous.hintsUsed + Math.max(0, attempt.hintsUsed ?? 0),
    succeeded: previous.succeeded || attempt.passed,
    autonomous: previous.autonomous || Boolean(attempt.autonomous && attempt.passed),
    succeededAt: attempt.passed ? now : previous.succeededAt,
    contextId: attempt.contextId ?? previous.contextId,
  }
  const steps = { ...progress.steps, [step]: record }

  if (step === 'consolidation' || step === 'assemble') {
    return { ...progress, steps }
  }

  if (!attempt.passed) return { ...progress, steps }

  const completedSteps = progress.completedSteps.includes(step)
    ? progress.completedSteps
    : [...progress.completedSteps, step]
  const nextStep = getNextVariableLabStep(completedSteps)
  const consolidation = step === 'autonomous'
    ? progress.consolidation ?? {
        dueAt: now + VARIABLE_LAB_REVIEW_DELAY_MS,
        variantId: 'tools-review',
        attempts: 0,
      }
    : progress.consolidation

  return {
    journeyVersion: progress.journeyVersion,
    currentStep: step === 'discover' ? 'discover' : nextStep,
    completedSteps,
    steps,
    consolidation,
  }
}
