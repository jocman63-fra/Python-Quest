import { useMemo, useRef, useState } from 'react'
import { courseForSkill } from '../content/courses'
import { LabCard } from '../lab/LabCard'
import { auditLabExerciseCatalog, type LabDifficulty, type LabNotion } from '../lab/labSpecification'
import { variableLabExercises } from '../lab/variableLabExercises'
import {
  getActivityAuditIssue,
  getActivityClarity,
  getActivityFunctionIds,
  getAutomaticEditorialWarnings,
  productionActivityEntries,
  type ActivityAuditFilter,
  type ClarityStatus,
} from './activityContentAudit'
import './labSolutions.css'

type StatusFilter = 'all' | 'errors' | 'warnings'
type ClarityFilter = 'all' | ClarityStatus
type ActivityScopeFilter = 'all' | 'boss' | 'functions'

const notionLabels: Record<LabNotion, string> = {
  instructions: 'Instructions',
  variables: 'Variables',
  types: 'Types',
  calculations: 'Calculs',
  comparisons: 'Comparaisons',
  conditions: 'Conditions',
  loops: 'Boucles',
  functions: 'Fonctions',
  procedures: 'Procédures',
  parameters: 'Paramètres',
  'function-calls': 'Appels de fonctions',
  return: 'return',
  lists: 'Listes',
  dictionaries: 'Dictionnaires',
  debugging: 'Débogage',
}

const difficultyLabels: Record<LabDifficulty, string> = {
  discovery: 'Découverte',
  practice: 'Entraînement',
  transfer: 'Transfert',
  autonomy: 'Autonomie',
}

const labEditorialReviews: Record<number, { priority: string; summary: string; beforeHint: string }> = {
  1: {
    priority: 'P1',
    summary: 'L’aide décrit exactement la position des trois cartes; rappel et réponse se confondent.',
    beforeHint: 'Place energie à gauche, = au milieu et 100 à droite.',
  },
  2: {
    priority: 'P2',
    summary: 'Le rappel répète le patron entier de l’affectation alors que le transfert porte sur un nouveau nom.',
    beforeHint: 'Place le nom à gauche, = au milieu et le nombre à droite.',
  },
  3: {
    priority: 'P1',
    summary: 'L’aide donne l’ordre correct des deux instructions.',
    beforeHint: 'Place energie = 80 avant print(energie), puis exécute les deux lignes.',
  },
  4: {
    priority: 'P1',
    summary: 'L’aide donne la ligne à placer juste avant l’affichage.',
    beforeHint: 'La ligne energie = 50 doit se trouver juste avant print(energie).',
  },
  5: {
    priority: 'P2',
    summary: 'L’aide répète la valeur et le nom exacts à entrer dans les champs.',
    beforeHint: 'Écris 60 dans le premier champ et batteries dans le second.',
  },
  6: {
    priority: 'P2',
    summary: 'L’aide de syntaxe est très directe pour une étape intitulée autonomie.',
    beforeHint: 'Écris une instruction complète : un nom, =, puis le nombre 3.',
  },
}

function isMissingSolution(exercise: (typeof variableLabExercises)[number]) {
  return !exercise.solution.python.trim()
    || exercise.solution.expectedVariables.length === 0
    || !exercise.solution.explanation.trim()
}

function isMissingFeedback(exercise: (typeof variableLabExercises)[number]) {
  return !exercise.feedback.success.trim()
    || !exercise.feedback.error.trim()
    || exercise.solution.commonErrors.length === 0
}

