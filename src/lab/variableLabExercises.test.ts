import { describe, expect, it } from 'vitest'
import { VARIABLE_LAB_STEPS } from './labModel'
import { auditLabExerciseCatalog } from './labSpecification'
import { variableLabEditorial } from './labEditorial'
import { variableLabExercises, variableLabExercisesByStep } from './variableLabExercises'

describe('Variables Lab exercise specifications', () => {
  it('covers the six ordered stages with linked prerequisites and complete automatic checks', () => {
    expect(variableLabExercises.map((exercise) => exercise.step)).toEqual([...VARIABLE_LAB_STEPS])
    expect(new Set(variableLabExercises.map((exercise) => exercise.id)).size).toBe(6)
    expect(variableLabExercises.map((exercise) => exercise.number)).toEqual([1, 2, 3, 4, 5, 6])
    expect(variableLabExercises.slice(1).map((exercise) => exercise.prerequisites)).toEqual(
      variableLabExercises.slice(0, -1).map((exercise) => [exercise.id]),
    )
    expect(auditLabExerciseCatalog(variableLabExercises)).toEqual(
      variableLabExercises.map((exercise) => ({
        exerciseId: exercise.id,
        errors: [],
        warnings: [],
      })),
    )
    expect(variableLabExercises.map((exercise) => variableLabEditorial[exercise.step].prompt))
      .toEqual(variableLabExercises.map((exercise) => exercise.prompt))
    expect(variableLabExercisesByStep.partial.solution.python).toBe('carburant = 60\nbatteries = 3')
  })

  it('flags missing action, field guidance, feedback, and a visual order that contradicts the Python', () => {
    const source = variableLabExercisesByStep.partial
    const broken = {
      ...source,
      instruction: 'Les valeurs principales sont fournies.',
      materials: {
        ...source.materials,
        fields: source.materials.fields.map((field) => ({ ...field, helper: '' })),
      },
      solution: {
        ...source.solution,
        visualLines: [...source.solution.visualLines].reverse(),
        commonErrors: [],
      },
      feedback: { ...source.feedback, error: 'Ce n’est pas correct.' },
    }

    const [audit] = auditLabExerciseCatalog([broken])
    expect(audit.errors).toEqual(expect.arrayContaining([
      'Au moins un champ ne précise pas quoi saisir.',
      'Aucune erreur réaliste ni feedback associé.',
      'Les cartes de la solution ne correspondent pas au Python attendu.',
    ]))
    expect(audit.warnings).toEqual(expect.arrayContaining([
      'Aucun verbe d’action explicite dans la consigne.',
      'Le feedback d’erreur est générique.',
    ]))
  })
})
