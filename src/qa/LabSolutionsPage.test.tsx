import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { variableLabExercises } from '../lab/variableLabExercises'
import { auditLabExerciseCatalog } from '../lab/labSpecification'
import { LabSolutionsPage } from './LabSolutionsPage'
import { getActivityAuditIssue, productionActivityEntries } from './activityContentAudit'

describe('Development lab solutions and pedagogical QA page', () => {
  afterEach(() => cleanup())

  it('shows all six exercises, exact learner prompts, materials, solutions, and human-review caveat', () => {
    render(<LabSolutionsPage />)

    expect(screen.getByRole('heading', { name: 'SOLUTIONS ET CONTRÔLE PÉDAGOGIQUE' })).toBeVisible()
    expect(screen.getAllByTestId('lab-solution-card')).toHaveLength(6)
    expect(screen.getByText('PIX possède 60 unités de carburant et 3 batteries.')).toBeVisible()
    expect(screen.getByText(/1\. Complète la première instruction avec le nombre 60\.\s*2\. Complète la seconde avec le nom batteries\./u)).toBeVisible()
    expect(screen.getByText(/carburant = 60[\s\S]*batteries = 3/u, { selector: 'code' })).toBeVisible()
    expect(screen.getByText(/les alertes automatiques sont des indices de relecture/i)).toBeVisible()
    expect(screen.getAllByRole('img', { name: /carte de solution/ }).length).toBeGreaterThan(0)
  })

  it('uses the same exercise definitions for the QA report and verifies no structural errors', () => {
    const audit = auditLabExerciseCatalog(variableLabExercises)
    render(<LabSolutionsPage />)

    expect(audit).toHaveLength(6)
    expect(audit.flatMap((exercise) => exercise.errors)).toEqual([])
    expect(screen.getAllByText('6', { selector: '.lab-solutions-metric strong' })).toHaveLength(3)
    expect(screen.getAllByText('0', { selector: '.lab-solutions-metric strong' })).toHaveLength(4)
  })

  it('filters by notion and error status, then restores every exercise with TOUT AFFICHER', async () => {
    const user = userEvent.setup()
    render(<LabSolutionsPage />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Notion' }), 'instructions')
    expect(screen.getByText('1 exercice affiché.')).toBeVisible()
    expect(screen.getAllByTestId('lab-solution-card')).toHaveLength(1)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Contrôle' }), 'errors')
    expect(screen.getByText('Aucun exercice ne correspond à ces filtres.')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'TOUT AFFICHER' }))
    expect(screen.getByText('6 exercices affichés.')).toBeVisible()
    expect(screen.getAllByTestId('lab-solution-card')).toHaveLength(6)
  })

  it('shows each exercise’s accessible field helper and its solution card families', () => {
    render(<LabSolutionsPage />)

    const missionFive = screen.getByRole('article', { name: /Complète le programme/ })
    expect(within(missionFive).getByText('Écris une valeur')).toBeVisible()
    expect(within(missionFive).getByText('Écris un nom de variable')).toBeVisible()
    expect(within(missionFive).getByRole('img', { name: /NOM batteries/ })).toBeVisible()
    expect(within(missionFive).getByRole('img', { name: /CONTENU 3/ })).toBeVisible()
  })

  it('covers all 119 production activities and filters clarity, contracts, functions, and human review', async () => {
    const user = userEvent.setup()
    render(<LabSolutionsPage />)

    expect(screen.getAllByTestId('production-audit-card')).toHaveLength(119)
    const productionMetrics = within(screen.getByRole('region', { name: 'Résumé de l’audit initial des activités de production' }))
    expect(productionMetrics.getByText('111')).toBeVisible()
    expect(productionMetrics.getByText('6')).toBeVisible()
    expect(productionMetrics.getByText('2')).toBeVisible()

    await user.selectOptions(screen.getByRole('combobox', { name: 'Clarté des activités de production' }), 'red')
    expect(screen.getByText('2 activités de production affichées.')).toBeVisible()
    expect(screen.getAllByTestId('production-audit-card')).toHaveLength(2)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtre du contrat pédagogique' }), 'parameters')
    expect(screen.getByText('1 activité de production affichée.')).toBeVisible()
    expect(screen.getAllByTestId('production-audit-card')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'TOUT AFFICHER LES ACTIVITÉS' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Portée des activités' }), 'functions')
    expect(screen.getByText('41 activités de production affichées.')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'TOUT AFFICHER LES ACTIVITÉS' }))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtre de validation humaine' }), 'awaiting-human')
    const awaitingHumanCount = productionActivityEntries.filter(({ activity }) => (
      getActivityAuditIssue(activity.id)?.filters.includes('awaiting-human')
    )).length
    expect(screen.getByText(`${awaitingHumanCount} activités de production affichées.`)).toBeVisible()
  })

  it('shows an implemented boss contract beside its original prompt and exact validation cases', async () => {
    const user = userEvent.setup()
    render(<LabSolutionsPage />)

    const boss = screen.getByRole('article', { name: 'Répartir le matériel' })
    await user.click(within(boss).getByText('Énoncé, matériel, validation, solution et revue'))

    expect(within(boss).getAllByText(/n ≥ 0/u).length).toBeGreaterThan(0)
    expect(within(boss).getAllByText(/Exemple : partager\(17, 5\) renvoie \(3, 2\)/u).length).toBeGreaterThan(0)
    expect(within(boss).getByText(/Écris partager\(n, capacite\), qui renvoie \(nombre_de_boites, reste\)\. La capacité est positive\./u)).toBeVisible()
    expect(within(boss).getByText(/assert partager\(17, 5\) == \(3, 2\)/u)).toBeVisible()
    expect(within(boss).getByText(/divmod\(n, capacite\)/u)).toBeVisible()
    expect(within(boss).getAllByText(/Implémenté · Testé techniquement · À valider humainement/u).length).toBeGreaterThan(0)
  })

  it('documents the old and progressive hints for the Variables Lab', async () => {
    const user = userEvent.setup()
    render(<LabSolutionsPage />)

    const firstExercise = screen.getByRole('article', { name: /J’assemble/ })
    await user.click(within(firstExercise).getByText('Avant / Après — rappel intégré'))
    expect(within(firstExercise).getByText('Place energie à gauche, = au milieu et 100 à droite.')).toBeVisible()
    const currentHints = firstExercise.querySelectorAll('.lab-solution-before-after p')
    expect(currentHints[2]).toHaveTextContent('Dans une instruction avec =, le nom de la variable se place à gauche.')
    expect(currentHints[3]).toHaveTextContent('La valeur mémorisée se place à droite de =.')
    expect(within(firstExercise).getAllByText(/Testé techniquement · À valider humainement/u).length).toBeGreaterThan(0)
  })
})