export function LabSolutionsPage() {
  const [labFilter, setLabFilter] = useState('all')
  const [notionFilter, setNotionFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [labClarityFilter, setLabClarityFilter] = useState<ClarityFilter>('all')
  const [clarityFilter, setClarityFilter] = useState<ClarityFilter>('all')
  const [activityScopeFilter, setActivityScopeFilter] = useState<ActivityScopeFilter>('all')
  const [contractFilter, setContractFilter] = useState<ActivityAuditFilter | 'all'>('all')
  const [humanReviewFilter, setHumanReviewFilter] = useState<'all' | 'awaiting-human'>('all')
  const catalogRef = useRef<HTMLElement>(null)
  const audits = useMemo(() => auditLabExerciseCatalog(variableLabExercises), [])
  const auditById = useMemo(() => new Map(audits.map((audit) => [audit.exerciseId, audit])), [audits])
  const functionIds = useMemo(() => getActivityFunctionIds(), [])
  const visibleProductionActivities = productionActivityEntries.filter(({ activity }) => {
    const clarity = getActivityClarity(activity.id)
    const issue = getActivityAuditIssue(activity.id)
    const isBoss = activity.type === 'code' && activity.level === 'boss'
    if (clarityFilter !== 'all' && clarity !== clarityFilter) return false
    if (activityScopeFilter === 'boss' && !isBoss) return false
    if (activityScopeFilter === 'functions' && !functionIds.has(activity.id)) return false
    if (contractFilter !== 'all' && !issue?.filters.includes(contractFilter)) return false
    if (humanReviewFilter === 'awaiting-human' && !issue?.filters.includes('awaiting-human')) return false
    return true
  })
  const missingSolutionCount = variableLabExercises.filter(isMissingSolution).length
  const missingFeedbackCount = variableLabExercises.filter(isMissingFeedback).length
  const verifiedCount = variableLabExercises.filter((exercise) => (
    (auditById.get(exercise.id)?.errors.length ?? 0) === 0
  )).length
  const errorExerciseCount = audits.filter((audit) => audit.errors.length > 0).length
  const warningCount = audits.reduce((total, audit) => total + audit.warnings.length, 0)
  const noTransferCount = variableLabExercises.filter((exercise) => !exercise.transfer).length
  const productionClarityCounts = productionActivityEntries.reduce(
    (counts, { activity }) => {
      counts[getActivityClarity(activity.id)] += 1
      return counts
    },
    { green: 0, orange: 0, red: 0 } satisfies Record<ClarityStatus, number>,
  )
  const laboratories = [...new Set(variableLabExercises.map((exercise) => exercise.labTitle))]
  const notions = [...new Set(variableLabExercises.map((exercise) => exercise.notion))]
  const difficulties = [...new Set(variableLabExercises.map((exercise) => exercise.difficulty))]
  const visibleExercises = variableLabExercises.filter((exercise) => {
    const audit = auditById.get(exercise.id)
    if (labFilter !== 'all' && exercise.labTitle !== labFilter) return false
    if (notionFilter !== 'all' && exercise.notion !== notionFilter) return false
    if (difficultyFilter !== 'all' && exercise.difficulty !== difficultyFilter) return false
    if (labClarityFilter !== 'all' && labClarityFilter !== 'orange') return false
    if (statusFilter === 'errors' && !audit?.errors.length) return false
    if (statusFilter === 'warnings' && !audit?.warnings.length) return false
    return true
  })

  function showAllExercises() {
    setLabFilter('all')
    setNotionFilter('all')
    setDifficultyFilter('all')
    setStatusFilter('all')
    setLabClarityFilter('all')
    setClarityFilter('all')
    setActivityScopeFilter('all')
    setContractFilter('all')
    setHumanReviewFilter('all')
    if (typeof catalogRef.current?.scrollIntoView === 'function') {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function showAllProductionActivities() {
    setClarityFilter('all')
    setActivityScopeFilter('all')
    setContractFilter('all')
    setHumanReviewFilter('all')
  }

  return (
    <main className="lab-solutions-page">
      <header className="lab-solutions-header">
        <p className="lab-solutions-eyebrow">Outil local · développement uniquement</p>
        <h1>SOLUTIONS ET CONTRÔLE PÉDAGOGIQUE</h1>
        <p>
          Cet outil conserve les versions avant et après intégration, les contrats, les validations et les solutions.
          Les alertes automatiques sont des indices de relecture, jamais une preuve qu’un élève comprend.
        </p>
        <a href="./">Retour à Python Quest</a>
      </header>

      <section aria-label="Résumé de l’audit initial des activités de production" className="lab-solutions-metrics">
        <Metric label="Activités de production auditées" value={productionActivityEntries.length} />
        <Metric label="Clarté initiale · Vert" value={productionClarityCounts.green} />
        <Metric label="Clarté initiale · Orange" value={productionClarityCounts.orange} />
        <Metric label="Clarté initiale · Rouge" value={productionClarityCounts.red} />
        <Metric label="Boss" value={productionActivityEntries.filter(({ activity }) => activity.type === 'code' && activity.level === 'boss').length} />
        <Metric label="Liées aux fonctions" value={functionIds.size} />
      </section>

      <section aria-label="Filtres des activités de production" className="lab-solutions-filters">
        <label>
          Clarté
          <select aria-label="Clarté des activités de production" onChange={(event) => setClarityFilter(event.target.value as ClarityFilter)} value={clarityFilter}>
            <option value="all">Tous les statuts</option>
            <option value="green">Vert</option>
            <option value="orange">Orange</option>
            <option value="red">Rouge</option>
          </select>
        </label>
        <label>
          Activités
          <select aria-label="Portée des activités" onChange={(event) => setActivityScopeFilter(event.target.value as ActivityScopeFilter)} value={activityScopeFilter}>
            <option value="all">Toutes</option>
            <option value="boss">Boss</option>
            <option value="functions">Fonctions</option>
          </select>
        </label>
        <label>
          Contrat à vérifier
          <select aria-label="Filtre du contrat pédagogique" onChange={(event) => setContractFilter(event.target.value as ActivityAuditFilter | 'all')} value={contractFilter}>
            <option value="all">Tous les contrats</option>
            <option value="parameters">Paramètres non expliqués</option>
            <option value="variables">Variables non expliquées</option>
            <option value="result">Résultat ambigu</option>
            <option value="example">Exemple absent ou à réaligner</option>
            <option value="validator">Validateur non aligné</option>
          </select>
        </label>
        <label>
          Validation humaine
          <select aria-label="Filtre de validation humaine" onChange={(event) => setHumanReviewFilter(event.target.value as 'all' | 'awaiting-human')} value={humanReviewFilter}>
            <option value="all">Toutes</option>
            <option value="awaiting-human">À valider humainement</option>
          </select>
        </label>
        <button onClick={showAllProductionActivities} type="button">TOUT AFFICHER LES ACTIVITÉS</button>
      </section>

      <p aria-live="polite" className="lab-solutions-count">
        {visibleProductionActivities.length} activité{visibleProductionActivities.length === 1 ? '' : 's'} de production affichée{visibleProductionActivities.length === 1 ? '' : 's'}.
      </p>

      <section aria-label="Catalogue complet des activités de production" className="lab-solutions-catalog" ref={catalogRef}>
        {visibleProductionActivities.map((entry) => (
          <ProductionActivityCard entry={entry} key={entry.activity.id} />
        ))}
      </section>

      <h2 className="lab-solutions-section-heading">Laboratoire Variables · six exercices locaux</h2>
      <section aria-label="Résumé du contrôle automatique" className="lab-solutions-metrics">
        <Metric label="Exercices" value={variableLabExercises.length} />
        <Metric label="Vérifiés · cohérence" value={verifiedCount} />
        <Metric label="Exercices avec erreurs" value={errorExerciseCount} />
        <Metric label="Avertissements pédagogiques" value={warningCount} />
        <Metric label="Sans solution" value={missingSolutionCount} />
        <Metric label="Sans feedback" value={missingFeedbackCount} />
        <Metric label="Sans transfert dédié" value={noTransferCount} />
      </section>

      <section aria-label="Filtres des exercices" className="lab-solutions-filters">
        <label>
          Laboratoire
          <select onChange={(event) => setLabFilter(event.target.value)} value={labFilter}>
            <option value="all">Tous</option>
            {laboratories.map((laboratory) => <option key={laboratory} value={laboratory}>{laboratory}</option>)}
          </select>
        </label>
        <label>
          Notion
          <select onChange={(event) => setNotionFilter(event.target.value)} value={notionFilter}>
            <option value="all">Toutes</option>
            {notions.map((notion) => <option key={notion} value={notion}>{notionLabels[notion]}</option>)}
          </select>
        </label>
        <label>
          Difficulté
          <select onChange={(event) => setDifficultyFilter(event.target.value)} value={difficultyFilter}>
            <option value="all">Toutes</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>{difficultyLabels[difficulty]}</option>
            ))}
          </select>
        </label>
        <label>
          Clarté
          <select aria-label="Clarté des exercices du laboratoire" onChange={(event) => setLabClarityFilter(event.target.value as ClarityFilter)} value={labClarityFilter}>
            <option value="all">Tous les statuts</option>
            <option value="green">Vert</option>
            <option value="orange">Orange</option>
            <option value="red">Rouge</option>
          </select>
        </label>
        <label>
          Contrôle
          <select onChange={(event) => setStatusFilter(event.target.value as StatusFilter)} value={statusFilter}>
            <option value="all">Tous</option>
            <option value="errors">Erreurs</option>
            <option value="warnings">Avertissements</option>
          </select>
        </label>
        <button onClick={showAllExercises} type="button">TOUT AFFICHER</button>
      </section>

      <p aria-live="polite" className="lab-solutions-count">
        {visibleExercises.length} exercice{visibleExercises.length === 1 ? '' : 's'} affiché{visibleExercises.length === 1 ? '' : 's'}.
      </p>

      <section aria-label="Catalogue des exercices" className="lab-solutions-catalog">
        {visibleExercises.length === 0 && <p>Aucun exercice ne correspond à ces filtres.</p>}
        {visibleExercises.map((exercise) => {
          const audit = auditById.get(exercise.id)
          const editorialReview = labEditorialReviews[exercise.number]
          return (
            <article aria-labelledby={`${exercise.id}-title`} className="lab-solution-card" data-testid="lab-solution-card" key={exercise.id}>
              <header className="lab-solution-card__header">
                <p>{exercise.labTitle} · Mission {exercise.number}</p>
                <h2 id={`${exercise.id}-title`}>{exercise.title}</h2>
                <dl>
                  <div><dt>Notion</dt><dd>{notionLabels[exercise.notion]}</dd></div>
                  <div><dt>Difficulté</dt><dd>{difficultyLabels[exercise.difficulty]}</dd></div>
                  <div>
                    <dt>Prérequis</dt>
                    <dd>{exercise.prerequisites.length ? exercise.prerequisites.join(', ') : 'Aucun'}</dd>
                  </div>
                </dl>
                <p className={audit?.errors.length ? 'lab-audit-error' : 'lab-audit-ok'}>
                  Cohérence automatique : {audit?.errors.length ? `${audit.errors.length} erreur(s)` : 'vérifiée'}
                  {audit?.warnings.length ? ` · ${audit.warnings.length} avertissement(s)` : ''}
                </p>
                <p className="lab-audit-review">
                  Clarté : Orange · {editorialReview.priority} · Implémenté · Testé techniquement · À valider humainement
                </p>
              </header>

              <section>
                <h3>Énoncé actuel</h3>
                <p>{exercise.prompt}</p>
                <p className="lab-solution-instruction">{exercise.instruction}</p>
              </section>

              <details className="lab-solution-before-after">
                <summary>Avant / Après — rappel intégré</summary>
                <h3>Diagnostic de clarté</h3>
                <p>{editorialReview.summary}</p>
                <h3>Rappel avant intégration</h3>
                <p>{editorialReview.beforeHint}</p>
                <h3>Aides actuelles</h3>
                <p>Sur demande : {exercise.hint}</p>
                {exercise.hintAfterFailure && <p>Après un essai incorrect : {exercise.hintAfterFailure}</p>}
                <p>La consigne et l’action demandée sont restées inchangées.</p>
                <p><strong>Statut :</strong> Implémenté · Testé techniquement · À valider humainement.</p>
              </details>

              <section>
                <h3>Matériel</h3>
                <h4>Cartes disponibles</h4>
                {exercise.materials.cards.length ? (
                  <div aria-label={`Cartes disponibles pour la mission ${exercise.number}`} className="lab-solution-card-bank">
                    {exercise.materials.cards.map((card) => (
                      <LabCard
                        ariaLabel={`carte disponible dans la mission ${exercise.number}`}
                        block={card}
                        density="bank"
                        displayOnly
                        key={card.id}
                      />
                    ))}
                  </div>
                ) : <p>Aucune carte : cette mission se fait avec des champs ou du code Python.</p>}
                {exercise.materials.slots.length > 0 && (
                  <p>Emplacements : {exercise.materials.slots.join(' · ')}</p>
                )}
                <h4>Champs à compléter</h4>
                {exercise.materials.fields.length ? (
                  <ul>
                    {exercise.materials.fields.map((field) => (
                      <li key={field.id}>
                        <div>
                          {field.prefix ? <code>{field.prefix} [champ]</code> : null}
                          {field.prefix && field.suffix ? ' ' : ''}
                          {field.suffix ? <code>[champ] {field.suffix}</code> : null}
                          {!field.prefix && !field.suffix ? field.label : null}
                        </div>
                        <p>{field.helper}</p>
                      </li>
                    ))}
                  </ul>
                ) : <p>Aucun champ de saisie séparé.</p>}
                <h4>Éléments fournis</h4>
                <ul>
                  {[...exercise.materials.supplied, ...exercise.initial.supplied].map((item, index) => (
                    <li key={`${exercise.id}-provided-${index}`}>{item}</li>
                  ))}
                </ul>
                <h4>Aides disponibles</h4>
                <ul>{exercise.materials.aids.map((aid) => <li key={aid}>{aid}</li>)}</ul>
              </section>

              <section>
                <h3>Solution visuelle</h3>
                {exercise.solution.visualLines.some((line) => line.length > 0) ? (
                  <div aria-label={`Solution visuelle de la mission ${exercise.number}`} className="lab-solution-visual">
                    {exercise.solution.visualLines.map((line, lineIndex) => (
                      <div aria-label={`Instruction ${lineIndex + 1}`} className="lab-solution-line" key={`${exercise.id}-line-${lineIndex}`}>
                        {line.map((card, cardIndex) => (
                          <LabCard
                            ariaLabel={`carte de solution, instruction ${lineIndex + 1}`}
                            block={card}
                            density="bank"
                            displayOnly
                            key={`${card.id}-${cardIndex}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                ) : <p>Pas de cartes : la solution est écrite directement en Python.</p>}
              </section>

              <section>
                <h3>Solution Python</h3>
                <pre><code>{exercise.solution.python}</code></pre>
              </section>

              <section>
                <h3>Résultat attendu</h3>
                <p>{exercise.feedback.observableResult}</p>
                <h4>Variables créées</h4>
                <ul>
                  {exercise.solution.expectedVariables.map((variable) => (
                    <li key={variable.name}>
                      <code>{variable.name}</code> = <code>{variable.repr}</code> · type <code>{variable.type}</code>
                    </li>
                  ))}
                </ul>
                <h4>Contenu de la mémoire</h4>
                <ul>
                  {exercise.solution.expectedVariables.map((variable) => (
                    <li key={`memory-${variable.name}`}>
                      <code>{variable.name}</code> : <code>{variable.repr}</code>
                      {variable.previousValue ? ` (remplace ${variable.previousValue})` : ''}
                    </li>
                  ))}
                </ul>
                <h4>Sortie console</h4>
                <p>{exercise.solution.consoleOutput ?? 'Aucune : ces instructions ne contiennent pas print.'}</p>
              </section>

              <section>
                <h3>Explication</h3>
                <p>{exercise.solution.explanation}</p>
              </section>

              <section>
                <h3>Erreurs fréquentes</h3>
                <ul className="lab-solution-errors">
                  {exercise.solution.commonErrors.map((error) => (
                    <li key={`${exercise.id}-${error.attempt}`}>
                      <p><strong>Essai incorrect :</strong> {error.attempt}</p>
                      <p><strong>Feedback du jeu :</strong> {error.feedback}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Transition</h3>
                <p>{exercise.solution.transition}</p>
                <p>Transfert dédié : {exercise.transfer ? 'oui' : 'non'}</p>
              </section>
            </article>
          )
        })}
      </section>

      <footer className="lab-solutions-footer">
        <p>Les résultats ci-dessus attestent seulement de contrôles automatiques de cohérence et d’exécution.</p>
        <p>La compréhension des consignes et le confort de lecture doivent encore être confirmés par des personnes.</p>
      </footer>
    </main>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="lab-solutions-metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

const clarityLabels: Record<ClarityStatus, string> = {
  green: 'Vert · audit initial',
  orange: 'Orange · audit initial',
  red: 'Rouge · audit initial',
}

const auditFilterLabels: Record<ActivityAuditFilter, string> = {
  parameters: 'Paramètres',
  variables: 'Variables',
  result: 'Résultat',
  example: 'Exemple',
  validator: 'Validateur',
  'awaiting-human': 'Validation humaine requise',
}

function ProductionActivityCard({ entry }: { entry: (typeof productionActivityEntries)[number] }) {
  const [isOpen, setIsOpen] = useState(false)
  const { activity, world, campaign, order, reference } = entry
  const issue = getActivityAuditIssue(activity.id)
  const clarity = getActivityClarity(activity.id)
  const warnings = getAutomaticEditorialWarnings(entry)
  const course = courseForSkill(activity.skill)
  const isBoss = activity.type === 'code' && activity.level === 'boss'
  const isQuiz = activity.type === 'quiz'
  const issueHeadingId = `${activity.id}-audit-title`
  const afterPrompt = isQuiz
    ? [activity.heading, activity.intro, activity.prompt].join('\n')
    : [activity.heading, activity.intro, activity.goal].join('\n')

  return (
    <article aria-labelledby={issueHeadingId} className={`production-audit-card production-audit-card--${clarity}`} data-testid="production-audit-card">
      <header className="production-audit-card__header">
        <p>{campaign} · {world.title} · activité {order} · {activity.type}{isBoss ? ' · Boss' : ''}</p>
        <h2 id={issueHeadingId}>{activity.title}</h2>
        <p className="production-audit-card__status">
          <strong>Clarté : {clarityLabels[clarity]}</strong>
          {issue && <> · {issue.priority} · Intégré · {issue.technicalStatus === 'passed' ? 'Testé techniquement' : 'À tester techniquement'} · À valider humainement</>}
        </p>
        <p><strong>ID :</strong> <code>{activity.id}</code> · <strong>Compétence :</strong> <code>{activity.skill}</code></p>
        <p><strong>Cours associé :</strong> <code>{course?.id ?? 'aucun cours lié à cette compétence'}</code></p>
      </header>

      <details onToggle={(event) => setIsOpen(event.currentTarget.open)}>
        <summary>Énoncé, matériel, validation, solution et revue</summary>
        {isOpen && <>
        <section>
          <h3>Contexte du monde</h3>
          <p>{world.story}</p>
        </section>

        <section>
          <h3>Énoncé actuel</h3>
          <p><strong>{activity.heading}</strong></p>
          <p>{activity.intro}</p>
          {isQuiz ? (
            <>
              <p>{activity.prompt}</p>
              <ol>
                {activity.options?.map((option, index) => <li key={`${activity.id}-option-${index}`}>{option.text}</li>)}
              </ol>
              <p><strong>Explication affichée :</strong> {activity.explanation}</p>
            </>
          ) : (
            <>
              <p><strong>Objectif :</strong> {activity.goal}</p>
              {activity.microLesson && <p><strong>Leçon associée :</strong> {activity.microLesson}</p>}
              {'hint' in activity && activity.hint && (
                <p><strong>{isBoss ? 'Indice existant (non affiché pour ce boss)' : 'Indice'} :</strong> {activity.hint}</p>
              )}
            </>
          )}
        </section>

        <section>
          <h3>Matériel fourni et exemple</h3>
          {!isQuiz && (
            <>
              <h4>Starter</h4>
              <pre><code>{activity.starter}</code></pre>
              {activity.stdin && <p><strong>Entrée :</strong> <code>{activity.stdin}</code></p>}
              {activity.example && <>
                <h4>Exemple indépendant</h4>
                <pre><code>{activity.example}</code></pre>
              </>}
            </>
          )}
          {isQuiz && <p>Question à choix; aucun starter de code fourni.</p>}
        </section>

        <section>
          <h3>Validation et tests</h3>
          {!isQuiz ? (
            <>
              <p>Mode : <code>{activity.validation.mode}</code></p>
              <p><strong>Cas testés par le validateur :</strong></p>
              <pre><code>{activity.validation.checks}</code></pre>
              {activity.validation.stdout && (
                <p>Sortie attendue ({activity.validation.stdout.match}) : <code>{activity.validation.stdout.expected}</code></p>
              )}
            </>
          ) : (
            <p>Réponses validées : {activity.validation.acceptedAnswers.join(', ')}</p>
          )}
          <p><strong>Source :</strong> catalogue de contenu et fixtures de référence du projet; affichage en lecture seule.</p>
        </section>

        <section>
          <h3>Solution de référence</h3>
          {reference ? (
            <>
              <pre><code>{reference.solution}</code></pre>
              {reference.variants?.map((variant, index) => (
                <pre key={`${activity.id}-variant-${index}`}><code>{variant}</code></pre>
              ))}
            </>
          ) : (
            <p>Aucune fixture de solution n’est associée à cette activité.</p>
          )}
        </section>

        <section className="production-audit-card__before-after">
          <h3>Avant / Après — intégration éditoriale</h3>
          <h4>Motif</h4>
          <p>{issue?.reason ?? 'Aucune modification enregistrée. Le statut vert de l’audit initial ne certifie pas la compréhension.'}</p>
          {issue && <>
            <h4>Avant intégration</h4>
            <pre><code>{issue.beforePrompt}</code></pre>
            {issue.beforeStarter && <>
              <p><strong>Starter avant intégration :</strong></p>
              <pre><code>{issue.beforeStarter}</code></pre>
            </>}
            <h4>Après intégration</h4>
            <pre><code>{afterPrompt}</code></pre>
            {!isQuiz && activity.example && <>
              <p><strong>Exemple après intégration :</strong></p>
              <pre><code>{activity.example}</code></pre>
            </>}
          </>}
          <p><strong>Statut :</strong> {issue
            ? `Implémenté · ${issue.technicalStatus === 'passed' ? 'Testé techniquement' : 'À tester techniquement'} · À valider humainement.`
            : 'Aucune modification · À valider humainement.'}</p>
          {!issue && <p>Le statut vert de l’audit initial ne certifie pas la compréhension.</p>}
        </section>

        <section>
          <h3>Contrôles éditoriaux automatiques</h3>
          <p>Heuristiques simples : elles signalent des éléments à relire et ne jugent ni la compréhension, ni l’adéquation pédagogique.</p>
          {warnings.length ? (
            <ul>{warnings.map((warning) => <li key={`${activity.id}-${warning}`}>{warning}</li>)}</ul>
          ) : (
            <p>Aucun avertissement relevé par les heuristiques; cela ne remplace pas une revue humaine.</p>
          )}
          {issue && (
            <p><strong>Filtres associés :</strong> {issue.filters.map((filter) => auditFilterLabels[filter]).join(', ')}</p>
          )}
        </section>
        </>}
      </details>
    </article>
  )
}
