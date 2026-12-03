import { describe, expect, it } from 'vitest'
import {
  VARIABLE_LAB_REVIEW_DELAY_MS,
  createAssignmentBlock,
  createOperatorBlock,
  createPrintFunctionBlock,
  createProgramRow,
  createPunctuationBlock,
  createVariableBlock,
  createVariableLabProgress,
  createValueBlock,
  generateProgramPython,
  generatePython,
  getVariableLabMastery,
  insertProgramRow,
  isVariableLabConsolidationDue,
  isVariableLabStepUnlocked,
  isValidPythonVariableName,
  moveProgramRow,
  removeProgramRow,
  recordVariableLabActiveTime,
  recordVariableLabAttempt,
  recordVariableLabHint,
} from './labModel'

describe('PIX Variables Lab progression', () => {
  it('creates accessible block families and generates Python in order', () => {
    const blocks = [
      createVariableBlock('energie'),
      createAssignmentBlock(),
      createValueBlock('100'),
    ]

    expect(blocks.map((block) => block.family)).toEqual(['variable', 'assignment', 'value'])
    expect(blocks.every((block) => block.label.length > 0)).toBe(true)
    expect(generatePython(blocks)).toBe('energie = 100')
  })

  it('renders horizontal expressions as vertically ordered Python statements', () => {
    const rows = [
      createProgramRow([
        createVariableBlock('energie'),
        createAssignmentBlock(),
        createValueBlock('80'),
      ]),
      createProgramRow([
        createVariableBlock('energie'),
        createAssignmentBlock(),
        createVariableBlock('energie'),
        createOperatorBlock('-'),
        createValueBlock('20'),
      ]),
      createProgramRow([
        createPrintFunctionBlock(),
        createPunctuationBlock('('),
        createVariableBlock('energie'),
        createPunctuationBlock(')'),
      ]),
    ]

    expect(generateProgramPython(rows)).toBe(
      'energie = 80\nenergie = energie - 20\nprint(energie)',
    )
    expect(rows.every((row) => row.indentLevel === 0)).toBe(true)
  })

  it('renders guided slots in their named order even when pieces are placed out of order', () => {
    const row = createProgramRow([
      { ...createValueBlock('100'), slotIndex: 2 },
      { ...createVariableBlock('energie'), slotIndex: 0 },
      { ...createAssignmentBlock(), slotIndex: 1 },
    ])

    expect(generateProgramPython([row])).toBe('energie = 100')
  })

  it('inserts, removes, and reorders complete statement rows without flattening them', () => {
    const first = createProgramRow([createValueBlock('print(energie)')])
    const last = createProgramRow([createValueBlock('energie = 80')])
    const middle = createProgramRow([createValueBlock('energie = 50')])
    const inserted = insertProgramRow([first, last], 1, middle)

    expect(generateProgramPython(inserted)).toBe('print(energie)\nenergie = 50\nenergie = 80')
    const reordered = moveProgramRow(inserted, last.id, -1)
    expect(generateProgramPython(reordered)).toBe('print(energie)\nenergie = 80\nenergie = 50')
    expect(generateProgramPython(removeProgramRow(reordered, first.id))).toBe('energie = 80\nenergie = 50')
    expect(moveProgramRow(reordered, 'missing-row', 1)).toBe(reordered)
  })

  it('retains future parent, child, and indentation metadata without enabling another lab', () => {
    const child = createProgramRow([createValueBlock('decision = "partir"')], { indentLevel: 1 })
    const parent = createProgramRow([createValueBlock('if energie >= 50:')], {
      indentLevel: 0,
      children: [child],
    })

    expect(parent.children).toEqual([child])
    expect(generateProgramPython([parent])).toBe('if energie >= 50:\n    decision = "partir"')
  })

  it('starts discovered and does not unlock autonomous work early', () => {
    const progress = createVariableLabProgress()

    expect(getVariableLabMastery(progress)).toBe('discovered')
    expect(isVariableLabStepUnlocked(progress, 'discover')).toBe(true)
    expect(isVariableLabStepUnlocked(progress, 'autonomous')).toBe(false)
    expect(recordVariableLabAttempt(progress, 'autonomous', { passed: true })).toEqual(progress)
  })

  it('records failed attempts and conceptual errors without granting mastery', () => {
    const progress = recordVariableLabAttempt(
      createVariableLabProgress(),
      'discover',
      { passed: false, error: 'value-confusion', activeMs: 1200, hintsUsed: 1 },
    )

    expect(progress.steps.discover).toMatchObject({
      attempts: 1,
      activeMs: 1200,
      hintsUsed: 1,
      conceptualErrors: { 'value-confusion': 1 },
      succeeded: false,
    })
    expect(getVariableLabMastery(progress)).toBe('discovered')
  })

  it('records hints and active time without inflating attempt counts', () => {
    let progress = recordVariableLabHint(createVariableLabProgress(), 'discover')
    progress = recordVariableLabActiveTime(progress, 'discover', 1450)

    expect(progress.steps.discover).toMatchObject({
      attempts: 0,
      activeMs: 1450,
      hintsUsed: 1,
    })
  })

  it('advances the new sequence and distinguishes block work from Python autonomy', () => {
    let progress = createVariableLabProgress()
    progress = recordVariableLabAttempt(progress, 'discover', { passed: true, blocksUsed: ['energie', '=', '100'] })
    expect(getVariableLabMastery(progress)).toBe('assembled')
    expect(progress.currentStep).toBe('discover')
    expect(progress.steps.discover?.autonomous).toBe(false)

    progress = recordVariableLabAttempt(progress, 'transfer', { passed: true })
    expect(progress.currentStep).toBe('understand')
    progress = recordVariableLabAttempt(progress, 'understand', { passed: true })
    progress = recordVariableLabAttempt(progress, 'overwrite', { passed: true })
    expect(getVariableLabMastery(progress)).toBe('understood')

    progress = recordVariableLabAttempt(progress, 'partial', { passed: true })
    expect(getVariableLabMastery(progress)).toBe('transferred')

    progress = recordVariableLabAttempt(progress, 'autonomous', { passed: true, autonomous: true }, 1000)
    expect(progress.steps.autonomous?.autonomous).toBe(true)
    expect(getVariableLabMastery(progress)).toBe('autonomous')
    expect(progress.consolidation).toEqual({
      dueAt: 1000 + VARIABLE_LAB_REVIEW_DELAY_MS,
      variantId: 'tools-review',
      attempts: 0,
    })
  })

  it('requires a delayed success on a different review variant for consolidation', () => {
    let progress = createVariableLabProgress()
    for (const step of ['discover', 'transfer', 'understand', 'overwrite', 'partial'] as const) {
      progress = recordVariableLabAttempt(progress, step, { passed: true })
    }
    progress = recordVariableLabAttempt(progress, 'autonomous', { passed: true, autonomous: true }, 500)

    expect(isVariableLabConsolidationDue(progress, 500 + VARIABLE_LAB_REVIEW_DELAY_MS - 1)).toBe(false)
    expect(isVariableLabConsolidationDue(progress, 500 + VARIABLE_LAB_REVIEW_DELAY_MS)).toBe(true)
    const reviewed = recordVariableLabAttempt(
      progress,
      'consolidation',
      { passed: true, autonomous: true, contextId: 'tools-review' },
      500 + VARIABLE_LAB_REVIEW_DELAY_MS,
    )
    expect(getVariableLabMastery(reviewed)).toBe('consolidated')
  })

  it('keeps the legacy assemble attempt as history without unlocking or changing active mastery', () => {
    const initial = createVariableLabProgress()
    const recorded = recordVariableLabAttempt(initial, 'assemble', {
      passed: true,
      blocksUsed: ['energie', '=', '100'],
    })

    expect(recorded.currentStep).toBe('discover')
    expect(recorded.completedSteps).toEqual([])
    expect(recorded.steps.assemble?.succeeded).toBe(true)
    expect(getVariableLabMastery(recorded)).toBe('discovered')
  })

  it('accepts simple identifiers and rejects Python keywords or invalid names', () => {
    expect(isValidPythonVariableName('carburant')).toBe(true)
    expect(isValidPythonVariableName('_niveau2')).toBe(true)
    expect(isValidPythonVariableName('1energie')).toBe(false)
    expect(isValidPythonVariableName('nom variable')).toBe(false)
    expect(isValidPythonVariableName('"energie"')).toBe(false)
    expect(isValidPythonVariableName('class')).toBe(false)
  })

  it('does not count a consolidation attempt before its due date', () => {
    const progress = createVariableLabProgress()
    const unchanged = recordVariableLabAttempt(
      progress,
      'consolidation',
      { passed: true },
      Date.now(),
    )
    expect(unchanged).toEqual(progress)
  })
})
