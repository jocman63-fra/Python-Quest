import { describe, expect, it } from 'vitest'
import { getCodeFeedback } from './feedback'
import { worlds, type CodeActivity, type DebugActivity } from './content/worlds'
import { mathWorlds } from './content/mathWorlds'

const firstActivity = worlds[0].activities[0] as CodeActivity
const regularActivity = worlds[1].activities[0] as CodeActivity
const debugActivity = worlds[3].activities[5] as DebugActivity

describe('teaching feedback', () => {
  it('gives the first mission practical help without providing its code', () => {
    const feedback = getCodeFeedback(firstActivity, "NameError: name 'Print' is not defined", 'Print("Bonjour PIX")')
    expect(feedback).toContain('majuscules')
    expect(feedback).toContain('guillemets')
    expect(feedback).toContain('parenthèses')
    expect(feedback).not.toContain('print("Bonjour PIX")')
  })

  it('explains common Python errors in plain language', () => {
    expect(getCodeFeedback(regularActivity, "NameError: name 'energie' is not defined", 'print(energie')).toContain('orthographe')
    expect(getCodeFeedback(regularActivity, 'TypeError: can only concatenate str (not "int") to str', '"jour " + 4')).toContain('str()')
    expect(getCodeFeedback(debugActivity, 'IndentationError: expected an indented block', 'def cube(n):\nreturn n ** 3')).toContain('indenté')
    expect(getCodeFeedback(regularActivity, "SyntaxError: expected ':'", 'if badge_valide')).toContain('deux-points')
    expect(getCodeFeedback(regularActivity, 'SyntaxError: invalid syntax', 'if energie = 50:')).toContain('==')
    expect(getCodeFeedback(regularActivity, 'AssertionError', 'energie = 80')).toContain('ne correspond pas')
  })

  it('does not give a boss hint after a failed attempt', () => {
    const boss = worlds[0].activities.at(-1) as CodeActivity
    const feedback = getCodeFeedback(boss, "NameError: name 'niveau_final' is not defined", 'pass')
    expect(feedback).toContain('Ton code est conservé')
    expect(feedback).not.toContain('niveau_final')
  })

  it('reminds the two clarified boss contracts without revealing implementation code', () => {
    const numberBoss = mathWorlds[0].activities.find((activity) => activity.id === 'math-numbers-boss') as CodeActivity
    const cargoBoss = worlds.find((world) => world.id === 'space-cargo')?.activities.find((activity) => activity.id === 'cargo-boss') as CodeActivity
    const numberFeedback = getCodeFeedback(numberBoss, 'AssertionError', 'return n % capacite')
    const cargoFeedback = getCodeFeedback(cargoBoss, 'AssertionError', 'return sum(stock)')

    expect(numberFeedback).toContain('boîtes complètes d’abord')
    expect(numberFeedback).toContain('Ton code est conservé')
    expect(numberFeedback).not.toContain('divmod')
    expect(cargoFeedback).toContain('liste vide')
    expect(cargoFeedback).not.toContain('sum(')
  })

  it('gives contract-focused feedback for the clarified math activities', () => {
    const ids = [
      'math-numbers-square-root',
      'math-equations-short',
      'math-geometry-midpoint',
      'math-geometry-translation',
      'math-statistics-frequency',
    ] as const
    const activities = ids.map((id) => (
      mathWorlds.flatMap((world) => world.activities).find((activity) => activity.id === id) as CodeActivity
    ))
    const feedback = activities.map((activity) => getCodeFeedback(activity, 'AssertionError', 'pass'))

    expect(feedback[0]).toContain('longueur positive')
    expect(feedback[1]).toContain('parenthèses')
    expect(feedback[2]).toContain('abscisse')
    expect(feedback[3]).toContain('même axe')
    expect(feedback[4]).toContain('valeur décimale')
  })

  it('connects alignment feedback to the expected variable without supplying the calculation', () => {
    const alignment = mathWorlds.flatMap((world) => world.activities)
      .find((activity) => activity.id === 'math-geometry-debug-alignment') as DebugActivity
    const feedback = getCodeFeedback(alignment, 'AssertionError', 'alignes = False')

    expect(feedback).toContain('alignes')
    expect(feedback).not.toContain('B[0] - A[0]')
  })
})
