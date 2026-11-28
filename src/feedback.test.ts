import { describe, expect, it } from 'vitest'
import { getCodeFeedback } from './feedback'
import { worlds, type CodeActivity, type DebugActivity } from './content/worlds'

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
})
