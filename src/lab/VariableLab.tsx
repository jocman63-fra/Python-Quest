import { useEffect, useRef, useState } from 'react'
import { runPythonLab } from '../engine/pythonRunner'
import { BlockBuilder } from './BlockBuilder'
import { variableLabEditorial } from './labEditorial'
import { PixelMemory, type PixelMemoryValue } from './PixelMemory'
import {
  VARIABLE_LAB_STEPS,
  createProgramRow,
  generatePython,
  generateProgramPython,
  isVariableLabConsolidationDue,
  isVariableLabStepUnlocked,
  isValidPythonVariableName,
  recordVariableLabActiveTime,
  recordVariableLabAttempt,
  recordVariableLabHint,
  type VariableLabAttemptStep,
  type VariableLabError,
  type VariableLabProgress,
  type VariableLabProgramRow,
  type VariableLabStep,
} from './labModel'
import { variableLabExercisesByStep } from './variableLabExercises'
import './variableLab.css'

interface VariableLabProps {
  progress: VariableLabProgress
  onProgressChange: (progress: VariableLabProgress) => void
  onClose: () => void
  onContinue: () => void
  onOpenCourse?: () => void
  onOpenSettings?: (trigger: HTMLButtonElement) => void
  settingsOpen?: boolean
}

type Feedback = { tone: 'success' | 'error' | 'info'; text: string }
function monotonicNow() {
  return performance.now()
}

type ProgramLineTrace = {
  rowId: string
  lineNumber: number
  code: string
  readValue?: string
  beforeValue: string
  afterValue: string
  output: string
  error?: string
}

const feedbackByError: Record<VariableLabError, string> = {
  'variable-name-confusion': 'energie est le nom. La valeur se place à sa droite.',
  'assignment-symbol-confusion': '= donne une valeur au nom.',
  'value-confusion': 'energie est le nom ; 100 est le contenu mémorisé.',
  'order-confusion': 'Place le nom à gauche de =, puis la valeur à droite.',
  'overwrite-confusion': 'La valeur donnée ensuite remplace la précédente.',
  'invalid-variable-name': 'Un nom simple ne contient pas d’espace, ne commence pas par un chiffre et ne se met pas entre guillemets.',
  'assignment-vs-comparison': '= donne une valeur ; == compare et ne crée pas le nom.',
  'variable-used-before-assignment': 'print(energie) essaie d’utiliser energie avant que la variable ait reçu une valeur.',
  'text-python-transfer-failure': 'Relis le nom, le signe = et la valeur, puis essaie le programme dans Python.',
}

function initialProgramForStep(step: VariableLabStep): VariableLabProgramRow[] {
  return variableLabExercisesByStep[step].initial.visualLines
    .map((tokens) => createProgramRow([...tokens]))
}

function initialMemory(
  progress: VariableLabProgress,
  step: VariableLabStep = progress.currentStep,
): PixelMemoryValue[] {
  if (!progress.completedSteps.includes(step)) return []
  const exercise = variableLabExercisesByStep[step]
  return exercise.solution.expectedVariables.map((variable) => ({
    name: variable.name,
    value: variable.repr,
    type: variable.type,
    previousValue: variable.previousValue,
  }))
}

