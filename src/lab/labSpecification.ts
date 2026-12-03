import { generatePython } from './labModel'

export type LabNotion =
  | 'instructions'
  | 'variables'
  | 'types'
  | 'calculations'
  | 'comparisons'
  | 'conditions'
  | 'loops'
  | 'functions'
  | 'procedures'
  | 'parameters'
  | 'function-calls'
  | 'return'
  | 'lists'
  | 'dictionaries'
  | 'debugging'

export type LabDifficulty = 'discovery' | 'practice' | 'transfer' | 'autonomy'

export interface LabCardSpecification {
  id: string
  family: string
  label: string
  code: string
}

export interface LabInputFieldSpecification {
  id: string
  label: string
  helper: string
  kind: 'text' | 'number' | 'code'
  prefix?: string
  suffix?: string
}

export interface LabExpectedVariable {
  name: string
  type: string
  repr: string
  previousValue?: string
}

export interface LabCommonError {
  attempt: string
  feedback: string
  errorCode?: string
}

export interface LabExerciseSpecification<
  StepId extends string = string,
  Card extends LabCardSpecification = LabCardSpecification,
> {
  id: string
  labId: string
  labTitle: string
  number: number
  step: StepId
  title: string
  notion: LabNotion
  difficulty: LabDifficulty
  prerequisites: string[]
  prompt: string
  instruction: string
  hint: string
  hintAfterFailure?: string
  materials: {
    cards: Card[]
    slots: string[]
    fields: LabInputFieldSpecification[]
    supplied: string[]
    aids: string[]
  }
  initial: {
    visualLines: Card[][]
    supplied: string[]
  }
  solution: {
    visualLines: Card[][]
    python: string
    expectedVariables: LabExpectedVariable[]
    consoleOutput: string | null
    inputAnswers?: Record<string, string>
    explanation: string
    commonErrors: LabCommonError[]
    transition: string
    orderConstraints?: Array<{ before: string; after: string }>
  }
  feedback: {
    success: string
    error: string
    observableResult: string
  }
  concepts: string[]
  helpLevel: number
  mode: 'blocks' | 'program' | 'guided-python' | 'python'
  transfer: boolean
  autonomous: boolean
  glossary: Record<string, string>
}

export interface LabExerciseAudit {
  exerciseId: string
  errors: string[]
  warnings: string[]
}

const ACTION_VERB = /(?:^|\s)(?:(?:\d+[.)]\s*)+)?(?:place|mets|insère|complète|écris|crée|exécute|choisis|déplace|ajoute|compare|calcule|corrige|repère|affiche|donne)(?:\s|$)/iu
const KEY_TERMS = ['variable', 'console', 'mémoire', 'affectation', 'type']
const GENERIC_FEEDBACK = /^(?:incorrect|ce n['’]est pas correct|réessaie|mauvaise réponse)[.! ]*$/iu
const OLD_CARD_WORDS = /\b(?:pièces?|blocs?|tokens?)\b/iu

export function auditLabExerciseCatalog(
  exercises: readonly LabExerciseSpecification[],
): LabExerciseAudit[] {
  const introducedTerms = new Set<string>()

  return exercises.map((exercise) => {
    const errors: string[] = []
    const warnings: string[] = []
    const learnerCopy = [
      exercise.prompt,
      exercise.instruction,
      exercise.hint,
      exercise.hintAfterFailure,
      exercise.feedback.error,
      exercise.solution.explanation,
    ].join(' ')
    const displayedTask = [exercise.prompt, exercise.instruction, exercise.hint, exercise.hintAfterFailure].join(' ')

    if (!exercise.prompt.trim() || !exercise.instruction.trim()) {
      errors.push('Énoncé ou action manquant.')
    }
    if (!ACTION_VERB.test(`${exercise.prompt} ${exercise.instruction}`.trim())) {
      warnings.push('Aucun verbe d’action explicite dans la consigne.')
    }
    if (exercise.materials.cards.length === 0 && exercise.materials.fields.length === 0) {
      errors.push('Aucune carte ni aucun champ de réponse disponible.')
    }
    if (exercise.materials.fields.some((field) => !field.helper.trim())) {
      errors.push('Au moins un champ ne précise pas quoi saisir.')
    }
    if (!exercise.solution.python.trim() || exercise.solution.expectedVariables.length === 0) {
      errors.push('Solution ou résultat attendu manquant.')
    }
    if (!exercise.feedback.success.trim() || !exercise.feedback.error.trim()) {
      errors.push('Feedback de réussite ou d’erreur manquant.')
    }
    if (exercise.solution.commonErrors.length === 0) {
      errors.push('Aucune erreur réaliste ni feedback associé.')
    }
    if (!exercise.solution.explanation.trim()) {
      errors.push('Explication de la solution manquante.')
    }
    if (!exercise.solution.transition.trim()) {
      errors.push('Transition vers la suite manquante.')
    }
    if (exercise.concepts.length > 1) {
      warnings.push('Plus d’une nouvelle notion est déclarée pour cette étape.')
    }
    if (OLD_CARD_WORDS.test(learnerCopy)) {
      warnings.push('Le vocabulaire des cartes est incohérent.')
    }
    if (GENERIC_FEEDBACK.test(exercise.feedback.error)) {
      warnings.push('Le feedback d’erreur est générique.')
    }
    if (displayedTask.includes(exercise.solution.python)) {
      warnings.push('L’énoncé donne directement le programme solution.')
    }
    if (exercise.solution.commonErrors.some((item) => GENERIC_FEEDBACK.test(item.feedback))) {
      warnings.push('Au moins un feedback d’erreur est générique.')
    }

    const visibleSolutionLines = exercise.solution.visualLines
      .filter((line) => line.length > 0)
      .map((line) => generatePython(line))
    if (
      visibleSolutionLines.length > 0
      && visibleSolutionLines.join('\n') !== exercise.solution.python
    ) {
      errors.push('Les cartes de la solution ne correspondent pas au Python attendu.')
    }

    for (const constraint of exercise.solution.orderConstraints ?? []) {
      const before = exercise.solution.python.indexOf(constraint.before)
      const after = exercise.solution.python.indexOf(constraint.after)
      if (before < 0 || after < 0 || before >= after) {
        errors.push(`Ordre visuel incohérent : ${constraint.before} doit précéder ${constraint.after}.`)
      }
    }

    for (const field of exercise.materials.fields.filter((item) => item.kind !== 'code')) {
      if (!exercise.solution.inputAnswers?.[field.id]) {
        errors.push(`Réponse attendue manquante pour le champ « ${field.label} ».`)
      }
    }

    for (const term of KEY_TERMS) {
      if (!new RegExp(`\\b${term}\\b`, 'iu').test(learnerCopy)) continue
      if (!introducedTerms.has(term)) {
        const definition = exercise.glossary[term]
        if (!definition || !exercise.solution.explanation.includes(definition)) {
          warnings.push(`Le terme « ${term} » apparaît sans définition vérifiable.`)
        } else {
          introducedTerms.add(term)
        }
      }
    }

    return { exerciseId: exercise.id, errors, warnings }
  })
}
