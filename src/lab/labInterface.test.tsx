import { useState } from 'react'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { LabPythonResult } from '../engine/types'
import { VariableLab } from './VariableLab'
import {
  VARIABLE_LAB_STEPS,
  createVariableLabProgress,
  recordVariableLabAttempt,
  type VariableLabProgress,
} from './labModel'

const { runPythonLabMock } = vi.hoisted(() => ({
  runPythonLabMock: vi.fn<(...args: [string, string]) => Promise<LabPythonResult>>(),
}))

vi.mock('../engine/pythonRunner', () => ({ runPythonLab: runPythonLabMock }))

function progressBefore(): VariableLabProgress {
  let progress = createVariableLabProgress()
  for (const stage of VARIABLE_LAB_STEPS.slice(0, -1)) {
    progress = recordVariableLabAttempt(progress, stage, { passed: true }, 1000)
  }
  return progress
}

function progressAt(step: (typeof VARIABLE_LAB_STEPS)[number]): VariableLabProgress {
  let progress = createVariableLabProgress()
  for (const stage of VARIABLE_LAB_STEPS.slice(0, VARIABLE_LAB_STEPS.indexOf(step))) {
    progress = recordVariableLabAttempt(progress, stage, { passed: true }, 1000)
  }
  return { ...progress, currentStep: step }
}

function LabHarness({ initialProgress = createVariableLabProgress() }: { initialProgress?: VariableLabProgress }) {
  const [progress, setProgress] = useState(initialProgress)
  return (
    <VariableLab
      onClose={() => undefined}
      onContinue={() => undefined}
      onProgressChange={setProgress}
      progress={progress}
    />
  )
}