function errorForPythonResult(
  code: string,
  result: Awaited<ReturnType<typeof runPythonLab>>,
  variableName: string,
  expectedValue: string,
): VariableLabError | undefined {
  if (result.state !== 'success') {
    if (/\b[A-Za-z_]\w*\s*==/.test(code)) return 'assignment-vs-comparison'
    if (/\b\d+[A-Za-z_]\w*\s*=|["'][A-Za-z_]\w*["']\s*=/.test(code)) {
      return 'invalid-variable-name'
    }
    if (result.error?.toLowerCase().includes('literal')) return 'order-confusion'
    return 'text-python-transfer-failure'
  }
  if (!result.variable.exists) {
    return /\b[A-Za-z_]\w*\s*==/.test(code)
      ? 'assignment-vs-comparison'
      : 'variable-name-confusion'
  }
  if (
    result.variable.type !== 'int'
    || result.variable.repr !== expectedValue
  ) return 'value-confusion'
  if (!isValidPythonVariableName(variableName)) return 'invalid-variable-name'
  return undefined
}

function exerciseErrorFeedback(step: VariableLabStep, error: VariableLabError): string {
  const exercise = variableLabExercisesByStep[step]
  return exercise.solution.commonErrors.find((entry) => entry.errorCode === error)?.feedback
    ?? `${feedbackByError[error]} ${exercise.feedback.error}`
}

export function VariableLab({
  progress,
  onProgressChange,
  onClose,
  onContinue,
  onOpenCourse,
  onOpenSettings,
  settingsOpen = false,
}: VariableLabProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const activeElementRef = useRef<HTMLElement | null>(null)
  const requestIdRef = useRef(0)
  const onCloseRef = useRef(onClose)
  const settingsOpenRef = useRef(settingsOpen)
  const activeTimeFlushRef = useRef<() => void>(() => undefined)
  const activeSegmentRef = useRef<number | null>(null)
  const activeTotalRef = useRef(0)
  const activeReportedRef = useRef(0)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [programRows, setProgramRows] = useState<VariableLabProgramRow[]>(() => initialProgramForStep(progress.currentStep))
  const [memory, setMemory] = useState<PixelMemoryValue[]>(() => initialMemory(progress))
  const [nextProgramLine, setNextProgramLine] = useState(0)
  const [activeProgramRowId, setActiveProgramRowId] = useState<string>()
  const [programOutput, setProgramOutput] = useState('')
  const [programTraces, setProgramTraces] = useState<ProgramLineTrace[]>([])
  const [programExecutionComplete, setProgramExecutionComplete] = useState(false)
  const [valueInput, setValueInput] = useState('')
  const [nameInput, setNameInput] = useState('')
  const [pythonCode, setPythonCode] = useState('')
  const [reviewCode, setReviewCode] = useState('')
  const [runOutput, setRunOutput] = useState('')
  const [runPending, setRunPending] = useState(false)

  const currentStep = progress.currentStep
  const currentStepIndex = VARIABLE_LAB_STEPS.indexOf(currentStep)
  const isFirstMission = currentStep === 'discover'
  const showMemoryPanel = memory.length > 0 && !isFirstMission
  const generatedCode = generateProgramPython(programRows)
  const partialExercise = variableLabExercisesByStep.partial
  const [valueField, nameField] = partialExercise.materials.fields
  const partialPython = `${valueField.prefix ?? 'carburant ='} ${valueInput || '…'}\n${nameInput || '…'} ${nameField.suffix ?? '= 3'}`
  const isConsolidationDue = isVariableLabConsolidationDue(progress)
  const autonomousComplete = progress.completedSteps.includes('autonomous')
  const consolidationComplete = Boolean(progress.steps.consolidation?.succeeded)

  useEffect(() => {
    activeElementRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    headingRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !settingsOpenRef.current) {
        requestIdRef.current += 1
        activeTimeFlushRef.current()
        onCloseRef.current()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      requestIdRef.current += 1
      window.removeEventListener('keydown', closeOnEscape)
      activeElementRef.current?.focus()
    }
  }, [])

  useEffect(() => {
    onCloseRef.current = onClose
    activeTimeFlushRef.current = flushActiveTime
  })

  useEffect(() => {
    settingsOpenRef.current = settingsOpen
  }, [settingsOpen])

  useEffect(() => {
    activeTotalRef.current = 0
    activeReportedRef.current = 0
    activeSegmentRef.current = document.visibilityState === 'visible'
      ? monotonicNow()
      : null

    const trackVisibility = () => {
      if (document.visibilityState === 'visible') {
        activeSegmentRef.current = monotonicNow()
      } else if (activeSegmentRef.current !== null) {
        activeTotalRef.current += monotonicNow() - activeSegmentRef.current
        activeSegmentRef.current = null
      }
    }
    document.addEventListener('visibilitychange', trackVisibility)
    return () => {
      document.removeEventListener('visibilitychange', trackVisibility)
    }
  }, [currentStep])

  function resetStepSession(step: VariableLabStep) {
    setProgramRows(initialProgramForStep(step))
    setMemory(initialMemory(progress, step))
    setNextProgramLine(0)
    setActiveProgramRowId(undefined)
    setProgramOutput('')
    setProgramTraces([])
    setProgramExecutionComplete(false)
    setValueInput('')
    setNameInput('')
    setPythonCode('')
    setReviewCode('')
    setRunOutput('')
    setRunPending(false)
  }

  function activeTimeSinceLastAttempt(): number {
    const total = activeTotalRef.current
      + (activeSegmentRef.current === null ? 0 : monotonicNow() - activeSegmentRef.current)
    const elapsed = Math.max(0, Math.round(total - activeReportedRef.current))
    activeReportedRef.current = total
    return elapsed
  }

  function recordOutcome(
    step: VariableLabAttemptStep,
    passed: boolean,
    error?: VariableLabError,
    options: { blocksUsed?: string[]; autonomous?: boolean; contextId?: string } = {},
  ) {
    const next = recordVariableLabAttempt(progress, step, {
      passed,
      error,
      activeMs: activeTimeSinceLastAttempt(),
      blocksUsed: options.blocksUsed,
      autonomous: options.autonomous,
      contextId: options.contextId,
    })
    if (next !== progress) {
      if (next.currentStep !== currentStep) resetStepSession(next.currentStep)
      onProgressChange(next)
    }
  }

  function showHint(text: string) {
    if (VARIABLE_LAB_STEPS.includes(currentStep)) {
      onProgressChange(recordVariableLabHint(progress, currentStep))
    }
    setFeedback({ tone: 'info', text })
  }

  function openStep(step: VariableLabStep) {
    if (!isVariableLabStepUnlocked(progress, step)) return
    flushActiveTime()
    setFeedback(null)
    resetStepSession(step)
    onProgressChange({ ...progress, currentStep: step })
  }

  function flushActiveTime() {
    const next = recordVariableLabActiveTime(
      progress,
      currentStep,
      activeTimeSinceLastAttempt(),
    )
    if (next !== progress) onProgressChange(next)
  }

  function close() {
    requestIdRef.current += 1
    flushActiveTime()
    onClose()
  }

  function updateMemory(name: string, value: string, type: string) {
    setMemory((previous) => {
      const current = previous.find((entry) => entry.name === name)
      const next = previous.filter((entry) => entry.name !== name)
      next.push({
        name,
        value,
        type,
        previousValue: current
          ? current.value === value ? current.previousValue : current.value
          : undefined,
      })
      return next
    })
  }

  function fail(error: VariableLabError, step: VariableLabAttemptStep = currentStep) {
    recordOutcome(step, false, error)
    const activeStep = step === 'assemble' || step === 'consolidation' ? currentStep : step
    setFeedback({
      tone: 'error',
      text: exerciseErrorFeedback(activeStep, error),
    })
  }

  function complete(
    step: VariableLabStep,
    text = variableLabEditorial[step].success,
    options: { blocksUsed?: string[]; contextId?: string } = {},
  ) {
    recordOutcome(step, true, undefined, options)
    setFeedback({ tone: 'success', text })
  }

  async function runGuidedAssignment() {
    if (runPending) return
    const step = currentStep
    const exercise = variableLabExercisesByStep[step]
    const expectedVariable = exercise.solution.expectedVariables[0]
    const variableName = expectedVariable.name
    const expectedValue = expectedVariable.repr
    const expectedCode = exercise.solution.python
    const tokens = programRows[0]?.tokens ?? []
    const tokenAt = (index: number) => tokens[index]
    if (tokens.length < 3) {
      const missingPiece = [
        {
          family: 'variable',
          code: variableName,
          text: `Il manque le nom ${variableName}.`,
        },
        {
          family: 'assignment',
          code: '=',
          text: 'Il manque le signe = pour donner une valeur au nom.',
        },
        {
          family: 'value',
          code: expectedValue,
          text: `Il manque la valeur à mémoriser dans ${variableName}.`,
        },
      ].find((piece) => !tokens.some((token) => token.family === piece.family && token.code === piece.code))
      fail('value-confusion', step)
      if (missingPiece) setFeedback({ tone: 'error', text: missingPiece.text })
      return
    }
    if (tokenAt(0)?.family !== 'variable') {
      fail('order-confusion', step)
      setFeedback({ tone: 'error', text: `${variableName} est le nom de la variable. Place-le à gauche de =.` })
      return
    }
    if (tokenAt(1)?.family !== 'assignment') {
      fail('assignment-symbol-confusion', step)
      setFeedback({ tone: 'error', text: 'Place = après le nom pour lui donner une valeur.' })
      return
    }
    if (tokenAt(2)?.family !== 'value') {
      fail('value-confusion', step)
      setFeedback({ tone: 'error', text: `Place la valeur ${expectedValue} après =.` })
      return
    }
    const code = generateProgramPython(programRows)
    if (code !== expectedCode) {
      fail('value-confusion', step)
      return
    }

    setActiveProgramRowId(programRows[0]?.id)
    setRunPending(true)
    setFeedback(null)
    const requestId = ++requestIdRef.current
    try {
      const result = await runPythonLab(code, variableName)
      if (requestId !== requestIdRef.current) return
      const error = errorForPythonResult(code, result, variableName, expectedValue)
      if (error) {
        recordOutcome(step, false, error, { blocksUsed: tokens.map((token) => token.code) })
        setFeedback({
          tone: 'error',
          text: result.state === 'success'
            ? exerciseErrorFeedback(step, error)
            : `${exerciseErrorFeedback(step, error)}${result.error ? ` Détail Python : ${result.error}` : ''}`,
        })
        return
      }

      updateMemory(variableName, expectedValue, 'int')
      complete(step, variableLabEditorial[step].success, {
        blocksUsed: tokens.map((token) => token.code),
        contextId: step === 'discover' ? 'energy' : 'fuel-assignment',
      })
    } catch (error) {
      if (requestId !== requestIdRef.current) return
      recordOutcome(step, false, 'text-python-transfer-failure')
      setFeedback({
        tone: 'error',
        text: `Le moteur Python n’a pas pu terminer l’exécution : ${error instanceof Error ? error.message : String(error)}`,
      })
    } finally {
      if (requestId === requestIdRef.current) setRunPending(false)
    }
  }

  function handleProgramChange(rows: VariableLabProgramRow[]) {
    requestIdRef.current += 1
    setProgramRows(rows)
    setNextProgramLine(0)
    setActiveProgramRowId(undefined)
    setProgramOutput('')
    setProgramTraces([])
    setProgramExecutionComplete(false)
    setRunPending(false)
    setFeedback(null)
  }

  async function executeNextProgramLine() {
    if (runPending || programExecutionComplete) return
    const row = programRows[nextProgramLine]
    if (!row) return
    const incompleteRow = programRows.find((programRow) => programRow.tokens.length === 0)
    if (incompleteRow) {
      const lineNumber = programRows.indexOf(incompleteRow) + 1
      fail('order-confusion', currentStep)
      setFeedback({ tone: 'error', text: `Complète la ligne ${lineNumber} avant d’exécuter le programme.` })
      return
    }

    const variableName = variableLabExercisesByStep[currentStep].solution.expectedVariables[0].name
    const code = generateProgramPython(programRows.slice(0, nextProgramLine + 1))
    const beforeValue = memory.find((entry) => entry.name === variableName)?.value ?? 'inexistante'
    const readsVariable = row.tokens.some((token, index) => (
      token.family === 'variable'
      && token.code === variableName
      && (index > 0 || row.tokens[0]?.family === 'action')
    ))
    setActiveProgramRowId(row.id)
    setRunPending(true)
    setFeedback(null)
    const requestId = ++requestIdRef.current

    try {
      const result = await runPythonLab(code, variableName)
      if (requestId !== requestIdRef.current) return
      setProgramOutput(result.output)
      if (result.state !== 'success') {
        const error: VariableLabError = result.error?.includes('NameError')
          ? 'variable-used-before-assignment'
          : 'text-python-transfer-failure'
        const trace: ProgramLineTrace = {
          rowId: row.id,
          lineNumber: nextProgramLine + 1,
          code: generatePython(row.tokens),
          readValue: readsVariable ? beforeValue : undefined,
          beforeValue,
          afterValue: 'inchangée',
          output: result.output,
          error: result.error,
        }
        setProgramTraces((previous) => [...previous, trace])
        recordOutcome(currentStep, false, error, {
          blocksUsed: programRows.flatMap((programRow) => programRow.tokens.map((token) => token.code)),
        })
        setFeedback({
          tone: 'error',
          text: error === 'variable-used-before-assignment'
            ? exerciseErrorFeedback(currentStep, error)
            : `${exerciseErrorFeedback(currentStep, error)}${result.error ? ` Détail Python : ${result.error}` : ''}`,
        })
        return
      }

      const afterValue = result.variable.exists && result.variable.repr !== null
        ? result.variable.repr
        : 'absente'
      const trace: ProgramLineTrace = {
        rowId: row.id,
        lineNumber: nextProgramLine + 1,
        code: generatePython(row.tokens),
        readValue: readsVariable ? beforeValue : undefined,
        beforeValue,
        afterValue,
        output: result.output,
      }
      setProgramTraces((previous) => [...previous, trace])
      if (result.variable.exists && result.variable.type && result.variable.repr !== null) {
        updateMemory(variableName, result.variable.repr, result.variable.type)
      } else {
        setMemory((previous) => previous.filter((entry) => entry.name !== variableName))
      }

      const nextLine = nextProgramLine + 1
      setNextProgramLine(nextLine)
      if (nextLine < programRows.length) {
        setFeedback({
          tone: 'info',
          text: `Ligne ${nextLine} exécutée. Le programme continue de haut en bas.`,
        })
        return
      }

      setProgramExecutionComplete(true)
      if (currentStep === 'understand') {
        const exercise = variableLabExercisesByStep.understand
        const expectedVariable = exercise.solution.expectedVariables[0]
        const passed = generatedCode === exercise.solution.python
          && result.variable.type === expectedVariable.type
          && result.variable.repr === expectedVariable.repr
          && result.output.trim() === exercise.solution.consoleOutput
        if (passed) {
          complete('understand', exercise.feedback.success, {
            blocksUsed: programRows.flatMap((programRow) => programRow.tokens.map((token) => token.code)),
            contextId: 'top-to-bottom',
          })
        } else {
          fail('order-confusion', 'understand')
          setFeedback({
            tone: 'error',
            text: exerciseErrorFeedback('understand', 'order-confusion'),
          })
        }
      } else {
        setFeedback({
          tone: 'info',
          text: `Toutes les lignes sont exécutées. La console affiche ${result.output.trim() || 'aucune valeur'}.`,
        })
      }
    } catch (error) {
      if (requestId !== requestIdRef.current) return
      recordOutcome(currentStep, false, 'text-python-transfer-failure')
      setFeedback({
        tone: 'error',
        text: `Le moteur Python n’a pas pu terminer l’exécution : ${error instanceof Error ? error.message : String(error)}`,
      })
    } finally {
      if (requestId === requestIdRef.current) setRunPending(false)
    }
  }

  function answerOverwrite(answer: string) {
    const exercise = variableLabExercisesByStep.overwrite
    const expectedValue = exercise.solution.expectedVariables[0].repr
    if (!programExecutionComplete) {
      setFeedback({ tone: 'info', text: 'Exécute toutes les lignes de haut en bas avant de prédire la valeur affichée.' })
      return
    }
    if (answer !== expectedValue || programOutput.trim() !== exercise.solution.consoleOutput) {
      const error: VariableLabError = programOutput.trim() === exercise.solution.consoleOutput
        ? 'value-confusion'
        : 'overwrite-confusion'
      fail(error, 'overwrite')
      setFeedback({
        tone: 'error',
        text: exerciseErrorFeedback('overwrite', error),
      })
      return
    }
    complete('overwrite', variableLabEditorial.overwrite.success, {
      blocksUsed: programRows.flatMap((row) => row.tokens.map((token) => token.code)),
      contextId: 'energy-overwrite-print',
    })
  }

  function submitPartial() {
    const exercise = variableLabExercisesByStep.partial
    const expectedValue = exercise.solution.inputAnswers?.value ?? ''
    const expectedName = exercise.solution.inputAnswers?.name ?? ''
    const value = valueInput.trim()
    const name = nameInput.trim()
    if (!value) {
      fail('value-confusion', 'partial')
      setFeedback({ tone: 'error', text: 'Écris une valeur dans le premier champ.' })
      return
    }
    if (value !== expectedValue) {
      fail('value-confusion', 'partial')
      setFeedback({
        tone: 'error',
        text: exerciseErrorFeedback('partial', 'value-confusion'),
      })
      return
    }
    if (!name || !isValidPythonVariableName(name)) {
      fail('invalid-variable-name', 'partial')
      setFeedback({
        tone: 'error',
        text: exerciseErrorFeedback('partial', 'invalid-variable-name'),
      })
      return
    }
    if (name !== expectedName) {
      fail('variable-name-confusion', 'partial')
      setFeedback({
        tone: 'error',
        text: exerciseErrorFeedback('partial', 'variable-name-confusion'),
      })
      return
    }

    for (const variable of exercise.solution.expectedVariables) {
      updateMemory(variable.name, variable.repr, variable.type)
    }
    complete('partial', variableLabEditorial.partial.success, {
      blocksUsed: ['carburant', '=', value, name, '=', '3'],
      contextId: `partial:${expectedName}`,
    })
  }

  async function executePython(code: string, kind: 'autonomous' | 'consolidation') {
    if (runPending) return
    const isReview = kind === 'consolidation'
    const step: VariableLabAttemptStep = isReview ? 'consolidation' : 'autonomous'
    const name = isReview ? 'outils' : 'niveau'
    const expectedValue = isReview ? '5' : '3'
    setFeedback(null)
    setRunOutput('')
    setRunPending(true)
    const requestId = ++requestIdRef.current

    try {
      const result = await runPythonLab(code, name)
      if (requestId !== requestIdRef.current) return
      setRunOutput(result.output)
      if (result.variable.exists && result.variable.type && result.variable.repr !== null) {
        updateMemory(name, result.variable.repr, result.variable.type)
      }

      const error = errorForPythonResult(code, result, name, expectedValue)
      if (error) {
        recordOutcome(step, false, error, { autonomous: true, contextId: isReview ? 'tools-review' : 'level' })
        setFeedback({
          tone: 'error',
          text: result.state === 'success'
            ? exerciseErrorFeedback(isReview ? 'autonomous' : 'autonomous', error)
            : `${exerciseErrorFeedback('autonomous', error)}${result.error ? ` Détail Python : ${result.error}` : ''}`,
        })
        return
      }

      recordOutcome(step, true, undefined, {
        autonomous: true,
        contextId: isReview ? 'tools-review' : 'level',
      })
      setFeedback({
        tone: 'success',
        text: isReview
          ? 'Défi différé réussi avec une nouvelle variable : la notion est consolidée.'
          : variableLabEditorial.autonomous.success,
      })
    } catch (error) {
      if (requestId !== requestIdRef.current) return
      recordOutcome(step, false, 'text-python-transfer-failure', { autonomous: true })
      setFeedback({
        tone: 'error',
        text: `Le moteur Python n’a pas pu terminer l’exécution : ${error instanceof Error ? error.message : String(error)}`,
      })
    } finally {
      if (requestId === requestIdRef.current) setRunPending(false)
    }
  }

  const currentExercise = variableLabExercisesByStep[currentStep]
  const hasFailedCurrentStep = (progress.steps[currentStep]?.attempts ?? 0) > 0
  const hint = hasFailedCurrentStep
    ? currentExercise.hintAfterFailure ?? currentExercise.hint
    : currentExercise.hint

  function renderStep() {
    if (currentStep === 'discover') {
      if (progress.completedSteps.includes('discover')) {
        return (
          <div className="lab-challenge">
            <h3>✓ Bien joué ! PIX reçoit 100 unités.</h3>
            <p><code>energie</code> : 0 → 100</p>
            <p>En Python, tu viens d’écrire :</p>
            <pre aria-label="Code Python exécuté" className="lab-code">energie = 100</pre>
            <details>
              <summary>Comprendre pourquoi</summary>
              <p>{variableLabEditorial.discover.explanation}</p>
            </details>
            <button onClick={() => openStep('transfer')} type="button">Continuer</button>
          </div>
        )
      }
      return (
        <>
          <div className="lab-challenge">
            {!isFirstMission && <p className="lab-step-counter">Mission {currentStepIndex + 1} sur {VARIABLE_LAB_STEPS.length}</p>}
            <h3>{variableLabEditorial.discover.prompt}</h3>
            <p>{variableLabEditorial.discover.instruction}</p>
          </div>
          <BlockBuilder
            key={currentStep}
            allowTokenEditing={false}
            availableBlocks={variableLabExercisesByStep.discover.materials.cards}
            singleLine
            rows={programRows}
            onChange={handleProgramChange}
          />
          <div className="lab-actions">
            <button disabled={runPending} onClick={() => void runGuidedAssignment()} type="button">
              {runPending ? 'PIX vérifie…' : '▶ Tester'}
            </button>
          </div>
        </>
      )
    }

    if (currentStep === 'transfer') {
      return (
        <>
          <div className="lab-challenge">
            <p className="lab-step-counter">Mission {currentStepIndex + 1} sur {VARIABLE_LAB_STEPS.length}</p>
            <h3>{variableLabEditorial.transfer.prompt}</h3>
            <p>{variableLabEditorial.transfer.instruction}</p>
          </div>
          <BlockBuilder
            key={currentStep}
            allowTokenEditing={false}
            availableBlocks={variableLabExercisesByStep.transfer.materials.cards}
            singleLine
            rows={programRows}
            onChange={handleProgramChange}
          />
          <div className="lab-actions">
            <button disabled={runPending} onClick={() => void runGuidedAssignment()} type="button">
              {runPending ? 'PIX vérifie…' : '▶ Tester'}
            </button>
          </div>
        </>
      )
    }

    if (currentStep === 'understand') {
      const nextRow = programRows[nextProgramLine]
      const canExecute = Boolean(nextRow?.tokens.length) && !runPending && !programExecutionComplete
      return (
        <>
          <div className="lab-challenge">
            <p className="lab-step-counter">Mission {currentStepIndex + 1} sur {VARIABLE_LAB_STEPS.length}</p>
            <h3>{variableLabEditorial.understand.prompt}</h3>
            <p>{variableLabEditorial.understand.instruction}</p>
          </div>
          <BlockBuilder
            key={currentStep}
            allowLineDeletion={false}
            allowLineInsertion={false}
            allowReordering
            allowTokenRemoval={false}
            allowTokenEditing={false}
            availableBlocks={variableLabExercisesByStep.understand.materials.cards}
            showBlockTray={false}
            onChange={handleProgramChange}
            rows={programRows}
          />
          <div className="lab-actions">
            <button disabled={!canExecute} onClick={() => void executeNextProgramLine()} type="button">
              {runPending ? 'Python exécute…' : nextProgramLine === 0 ? '▶ Tester' : '▶ Exécuter la suite'}
            </button>
          </div>
          {programTraces.length > 0 && (
            <section aria-labelledby="lab-generated-title" className="lab-python-panel">
              <h3 id="lab-generated-title">En Python</h3>
              <pre aria-label="Code Python généré" className="lab-code">{generatedCode}</pre>
            </section>
          )}
          {programTraces.length > 0 && (
            <section aria-label="Trace d’exécution Python" className="lab-execution-trace" aria-live="polite">
              <h3>Exécution de haut en bas</h3>
              {programTraces.map((trace) => (
                <article className={`lab-trace-line${trace.error ? ' lab-trace-line--error' : ''}`} key={`${trace.rowId}-${trace.lineNumber}-${programTraces.indexOf(trace)}`}>
                  <h4>▶ LIGNE {trace.lineNumber}</h4>
                  <code>{trace.code}</code>
                  <p>Mémoire : {trace.beforeValue} → {trace.afterValue}</p>
                  {trace.output && <pre aria-label={`Console après la ligne ${trace.lineNumber}`}>{trace.output}</pre>}
                  {trace.error && <p role="alert">Python : {trace.error}</p>}
                </article>
              ))}
            </section>
          )}
        </>
      )
    }

    if (currentStep === 'overwrite') {
      const nextRow = programRows[nextProgramLine]
      const canExecute = Boolean(nextRow?.tokens.length)
        && !programRows.some((row) => row.tokens.length === 0)
        && !runPending
        && !programExecutionComplete
      return (
        <>
          <div className="lab-challenge">
            <p className="lab-step-counter">Mission {currentStepIndex + 1} sur {VARIABLE_LAB_STEPS.length}</p>
            <h3>{variableLabEditorial.overwrite.prompt}</h3>
            <p>{variableLabEditorial.overwrite.instruction}</p>
          </div>
          <BlockBuilder
            key={currentStep}
            activeExecutionRowId={activeProgramRowId}
            allowLineDeletion={false}
            allowLineInsertion={false}
            allowReordering
            allowTokenRemoval={false}
            allowTokenEditing={false}
            availableBlocks={variableLabExercisesByStep.overwrite.materials.cards}
            showBlockTray={false}
            onChange={handleProgramChange}
            rows={programRows}
          />
          <div className="lab-actions">
            <button disabled={!canExecute} onClick={() => void executeNextProgramLine()} type="button">
              {runPending ? 'Python exécute…' : nextProgramLine === 0 ? '▶ Tester' : '▶ Exécuter la suite'}
            </button>
          </div>
          {programTraces.length > 0 && (
            <section aria-labelledby="lab-generated-title" className="lab-python-panel">
              <h3 id="lab-generated-title">En Python</h3>
              <pre aria-label="Code Python généré" className="lab-code">{generatedCode}</pre>
            </section>
          )}
          {programTraces.length > 0 && (
            <section aria-label="Trace d’exécution Python" className="lab-execution-trace" aria-live="polite">
              <h3>Exécution de haut en bas</h3>
              {programTraces.map((trace) => (
                <article className={`lab-trace-line${trace.error ? ' lab-trace-line--error' : ''}`} key={`${trace.rowId}-${trace.lineNumber}-${programTraces.indexOf(trace)}`}>
                  <h4>▶ LIGNE {trace.lineNumber}</h4>
                  <code>{trace.code}</code>
                  {trace.readValue !== undefined && currentStep === 'overwrite' && (
                    <p>Lecture energie → {trace.readValue}</p>
                  )}
                  <p>Mémoire : {trace.beforeValue} → {trace.afterValue}</p>
                  {trace.output && <pre aria-label={`Console après la ligne ${trace.lineNumber}`}>{trace.output}</pre>}
                  {trace.error && <p role="alert">Python : {trace.error}</p>}
                </article>
              ))}
            </section>
          )}
          {programOutput && (
            <section aria-label="Console Python" className="lab-terminal">
              <h3>Console</h3>
              <pre className="lab-code">{programOutput}</pre>
            </section>
          )}
          {programExecutionComplete && (
            <div className="lab-challenge">
              <h3>Quelle valeur la console affiche-t-elle ?</h3>
              <div className="lab-choice-list">
                {[variableLabExercisesByStep.overwrite.solution.expectedVariables[0].repr, '80', 'energie']
                  .filter((answer, index, answers) => answers.indexOf(answer) === index)
                  .map((answer) => (
                  <button key={answer} onClick={() => answerOverwrite(answer)} type="button">{answer}</button>
                ))}
              </div>
            </div>
          )}
        </>
      )
    }

    if (currentStep === 'partial') {
      return (
        <>
          <div className="lab-challenge">
            <h3>{variableLabEditorial.partial.prompt}</h3>
            <p className="lab-partial-instruction">{variableLabEditorial.partial.instruction}</p>
            <label className="lab-field">
              <span className="lab-field-equation">
                <code>{valueField.prefix}</code>
                <input
                  aria-describedby="lab-partial-value-hint"
                  aria-label={valueField.label}
                  autoComplete="off"
                  inputMode="numeric"
                  onChange={(event) => setValueInput(event.target.value)}
                  value={valueInput}
                />
              </span>
              <span className="lab-field-hint" id="lab-partial-value-hint">{valueField.helper}</span>
            </label>
            <label className="lab-field">
              <span className="lab-field-equation">
              <input
                aria-describedby="lab-partial-name-hint"
                aria-label={nameField.label}
                autoComplete="off"
                onChange={(event) => setNameInput(event.target.value)}
                value={nameInput}
              />
                <code>{nameField.suffix}</code>
              </span>
              <span className="lab-field-hint" id="lab-partial-name-hint">{nameField.helper}</span>
            </label>
            <section aria-labelledby="lab-partial-code-title" className="lab-python-panel">
              <h3 id="lab-partial-code-title">Python généré</h3>
              <code className="lab-code">{partialPython}</code>
            </section>
            <button onClick={submitPartial} type="button">Valider</button>
          </div>
        </>
      )
    }

    if (autonomousComplete && !isConsolidationDue) {
      const dueDate = progress.consolidation?.dueAt
        ? new Date(progress.consolidation.dueAt).toLocaleDateString('fr-FR')
        : undefined
      return (
        <div className="lab-challenge">
          <h3>{consolidationComplete ? 'Notion consolidée' : 'Autonomie Python atteinte'}</h3>
          <p>
            {consolidationComplete
              ? 'Tu as réussi un défi différé dans un autre contexte.'
              : `Tu as réussi l’écriture autonome. Un défi différent sera proposé${dueDate ? ` à partir du ${dueDate}` : ' plus tard'}.`}
          </p>
          {runOutput && <pre aria-label="Sortie du programme" className="lab-code">{runOutput}</pre>}
          <button onClick={onContinue} type="button">Continuer dans l’Aventure Python</button>
        </div>
      )
    }

    if (isConsolidationDue) {
      return (
        <div className="lab-challenge">
          <p className="lab-step-counter">Défi rapide · révision différée</p>
          <h3>Sans cartes, crée outils avec la valeur entière 5.</h3>
          <label className="lab-field">
            Ton programme Python
            <textarea
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              onChange={(event) => setReviewCode(event.target.value)}
              spellCheck={false}
              value={reviewCode}
            />
          </label>
          <button disabled={runPending || !reviewCode.trim()} onClick={() => void executePython(reviewCode, 'consolidation')} type="button">
            {runPending ? 'Exécution…' : 'Exécuter avec Python'}
          </button>
          {runOutput && <pre aria-label="Sortie du programme" className="lab-code">{runOutput}</pre>}
        </div>
      )
    }

    return (
      <div className="lab-challenge">
        <p className="lab-step-counter">Mission {currentStepIndex + 1} sur {VARIABLE_LAB_STEPS.length} · Python autonome</p>
        <h3>{variableLabEditorial.autonomous.prompt}</h3>
        <label className="lab-field">
          Ton programme Python
          <textarea
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            onChange={(event) => setPythonCode(event.target.value)}
            spellCheck={false}
            value={pythonCode}
          />
        </label>
        <button disabled={runPending || !pythonCode.trim()} onClick={() => void executePython(pythonCode, 'autonomous')} type="button">
          {runPending ? 'Exécution…' : 'Exécuter avec Python'}
        </button>
        {runOutput && (
          <section aria-label="Terminal du programme" className="lab-terminal">
            <h4>Sortie du programme</h4>
            <pre className="lab-code">{runOutput}</pre>
          </section>
        )}
      </div>
    )
  }

  return (
    <div
      className="lab-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <section
        aria-describedby={isFirstMission ? undefined : 'lab-dialog-description'}
        aria-labelledby="lab-title"
        aria-modal="true"
        className="variable-lab"
        aria-hidden={settingsOpen || undefined}
        inert={settingsOpen}
        role="dialog"
        tabIndex={-1}
      >
        <div className="lab-header">
          <div>
            <p className="lab-eyebrow">🧩 Laboratoire de PIX</p>
            <h2 id="lab-title" ref={headingRef} tabIndex={-1}>Aide PIX à mémoriser</h2>
            {!isFirstMission && (
              <p id="lab-dialog-description">Donne un nom à une valeur, puis découvre les instructions une à une.</p>
            )}
          </div>
          <div className="lab-header-actions">
            {onOpenSettings && (
              <button onClick={(event) => onOpenSettings(event.currentTarget)} type="button">Réglages</button>
            )}
            {!isFirstMission && onOpenCourse && <button onClick={onOpenCourse} type="button">Revoir le cours</button>}
            <button aria-label="Fermer le Laboratoire de PIX" onClick={close} type="button">Fermer</button>
          </div>
        </div>

        {!isFirstMission && (
          <details className="lab-step-navigation">
            <summary>{progress.completedSteps.length} / {VARIABLE_LAB_STEPS.length} étapes · Voir le parcours</summary>
            <nav aria-label="Étapes du laboratoire">
              <ol className="lab-step-tabs">
                {VARIABLE_LAB_STEPS.map((step, index) => {
                  const complete = progress.completedSteps.includes(step)
                  const unlocked = isVariableLabStepUnlocked(progress, step)
                  return (
                    <li key={step}>
                      <button
                        aria-current={step === currentStep ? 'step' : undefined}
                        disabled={!unlocked}
                        onClick={() => openStep(step)}
                        type="button"
                      >
                        {index + 1}. {variableLabEditorial[step].title}{complete ? ' · réussi' : ''}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </details>
        )}

        <div className={`lab-layout${isFirstMission ? ' lab-layout--focused' : !showMemoryPanel ? ' lab-layout--single' : ''}`}>
          <section
            aria-label={isFirstMission ? variableLabEditorial[currentStep].title : undefined}
            aria-labelledby={isFirstMission ? undefined : 'lab-current-step-title'}
            className="lab-main-panel"
          >
            {!isFirstMission && (
              <h2 className="lab-current-step-title" id="lab-current-step-title">{variableLabEditorial[currentStep].title}</h2>
            )}
            {renderStep()}
            {feedback && (
              <div
                aria-live={feedback.tone === 'error' ? 'assertive' : 'polite'}
                className={`lab-feedback lab-feedback--${feedback.tone}`}
                role={feedback.tone === 'error' ? 'alert' : 'status'}
              >
                {feedback.text}
              </div>
            )}
            {runPending && <p aria-live="polite" className="lab-run-status">Python exécute ton programme…</p>}
            {hint && (
              <button
                className="lab-hint-button"
                onClick={() => showHint(hint)}
                type="button"
              >
                {hasFailedCurrentStep && currentExercise.hintAfterFailure
                  ? 'Afficher un autre indice'
                  : 'Besoin d’un rappel ?'}
              </button>
            )}
          </section>
          {showMemoryPanel && <aside className="lab-side-panel">
            <section aria-label="Repère visuel du nom et de sa valeur" className="lab-concept">
              <h3>Une variable reçoit une valeur</h3>
              <p><code>energie</code> est le nom · <code>=</code> donne une valeur · <code>100</code> est le contenu.</p>
              <p>La boîte représente simplement la mémoire du programme.</p>
            </section>
            <PixelMemory
              entries={memory}
              highlightedName={activeProgramRowId
                ? currentStep === 'overwrite'
                  ? 'energie'
                  : currentStep === 'transfer'
                    ? 'carburant'
                    : undefined
                : undefined}
            />
          </aside>}
        </div>
      </section>
    </div>
  )
}
