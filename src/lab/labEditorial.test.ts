import { describe, expect, it } from 'vitest'
import { VARIABLE_LAB_STEPS } from './labModel'
import { validateVariableLabEditorial, variableLabEditorial } from './labEditorial'

describe('PIX Variables Lab editorial QA', () => {
  it('covers every active stage with concise, actionable copy and observable outcomes', () => {
    expect(Object.keys(variableLabEditorial)).toEqual([...VARIABLE_LAB_STEPS])
    expect(validateVariableLabEditorial(variableLabEditorial)).toEqual([])
  })

  it('rejects a too-long prompt, excessive concepts, undefined jargon, and rising help', () => {
    const invalid = {
      ...variableLabEditorial,
      discover: {
        ...variableLabEditorial.discover,
        prompt: 'PIX doit créer une variable et ne sait pas encore comment mémoriser une nouvelle valeur. Donne-lui cent unités d’énergie en construisant une instruction simple avec les trois pièces à ta disposition.',
        concepts: ['nom-et-valeur', 'python'],
        explanation: '',
        glossary: {},
      },
      transfer: {
        ...variableLabEditorial.transfer,
        helpLevel: 6,
      },
    }

    expect(validateVariableLabEditorial(invalid)).toEqual(expect.arrayContaining([
      'discover: prompt exceeds 25 words',
      'discover: introduces more than one new concept',
      'discover: first use of "variable" needs a visible definition',
      'transfer: help increases instead of decreasing',
    ]))
  })

  it('requires a new transfer context and leaves independent Python to the final stage', () => {
    const invalid = {
      ...variableLabEditorial,
      transfer: {
        ...variableLabEditorial.transfer,
        context: 'energie = 100',
      },
      autonomous: {
        ...variableLabEditorial.autonomous,
        mode: 'blocks' as const,
        autonomous: false,
      },
    }

    expect(validateVariableLabEditorial(invalid)).toEqual(expect.arrayContaining([
      'transfer: a new name and value are required for transfer',
      'autonomous: the final stage must require independent Python',
    ]))
  })

  it('requires a next action in error feedback and an observable success outcome', () => {
    const invalid = {
      ...variableLabEditorial,
      understand: {
        ...variableLabEditorial.understand,
        errorFeedback: 'Ce n’est pas correct.',
        observableResult: '',
      },
    }

    expect(validateVariableLabEditorial(invalid)).toEqual(expect.arrayContaining([
      'understand: success feedback and observable result are required',
      'understand: error feedback must suggest a next action',
    ]))
  })
})