describe('PIX Variables Lab interface', () => {
  afterEach(() => cleanup())

  beforeEach(() => {
    runPythonLabMock.mockReset()
    runPythonLabMock.mockResolvedValue({
      state: 'success',
      output: '',
      variable: { exists: true, type: 'int', repr: '100' },
    })
  })

  it('starts focused on one line and reveals the result only after testing', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    expect(screen.getByRole('heading', { name: 'PIX n’a plus d’énergie.' })).toBeVisible()
    expect(screen.getByText('Donne 100 unités d’énergie à PIX.')).toBeVisible()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Étapes du laboratoire' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Ajouter la carte/ })).toHaveLength(3)
    expect(screen.getByRole('group', { name: 'Ligne unique' })).toHaveTextContent('Dépose une carte ici')
    expect(screen.queryByText('Autres actions')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Code Python généré')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Console Python')).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: '▶ Tester' })).toHaveLength(1)
    expect(screen.getByRole('button', { name: '▶ Tester' })).toBeEnabled()

    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByText('Il manque le nom energie.')).toBeVisible()
    expect(runPythonLabMock).not.toHaveBeenCalled()

    const namePiece = screen.getByRole('button', { name: /Ajouter la carte energie/ })
    namePiece.focus()
    await user.keyboard('{Enter}')
    await user.click(screen.getByRole('button', { name: /Ajouter la carte =/ }))
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByText('Il manque la valeur à mémoriser dans energie.')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /Ajouter la carte 100/ }))
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    await waitFor(() => expect(runPythonLabMock).toHaveBeenCalledWith('energie = 100', 'energie'))
    expect(screen.getByRole('heading', { name: '✓ Bien joué ! PIX reçoit 100 unités.' })).toBeVisible()
    expect(document.querySelector('.lab-challenge')?.textContent).toContain('energie : 0 → 100')
    expect(screen.getByLabelText('Code Python exécuté')).toHaveTextContent('energie = 100')
    expect(screen.getByText(/Une variable est un nom qui mémorise une valeur\. Ici, energie garde le nombre entier 100\./)).not.toBeVisible()
    await user.click(screen.getByText('Comprendre pourquoi'))
    expect(screen.getByText(/Une variable est un nom qui mémorise une valeur\. Ici, energie garde le nombre entier 100\./)).toBeVisible()
    expect(screen.getByRole('button', { name: 'Continuer' })).toBeVisible()
  })

  it('reveals the first reminder on demand and unlocks the next one after a failed attempt', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    expect(screen.queryByText('Dans une instruction avec =, le nom de la variable se place à gauche.')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Besoin d’un rappel ?' }))
    expect(screen.getByText('Dans une instruction avec =, le nom de la variable se place à gauche.')).toBeVisible()

    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByRole('button', { name: 'Afficher un autre indice' })).toBeVisible()
    expect(screen.queryByText('La valeur mémorisée se place à droite de =.')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Afficher un autre indice' }))
    expect(screen.getByText('La valeur mémorisée se place à droite de =.')).toBeVisible()
  })

  it('lets a learner remove a wrongly ordered card and recover without getting stuck', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    await user.click(screen.getByRole('button', { name: /Ajouter la carte 100/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte =/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByText('energie est le nom de la variable. Place-le à gauche de =.')).toBeVisible()
    expect(runPythonLabMock).not.toHaveBeenCalled()

    const firstCard = screen.getByRole('button', { name: /Sélectionner la carte 100 dans l’instruction/ })
    await user.click(firstCard)
    await user.click(screen.getByRole('button', { name: 'Retirer la carte 100 de l’instruction' }))
    expect(screen.getByText('La carte 100 a été retirée de la ligne 1.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: /Sélectionner la carte = dans l’instruction/ }))
    await user.click(screen.getByRole('button', { name: 'Retirer la carte = de l’instruction' }))
    await user.click(screen.getByRole('button', { name: /Sélectionner la carte energie dans l’instruction/ }))
    await user.click(screen.getByRole('button', { name: 'Retirer la carte energie de l’instruction' }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte =/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte 100/ }))
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    await waitFor(() => expect(runPythonLabMock).toHaveBeenCalledWith('energie = 100', 'energie'))
  })

  it('transfers to carburant = 60 as a single real Pyodide instruction', async () => {
    const user = userEvent.setup()
    runPythonLabMock.mockResolvedValue({
      state: 'success',
      output: '',
      variable: { exists: true, type: 'int', repr: '60' },
    })
    render(<LabHarness initialProgress={progressAt('transfer')} />)

    expect(screen.getByRole('heading', { name: 'Le réservoir doit contenir 60 unités.' })).toBeVisible()
    expect(screen.getByText('Écris une instruction avec carburant et 60.')).toBeVisible()
    expect(screen.getByRole('group', { name: 'Ligne unique' })).toHaveTextContent('Dépose une carte ici')
    expect(screen.queryByText('Aucune variable dans cette mission pour le moment')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Ajouter la carte carburant/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte =/ }))
    await user.click(screen.getByRole('button', { name: /Ajouter la carte 60/ }))
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))

    await waitFor(() => expect(runPythonLabMock).toHaveBeenCalledWith('carburant = 60', 'carburant'))
    expect(screen.getByText('Tu as réutilisé la même règle avec carburant.')).toBeVisible()
    expect(screen.getByRole('heading', { name: 'PIX doit d’abord mémoriser son énergie, puis l’afficher.' })).toBeVisible()
  })

  it('explains both mission 5 fields, rejects incorrect answers, then advances with a clean memory', async () => {
    const user = userEvent.setup()
    render(<LabHarness initialProgress={progressAt('partial')} />)

    expect(screen.getByRole('heading', { name: 'PIX possède 60 unités de carburant et 3 batteries.' })).toBeVisible()
    expect(screen.getByText(/1\. Complète la première instruction avec le nombre 60\.\s*2\. Complète la seconde avec le nom batteries\./u)).toBeVisible()
    expect(screen.getByText('Écris une valeur')).toBeVisible()
    expect(screen.getByText('Écris un nom de variable')).toBeVisible()

    const value = screen.getByRole('textbox', { name: 'Valeur de carburant' })
    const name = screen.getByRole('textbox', { name: 'Nom de variable' })
    await user.type(value, '59')
    await user.type(name, 'batteries')
    expect(screen.getByText(/carburant = 59[\s\S]*batteries = 3/u)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Valider' }))
    expect(screen.getByText('La première réponse doit être 60. Écris une valeur dans le premier champ, puis réessaie.')).toBeVisible()

    await user.clear(value)
    await user.type(value, '60')
    await user.clear(name)
    await user.type(name, 'battery')
    await user.click(screen.getByRole('button', { name: 'Valider' }))
    expect(screen.getByText('Écris exactement batteries, sans guillemets, dans le second champ.')).toBeVisible()

    await user.clear(name)
    await user.type(name, 'batteries')
    await user.click(screen.getByRole('button', { name: 'Valider' }))
    expect(screen.getByText('Tu as créé carburant = 60 et batteries = 3.')).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Crée la variable niveau avec la valeur 3.' })).toBeVisible()
    expect(screen.queryByText('60', { selector: '.lab-memory-value' })).not.toBeInTheDocument()
  })

  it('removes one selected card and keeps every edit undoable, redoable, and resettable', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    expect(screen.getByRole('button', { name: /Sélectionner la carte energie dans l’instruction/ })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Retirer la carte energie de l’instruction' }))
    expect(screen.getByText('La carte energie a été retirée de la ligne 1.')).toBeVisible()

    await user.click(screen.getByText('Autres actions'))
    await user.click(screen.getByRole('button', { name: /Annuler/ }))
    expect(screen.getByRole('button', { name: /Sélectionner la carte energie dans l’instruction/ })).toBeVisible()
    await user.click(screen.getByRole('button', { name: /Rétablir/ }))
    expect(screen.queryByRole('button', { name: /Sélectionner la carte energie dans l’instruction/ })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    await user.click(screen.getByRole('button', { name: 'Réinitialiser la construction' }))
    expect(screen.getByRole('group', { name: 'Ligne unique' })).toHaveTextContent('Dépose une carte ici')
  })

  it('lets keyboard users delete the focused card and announces the removed card and line', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    screen.getByRole('button', { name: /Sélectionner la carte energie dans l’instruction/ }).focus()
    await user.keyboard('{Delete}')

    expect(screen.getByText('La carte energie a été retirée de la ligne 1.')).toBeVisible()
    expect(screen.getByRole('group', { name: 'Ligne unique' })).toHaveFocus()
  })

  it('keeps only the 20 most recent edits in the session history', async () => {
    const user = userEvent.setup()
    render(<LabHarness />)

    for (let index = 0; index < 21; index += 1) {
      await user.click(screen.getByRole('button', { name: /Ajouter la carte energie/ }))
    }
    await user.click(screen.getByText('Autres actions'))
    for (let index = 0; index < 20; index += 1) {
      await user.click(screen.getByRole('button', { name: /Annuler/ }))
    }

    expect(within(screen.getByRole('group', { name: 'Ligne unique' })).getAllByRole('button', { name: /Sélectionner la carte energie/ })).toHaveLength(1)
    expect(screen.getByRole('button', { name: /Annuler/ })).toBeDisabled()
  }, 20_000)

  it('records line reordering in the editor history and keeps structural edits unavailable', async () => {
    const user = userEvent.setup()
    render(<LabHarness initialProgress={progressAt('overwrite')} />)
    const lines = within(screen.getByRole('list', { name: 'Instructions Python dans leur ordre d’exécution' }))
    const codeByLine = () => lines.getAllByRole('listitem').map((line) => (
      [...line.querySelectorAll<HTMLElement>('[data-code]')].map((card) => card.dataset.code).join('')
    ))
    expect(lines.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.queryByRole('button', { name: /Ajouter la carte/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Insérer une ligne/ })).not.toBeInTheDocument()

    await user.click(screen.getByText('Actions de la ligne 3'))
    await user.click(screen.getByRole('button', { name: 'Déplacer la ligne 3 vers le haut' }))
    expect(codeByLine()).toEqual(['energie=80', 'energie=50', 'print(energie)'])
    await user.click(screen.getByText('Autres actions'))
    await user.click(screen.getByRole('button', { name: /Annuler/ }))
    expect(codeByLine()).toEqual(['energie=80', 'print(energie)', 'energie=50'])
    await user.click(screen.getByRole('button', { name: /Rétablir/ }))
    expect(codeByLine()[1]).toBe('energie=50')
  })

  it('uses CARTE consistently in learner-facing copy across all six stages', () => {
    for (const step of VARIABLE_LAB_STEPS) {
      cleanup()
      render(<LabHarness initialProgress={progressAt(step)} />)
      expect(document.body.textContent).not.toMatch(/\b(?:pièces?|blocs?|tokens?|objets?)\b/iu)
    }
  })

  it('offers card removal in both one-line construction stages', async () => {
    const user = userEvent.setup()
    const cardStages = [
      {
        step: 'discover' as const,
        select: /Ajouter la carte energie/,
        placedCard: /Sélectionner la carte energie dans l’instruction/,
        remove: 'Retirer la carte energie de l’instruction',
        announcement: 'La carte energie a été retirée de la ligne 1.',
      },
      {
        step: 'transfer' as const,
        select: /Ajouter la carte carburant/,
        placedCard: /Sélectionner la carte carburant dans l’instruction/,
        remove: 'Retirer la carte carburant de l’instruction',
        announcement: 'La carte carburant a été retirée de la ligne 1.',
      },
    ]

    for (const { step, select, placedCard, remove, announcement } of cardStages) {
      cleanup()
      render(<LabHarness initialProgress={progressAt(step)} />)
      expect(screen.queryByText('Autres actions')).not.toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: select }))

      const removeButton = screen.getByRole('button', { name: remove })
      expect(removeButton).toBeVisible()
      await user.click(removeButton)
      expect(screen.getByText(announcement)).toBeVisible()
      await user.click(screen.getByText('Autres actions'))
      await user.click(screen.getByRole('button', { name: /Annuler/ }))
      await user.click(screen.getByRole('button', { name: placedCard }))
      expect(screen.getByRole('button', { name: remove })).toBeVisible()
    }
  }, 20_000)

  it('reveals code after testing and supports keyboard reordering in the two-line mission', async () => {
    const user = userEvent.setup()
    runPythonLabMock.mockImplementation(async (code) => code === 'print(energie)'
      ? {
          state: 'python-error',
          output: '',
          error: "NameError: name 'energie' is not defined",
          variable: { exists: false, type: null, repr: null },
        }
      : {
          state: 'success',
          output: code.includes('print(energie)') ? '80' : '',
          variable: { exists: true, type: 'int', repr: '80' },
        })
    render(<LabHarness initialProgress={progressAt('understand')} />)

    expect(screen.queryByLabelText('Code Python généré')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Ajouter la carte/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Insérer une ligne après la ligne 1' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByText('Place energie = 80 avant print(energie), puis exécute les deux instructions.')).toBeVisible()
    expect(screen.getByLabelText('Code Python généré').textContent).toBe('print(energie)\nenergie = 80')

    await user.click(screen.getByText('Actions de la ligne 2'))
    const moveUp = screen.getByRole('button', { name: 'Déplacer la ligne 2 vers le haut' })
    moveUp.focus()
    await user.keyboard('{Enter}')
    expect(screen.queryByLabelText('Code Python généré')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    expect(screen.getByLabelText('Code Python généré').textContent).toBe('energie = 80\nprint(energie)')

    await user.click(await screen.findByRole('button', { name: '▶ Exécuter la suite' }))
    await waitFor(() => expect(runPythonLabMock).toHaveBeenLastCalledWith('energie = 80\nprint(energie)', 'energie'))
    expect(screen.getByRole('heading', { name: 'PIX reçoit d’abord 80 unités, puis sa réserve passe à 50.' })).toBeVisible()
  })

  it('preloads three lines for overwrite, reveals memory after execution, and checks the prediction', async () => {
    const user = userEvent.setup()
    runPythonLabMock.mockImplementation(async (code) => {
      const value = code.includes('energie = 50') ? '50' : '80'
      return {
        state: 'success',
        output: code.includes('print(energie)') ? value : '',
        variable: { exists: true, type: 'int', repr: value },
      }
    })
    render(<LabHarness initialProgress={progressAt('overwrite')} />)

    expect(screen.queryByLabelText('Code Python généré')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Ajouter la carte/ })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Mémoire de PIX pour la mission en cours')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Insérer une ligne/ })).not.toBeInTheDocument()

    await user.click(screen.getByText('Actions de la ligne 3'))
    await user.click(screen.getByRole('button', { name: 'Déplacer la ligne 3 vers le haut' }))
    expect(screen.queryByLabelText('Code Python généré')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '▶ Tester' }))
    await user.click(await screen.findByRole('button', { name: '▶ Exécuter la suite' }))
    await user.click(await screen.findByRole('button', { name: '▶ Exécuter la suite' }))
    await waitFor(() => expect(runPythonLabMock).toHaveBeenLastCalledWith(
      'energie = 80\nenergie = 50\nprint(energie)',
      'energie',
    ))
    expect(screen.getByText('Mémoire : 80 → 50')).toBeVisible()
    expect(screen.getByText('Lecture energie → 50')).toBeVisible()
    expect(screen.getByLabelText('Console Python')).toHaveTextContent('50')
    await user.click(screen.getByRole('button', { name: /^80$/ }))
    expect(screen.getByText('La console affiche 50. Lis le résultat et choisis la même valeur.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: /^50$/ }))
    expect(screen.getByText('Tu as placé la nouvelle valeur avant print : la mémoire passe de 80 à 50, puis Python affiche 50.')).toBeVisible()
    expect(screen.getByRole('heading', { name: 'PIX possède 60 unités de carburant et 3 batteries.' })).toBeVisible()
  }, 20_000)

  it('uses the Pyodide runner and checks autonomous variable value and type', async () => {
    const user = userEvent.setup()
    runPythonLabMock.mockResolvedValue({
      state: 'success',
      output: '',
      variable: { exists: true, type: 'int', repr: '3' },
    })
    render(<LabHarness initialProgress={progressBefore()} />)

    const pythonEditor = screen.getByRole('textbox', { name: 'Ton programme Python' })
    await user.clear(pythonEditor)
    await user.type(pythonEditor, 'niveau = 3')
    await user.click(screen.getByRole('button', { name: 'Exécuter avec Python' }))

    await waitFor(() => {
      expect(runPythonLabMock).toHaveBeenCalledWith('niveau = 3', 'niveau')
      expect(screen.getByText('Tu as créé et vérifié la variable avec le vrai moteur Python.')).toBeVisible()
    })
    expect(screen.getAllByText('TYPE · int').length).toBeGreaterThan(0)
  })

  it('keeps every mission prompt concise', () => {
    for (const step of VARIABLE_LAB_STEPS) {
      cleanup()
      render(<LabHarness initialProgress={progressAt(step)} />)
      const instruction = document.querySelector('.lab-challenge > h3')?.textContent?.trim()

      expect(instruction).toBeTruthy()
      expect(instruction?.split(/\s+/u).length).toBeLessThanOrEqual(25)
    }
  })

  it('explains that == compares instead of assigning when Python did not create the target variable', async () => {
    const user = userEvent.setup()
    runPythonLabMock.mockResolvedValueOnce({
      state: 'success',
      output: '',
      variable: { exists: false, type: null, repr: null },
    }).mockResolvedValue({
      state: 'success',
      output: '',
      variable: { exists: true, type: 'int', repr: '3' },
    })
    render(<LabHarness initialProgress={progressBefore()} />)

    const editor = screen.getByRole('textbox', { name: 'Ton programme Python' })
    await user.type(editor, 'niveau == 3')
    await user.click(screen.getByRole('button', { name: 'Exécuter avec Python' }))

    await waitFor(() => {
      expect(screen.getByText('= donne une valeur; == compare. Remplace == par =, puis exécute le programme.')).toBeVisible()
    })
    await user.clear(editor)
    await user.type(editor, 'niveau = 3')
    await user.click(screen.getByRole('button', { name: 'Exécuter avec Python' }))
    await waitFor(() => expect(screen.getByText('Tu as créé et vérifié la variable avec le vrai moteur Python.')).toBeVisible())
    expect(screen.getByText(/6 \/ 6 étapes/)).toBeVisible()
  })
})
