import { useMemo, useState } from 'react'
import { mathWorlds } from '../content/mathWorlds'
import { mathReferenceSolutions } from '../content/math-reference-solutions.test-data'
import { referenceSolutions } from '../content/reference-solutions.test-data'
import { worlds } from '../content/worlds'
import { runPython } from '../engine/pythonRunner'

export function ActivityInspector({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('pix-hello')
  const [running, setRunning] = useState(false)
  const [starterPassed, setStarterPassed] = useState<boolean>()
  const [referencePassed, setReferencePassed] = useState<boolean>()
  const [testError, setTestError] = useState('')
  const entries = useMemo(() => [...worlds, ...mathWorlds].flatMap((world, worldIndex) => world.activities.map((activity, order) => ({
    campaign: worldIndex < worlds.length ? 'Python' : 'Mathématiques',
    world,
    order: order + 1,
    activity,
  }))), [])
  const filtered = entries.filter(({ activity, world }) =>
    `${activity.id} ${activity.title} ${world.title}`.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr')))
  const selected = entries.find(({ activity }) => activity.id === selectedId) ?? entries[0]
  if (!selected) return null
  const fixtures = { ...referenceSolutions, ...mathReferenceSolutions }
  const reference = fixtures[selected.activity.id]
  const activity = selected.activity

  async function testContract() {
    if (activity.type === 'quiz' || !reference) return
    setRunning(true)
    setTestError('')
    setStarterPassed(undefined)
    setReferencePassed(undefined)
    try {
      const starter = await runPython(activity.starter, activity.stdin ?? '', activity.validation)
      const solution = await runPython(reference.solution, activity.stdin ?? '', activity.validation)
      setStarterPassed(starter.passed)
      setReferencePassed(solution.passed)
    } catch (error) {
      setTestError(error instanceof Error ? error.message : String(error))
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="qa-inspector-backdrop">
      <section className="qa-inspector" role="dialog" aria-modal="true" aria-labelledby="qa-inspector-title">
        <header>
          <div>
            <p className="eyebrow">DÉVELOPPEMENT UNIQUEMENT · ?qa=1</p>
            <h2 id="qa-inspector-title">Activity Inspector</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Fermer Activity Inspector">×</button>
        </header>
        <label className="qa-filter">Filtrer les activités
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ID, mission ou monde" />
        </label>
        <label className="qa-select">Activité
          <select value={selected.activity.id} onChange={(event) => setSelectedId(event.target.value)}>
            {filtered.map((entry) => <option key={entry.activity.id} value={entry.activity.id}>{entry.campaign} · {entry.world.title} · {entry.activity.title}</option>)}
          </select>
        </label>
        <div className="qa-metadata">
          <span><strong>ID</strong> {activity.id}</span>
          <span><strong>Chapitre</strong> {selected.world.title} · {selected.order}</span>
          <span><strong>Type</strong> {activity.type}</span>
          <span><strong>Compétence</strong> {activity.skill}</span>
          <span><strong>Compétences secondaires</strong> {activity.secondarySkills?.join(', ') || '—'}</span>
          <span><strong>Difficulté</strong> {activity.type === 'code' ? activity.level : activity.type === 'debug' ? 'debug' : activity.format}</span>
          <span><strong>Boss</strong> {activity.type === 'code' && activity.level === 'boss' ? 'Oui' : 'Non'}</span>
        </div>
        {activity.type !== 'quiz' ? <>
          <InspectorCode label="Starter" code={activity.starter} />
          {activity.example && <InspectorCode label="Exemple indépendant" code={activity.example} />}
          <InspectorCode label={`Validation · ${activity.validation.mode}`} code={activity.validation.checks} />
          {activity.validation.stdout && <InspectorCode label={`Sortie ${activity.validation.stdout.match} attendue`} code={activity.validation.stdout.expected} />}
          {reference && <>
            <InspectorCode label="Solution de référence · fixture de test" code={reference.solution} />
            {reference.variants?.map((variant, index) => <InspectorCode key={index} label={`Variante acceptée ${index + 1}`} code={variant} />)}
          </>}
          <button className="primary-button" disabled={running || !reference} onClick={() => void testContract()}>
            {running ? 'Exécution Pyodide…' : 'Tester starter et solution'}
          </button>
          {(starterPassed !== undefined || referencePassed !== undefined) && <p className="qa-result" role="status">
            Starter : {starterPassed ? 'réussit (à corriger)' : 'ne valide pas'} · Référence : {referencePassed ? 'réussit' : 'ne valide pas'}
          </p>}
          {testError && <p className="qa-result qa-result-error" role="alert">{testError}</p>}
        </> : <>
          <InspectorCode label="Question" code={activity.prompt} />
          <InspectorCode label="Réponses validées" code={activity.validation.acceptedAnswers.join(', ')} />
          <InspectorCode label="Explication" code={activity.explanation} />
        </>}
      </section>
    </div>
  )
}

function InspectorCode({ label, code }: { label: string; code: string }) {
  return <section className="qa-code">
    <h3>{label}</h3>
    <pre><code>{code}</code></pre>
  </section>
}
