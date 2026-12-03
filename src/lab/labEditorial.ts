import { VARIABLE_LAB_STEPS, type VariableLabStep } from './labModel'
import { auditLabExerciseCatalog } from './labSpecification'
import { variableLabExercises, type VariableLabExercise } from './variableLabExercises'

export type VariableLabEditorialEntry = Pick<
  VariableLabExercise,
  | 'title'
  | 'prompt'
  | 'instruction'
  | 'hint'
  | 'hintAfterFailure'
  | 'concepts'
  | 'helpLevel'
  | 'mode'
  | 'transfer'
  | 'autonomous'
  | 'glossary'
> & {
  success: string
  errorFeedback: string
  observableResult: string
  explanation: string
  context: string
}

export const variableLabEditorial = Object.fromEntries(
  variableLabExercises.map((exercise) => [
    exercise.step,
    {
      title: exercise.title,
      prompt: exercise.prompt,
      instruction: exercise.instruction,
      hint: exercise.hint,
      hintAfterFailure: exercise.hintAfterFailure,
      success: exercise.feedback.success,
      errorFeedback: exercise.feedback.error,
      observableResult: exercise.feedback.observableResult,
      explanation: exercise.solution.explanation,
      concepts: exercise.concepts,
      helpLevel: exercise.helpLevel,
      context: exercise.solution.python.replace(/\n/gu, ' et '),
      mode: exercise.mode,
      transfer: exercise.transfer,
      autonomous: exercise.autonomous,
      glossary: exercise.glossary,
    },
  ]),
) as Record<VariableLabStep, VariableLabEditorialEntry>

export const variableLabEditorialAudit = auditLabExerciseCatalog(variableLabExercises)

export function validateVariableLabEditorial(
  entries: Partial<Record<VariableLabStep, VariableLabEditorialEntry>>,
): string[] {
  const errors: string[] = []
  let previousHelpLevel = Number.POSITIVE_INFINITY
  const introducedJargon = new Set<string>()
  const jargon = ['variable']

  for (const step of VARIABLE_LAB_STEPS) {
    const entry = entries[step]
    if (!entry) {
      errors.push(`${step}: missing editorial entry`)
      continue
    }

    if (!entry.title.trim() || !entry.prompt.trim() || !entry.instruction.trim()) {
      errors.push(`${step}: title, prompt, and instruction are required`)
    }
    if (entry.prompt.trim().split(/\s+/u).length > 25) {
      errors.push(`${step}: prompt exceeds 25 words`)
    }
    if (entry.concepts.length > 1) errors.push(`${step}: introduces more than one new concept`)
    if (!entry.success.trim() || !entry.observableResult.trim()) {
      errors.push(`${step}: success feedback and observable result are required`)
    }
    if (!entry.errorFeedback.trim() || !/\b(place|garde|vérifie|choisis|insère|déplace|écris|relance)\b/iu.test(entry.errorFeedback)) {
      errors.push(`${step}: error feedback must suggest a next action`)
    }
    if (entry.helpLevel > previousHelpLevel) errors.push(`${step}: help increases instead of decreasing`)
    previousHelpLevel = entry.helpLevel

    for (const term of jargon) {
      const copy = `${entry.title} ${entry.prompt} ${entry.instruction} ${entry.hint} ${entry.success} ${entry.explanation}`
      if (new RegExp(`\\b${term}\\b`, 'iu').test(copy) && !introducedJargon.has(term)) {
        if (!entry.glossary[term]?.trim() || !entry.explanation.includes(entry.glossary[term])) {
          errors.push(`${step}: first use of "${term}" needs a visible definition`)
        }
        introducedJargon.add(term)
      }
    }
  }

  const transfer = entries.transfer
  if (!transfer?.transfer || !transfer.context.includes('carburant') || !transfer.context.includes('60')) {
    errors.push('transfer: a new name and value are required for transfer')
  }
  if (!entries.autonomous?.autonomous || entries.autonomous.mode !== 'python') {
    errors.push('autonomous: the final stage must require independent Python')
  }
  if (VARIABLE_LAB_STEPS.some((step) => step !== 'autonomous' && entries[step]?.autonomous)) {
    errors.push('autonomous: independent Python must be the final stage')
  }

  return errors
}
