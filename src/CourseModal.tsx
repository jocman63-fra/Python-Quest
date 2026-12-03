import { useState } from 'react'
import { courseOutlines, type CoursePage, type CourseSheet } from './content/courses'
import type { Progress } from './progress'
import type { RunResult } from './engine/types'

interface CourseModalProps {
  worlds: CoursePage[]
  sheets: CourseSheet[]
  selectedWorldId: string
  selectedSheetId: string
  progress: Progress
  busy: boolean
  runResult?: RunResult
  onClose: () => void
  onSelectWorld: (worldId: string) => void
  onSelectSheet: (sheetId: string) => void
  onRunExample: (id: string, code: string) => void
  onSaveExample: (id: string, code: string) => void
  onMarkViewed: (id: string) => void
  onMarkUnderstood: (id: string) => void
  onToggleReview: (id: string) => void
  onOpenLab: () => void
}

export function CourseModal({
  worlds,
  sheets,
  selectedWorldId,
  selectedSheetId,
  progress,
  busy,
  runResult,
  onClose,
  onSelectWorld,
  onSelectSheet,
  onRunExample,
  onSaveExample,
  onMarkViewed,
  onMarkUnderstood,
  onToggleReview,
  onOpenLab,
}: CourseModalProps) {
  const [expandedWorldId, setExpandedWorldId] = useState(selectedWorldId)
  const selectedWorld = worlds.find((world) => world.worldId === selectedWorldId) ?? worlds[0]
  if (!selectedWorld) return null

  const worldSheets = sheets.filter((sheet) => sheet.worldId === selectedWorld.worldId)
  const selectedSheet = worldSheets.find((sheet) => sheet.id === selectedSheetId)
  const pythonWorlds = worlds.filter((world) => !world.worldId.startsWith('math-'))
  const mathWorlds = worlds.filter((world) => world.worldId.startsWith('math-'))

  function renderWorldGroup(label: string, group: CoursePage[]) {
    return (
      <section className="course-nav-group" aria-label={`${label} — mondes`}>
        <h3>{label}</h3>
        {group.map((world, index) => {
          const expanded = expandedWorldId === world.worldId
          const worldSheetList = sheets.filter((sheet) => sheet.worldId === world.worldId)
          return (
            <div className="course-world-accordion" key={world.worldId}>
              <button
                className={`course-world-toggle ${world.worldId === selectedWorld.worldId ? 'course-nav-active' : ''}`}
                aria-expanded={expanded}
                aria-controls={`course-sheets-${world.worldId}`}
                onClick={() => {
                  if (expanded) {
                    setExpandedWorldId('')
                    return
                  }
                  setExpandedWorldId(world.worldId)
                  onSelectWorld(world.worldId)
                }}
              >
                <span>Monde {index + 1} · {world.title}</span>
                <small>{world.subtitle}</small>
              </button>
              <div id={`course-sheets-${world.worldId}`} className="course-sheet-links" hidden={!expanded}>
                {worldSheetList.map((sheet) => {
                  const record = progress.courseProgress[sheet.id]
                  return (
                    <button
                      key={sheet.id}
                      className={sheet.id === selectedSheetId ? 'course-sheet-link course-nav-active' : 'course-sheet-link'}
                      aria-current={sheet.id === selectedSheetId ? 'page' : undefined}
                      onClick={() => onSelectSheet(sheet.id)}
                    >
                      <span>{sheet.title}</span>
                      <small>{record?.understood ? 'Compris' : record?.viewed ? 'Vue' : `${sheet.estimatedMinutes} min`}</small>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>
    )
  }

  return (
    <div className="modal-backdrop course-backdrop">
      <section className="modal-card course-modal" role="dialog" aria-modal="true" aria-labelledby="course-title">
        <button className="modal-close" onClick={onClose} aria-label="Fermer le cours">×</button>
        <div className="course-header">
          <div className="eyebrow">COURS ET NOTIONS · PROGRESSION LOCALE</div>
          <h2 id="course-title" tabIndex={-1}>Boîte de cours de PIX</h2>
          <p>Choisis un monde, puis une fiche courte. PIX garde tes exemples et tes repères de lecture sans les confondre avec la maîtrise.</p>
        </div>
        <div className="course-layout">
          <nav className="course-nav course-catalog" aria-label="Sommaire des cours">
            {renderWorldGroup('Python', pythonWorlds)}
            {renderWorldGroup('Mathématiques', mathWorlds)}
          </nav>
          {selectedSheet ? (
            <CourseSheetView
              key={selectedSheet.id}
              sheet={selectedSheet}
              progress={progress}
              busy={busy}
              runResult={runResult}
              onRun={(code) => onRunExample(selectedSheet.id, code)}
              onSave={(code) => onSaveExample(selectedSheet.id, code)}
              onMarkViewed={() => onMarkViewed(selectedSheet.id)}
              onMarkUnderstood={() => onMarkUnderstood(selectedSheet.id)}
              onToggleReview={() => onToggleReview(selectedSheet.id)}
              onOpenLab={onOpenLab}
            />
          ) : (
            <CourseOverview
              world={selectedWorld}
              worldNumber={(selectedWorld.worldId.startsWith('math-') ? mathWorlds : pythonWorlds)
                .findIndex((world) => world.worldId === selectedWorld.worldId) + 1}
              sheets={worldSheets}
              selectedSheetId={selectedSheetId}
              progress={progress}
              onSelectSheet={onSelectSheet}
            />
          )}
        </div>
      </section>
    </div>
  )
}

function CourseOverview({
  world,
  worldNumber,
  sheets,
  selectedSheetId,
  progress,
  onSelectSheet,
}: {
  world: CoursePage
  worldNumber: number
  sheets: CourseSheet[]
  selectedSheetId: string
  progress: Progress
  onSelectSheet: (sheetId: string) => void
}) {
  const outline = courseOutlines[world.worldId] ?? sheets.map((sheet) => sheet.title)

  return (
    <article className="course-content course-overview">
      <div className="course-content-heading">
        <div>
          <p className="course-subtitle">MONDE {worldNumber} · {world.worldId.startsWith('math-') ? 'MATHÉMATIQUES' : 'PYTHON'}</p>
          <h3>{world.title}</h3>
        </div>
        <span className="course-state">{sheets.length} fiches</span>
      </div>
      <section className="course-section">
        <h4>But du monde</h4>
        <p>{world.goal}</p>
      </section>
      <section className="course-section">
        <h4>Dans ce monde, tu vas apprendre à</h4>
        <ul className="course-outline">
          {outline.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="course-section">
        <h4>Les fiches de ce monde</h4>
        <ol className="course-overview-list">
          {sheets.map((sheet, index) => {
            const record = progress.courseProgress[sheet.id]
            return (
              <li key={sheet.id}>
                <button
                  className={sheet.id === selectedSheetId ? 'course-overview-link course-nav-active' : 'course-overview-link'}
                  onClick={() => onSelectSheet(sheet.id)}
                >
                  <span>{index + 1}. {sheet.title}</span>
                  <small>{record?.understood ? 'Compris' : record?.viewed ? 'Vue' : `${sheet.estimatedMinutes} min`}</small>
                </button>
              </li>
            )
          })}
        </ol>
      </section>
      <p className="course-takeaway">Commence par une fiche, puis reviens ici pour choisir la suite avec PIX.</p>
    </article>
  )
}

function CourseSheetView({
  sheet,
  progress,
  busy,
  runResult,
  onRun,
  onSave,
  onMarkViewed,
  onMarkUnderstood,
  onToggleReview,
  onOpenLab,
}: {
  sheet: CourseSheet
  progress: Progress
  busy: boolean
  runResult?: RunResult
  onRun: (code: string) => void
  onSave: (code: string) => void
  onMarkViewed: () => void
  onMarkUnderstood: () => void
  onToggleReview: () => void
  onOpenLab: () => void
}) {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const record = progress.courseProgress[sheet.id]
  const reviewed = Boolean(record?.markedForReview)
  const draft = progress.courseDrafts[sheet.id] ?? sheet.exampleCode

  return (
    <article className="course-content course-sheet-content">
      <div className="course-content-heading">
        <div>
          <p className="course-subtitle">FICHE · {sheet.estimatedMinutes} MIN</p>
          <h3>{sheet.title}</h3>
        </div>
        <span className={`course-state ${record?.understood ? 'course-state-done' : ''}`}>
          {record?.understood ? 'Compris' : record?.viewed ? 'Vue' : 'À découvrir'}
        </span>
      </div>
      <section className="course-section">
        <h4>À quoi ça sert ?</h4>
        <p>{sheet.purpose}</p>
      </section>
      <section className="course-section">
        <h4>Notion</h4>
        <p>{sheet.concept}</p>
      </section>
      <section className="course-section">
        <h4>Syntaxe</h4>
        <pre className="course-syntax"><code>{sheet.syntax}</code></pre>
        <p>{sheet.explanation}</p>
      </section>
      <section className="course-section course-example">
        <div className="course-section-heading">
          <h4>Exemple simple</h4>
          <span>Exécution isolée · aucun XP ni tentative de mission</span>
        </div>
        <textarea
          aria-label={`Exemple de code : ${sheet.title}`}
          value={draft}
          spellCheck={false}
          onChange={(event) => onSave(event.target.value)}
        />
        <div className="course-example-actions">
          <button className="primary-button" disabled={busy} onClick={() => onRun(draft)}>{busy ? 'Exécution…' : 'Essayer l’exemple'}</button>
          <span>Ton programme de mission reste inchangé.</span>
        </div>
        {runResult && <pre className={`course-output ${runResult.state === 'python-error' ? 'course-output-error' : ''}`} aria-live="polite">
          {[runResult.output, runResult.error, runResult.message].filter(Boolean).join('\n') || 'Aucune sortie affichée.'}
        </pre>}
      </section>
      <section className="course-section course-check">
        <h4>Mini-question</h4>
        <p>{sheet.check.question}</p>
        <div className="course-choices">
          {sheet.check.choices.map((choice, index) => (
            <button
              key={choice}
              className={selectedChoice === index ? 'course-choice-selected' : ''}
              aria-pressed={selectedChoice === index}
              onClick={() => setSelectedChoice(index)}
            >
              {choice}
            </button>
          ))}
        </div>
        {selectedChoice !== null && <p className={selectedChoice === sheet.check.answer ? 'course-check-correct' : 'course-check-hint'}>
          {selectedChoice === sheet.check.answer ? 'Bien raisonné. ' : 'Pas encore. Relis la fiche et essaie une autre réponse. '}
          {selectedChoice === sheet.check.answer && sheet.check.explanation}
        </p>}
      </section>
      <section className="course-section course-pitfall">
        <h4>Piège fréquent</h4>
        <p>{sheet.commonMistake}</p>
      </section>
      <p className="course-takeaway"><strong>À retenir :</strong> {sheet.takeaway}</p>
      <div className="course-footer-actions">
        <button className="review-button" onClick={onMarkViewed}>Marquer comme vue</button>
        <button className="primary-button" onClick={onMarkUnderstood}>{record?.understood ? 'Notion comprise ✓' : 'Je pense avoir compris'}</button>
        <button className="review-button" aria-pressed={reviewed} onClick={onToggleReview}>{reviewed ? 'Retirer « À revoir »' : 'Marquer « À revoir »'}</button>
        {(sheet.id === 'sheet-pix-create-variable' || sheet.id === 'sheet-pix-assignment')
          && <button className="review-button" onClick={onOpenLab}>Essayer le Laboratoire de PIX</button>}
      </div>
    </article>
  )
}
