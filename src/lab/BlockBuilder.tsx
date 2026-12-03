import { useEffect, useRef, useState, type DragEvent, type KeyboardEvent } from 'react'
import { LabCard } from './LabCard'
import {
  createProgramRow,
  generatePython,
  insertProgramRow,
  moveProgramRow,
  removeProgramRow,
  type VariableLabBlock,
  type VariableLabProgramRow,
} from './labModel'

interface BlockBuilderProps {
  availableBlocks: VariableLabBlock[]
  rows: VariableLabProgramRow[]
  onChange: (rows: VariableLabProgramRow[]) => void
  guided?: boolean
  singleLine?: boolean
  showBlockTray?: boolean
  allowReordering?: boolean
  allowTokenEditing?: boolean
  allowTokenRemoval?: boolean
  allowLineInsertion?: boolean
  allowLineDeletion?: boolean
  activeExecutionRowId?: string
}

function moveRowToIndex(
  rows: VariableLabProgramRow[],
  rowId: string,
  targetIndex: number,
): VariableLabProgramRow[] {
  const sourceIndex = rows.findIndex((row) => row.id === rowId)
  if (sourceIndex < 0) return rows
  const boundedTarget = Math.max(0, Math.min(rows.length - 1, targetIndex))
  let next = rows
  for (let index = sourceIndex; index < boundedTarget; index += 1) {
    next = moveProgramRow(next, rowId, 1)
  }
  for (let index = sourceIndex; index > boundedTarget; index -= 1) {
    next = moveProgramRow(next, rowId, -1)
  }
  return next
}

function cloneRows(rows: VariableLabProgramRow[]): VariableLabProgramRow[] {
  return rows.map((row) => ({
    ...row,
    tokens: row.tokens.map((token) => ({ ...token })),
    children: row.children ? cloneRows(row.children) : undefined,
  }))
}

function rowsMatch(left: VariableLabProgramRow[], right: VariableLabProgramRow[]): boolean {
  return JSON.stringify(left) === JSON.stringify(right)
}

export function BlockBuilder({
  availableBlocks,
  rows,
  onChange,
  guided = false,
  singleLine = false,
  showBlockTray = true,
  allowReordering = true,
  allowTokenEditing = true,
  allowTokenRemoval = true,
  allowLineInsertion = true,
  allowLineDeletion = true,
  activeExecutionRowId,
}: BlockBuilderProps) {
  const builderRef = useRef<HTMLDivElement>(null)
  const [initialRows] = useState(() => cloneRows(rows))
  const [selectedRowId, setSelectedRowId] = useState<string>()
  const [selectedCard, setSelectedCard] = useState<{ rowId: string; tokenIndex: number }>()
  const [guidedSlotIndex, setGuidedSlotIndex] = useState<0 | 1 | 2>(0)
  const [selectedGuidedSlotIndex, setSelectedGuidedSlotIndex] = useState<0 | 1 | 2>()
  const restoreFocusRowId = useRef<string | undefined>(undefined)
  const restoreFocusSlotIndex = useRef<0 | 1 | 2 | undefined>(undefined)
  const [announcement, setAnnouncement] = useState('')
  const [history, setHistory] = useState<{
    past: VariableLabProgramRow[][]
    future: VariableLabProgramRow[][]
  }>({ past: [], future: [] })
  const activeRowId = selectedRowId && rows.some((row) => row.id === selectedRowId)
    ? selectedRowId
    : rows[0]?.id
  const activeRow = rows.find((row) => row.id === activeRowId)
  const guidedRow = rows[0]

  useEffect(() => {
    if (restoreFocusRowId.current) {
      if (singleLine) {
        builderRef.current?.querySelector<HTMLElement>('.lab-single-line-drop-target')?.focus()
      } else {
        const rowSelector = [...(builderRef.current?.querySelectorAll<HTMLButtonElement>('[data-row-id]') ?? [])]
          .find((button) => button.dataset.rowId === restoreFocusRowId.current)
        rowSelector?.focus()
      }
      restoreFocusRowId.current = undefined
    }
    if (restoreFocusSlotIndex.current !== undefined) {
      const slotTarget = [...(builderRef.current?.querySelectorAll<HTMLButtonElement>('[data-guided-slot]') ?? [])]
        .find((button) => button.dataset.guidedSlot === String(restoreFocusSlotIndex.current))
      slotTarget?.focus()
      restoreFocusSlotIndex.current = undefined
    }
  }, [rows, singleLine])

  function commitRows(nextRows: VariableLabProgramRow[]) {
    if (rowsMatch(rows, nextRows)) return
    setHistory((previous) => ({
      past: [...previous.past, cloneRows(rows)].slice(-20),
      future: [],
    }))
    setSelectedCard(undefined)
    onChange(nextRows)
  }

  function undo() {
    if (history.past.length === 0) return
    const previousRows = history.past[history.past.length - 1]
    setHistory((previous) => ({
      past: previous.past.slice(0, -1),
      future: [cloneRows(rows), ...previous.future].slice(0, 20),
    }))
    setSelectedCard(undefined)
    setAnnouncement('Dernière action annulée.')
    onChange(cloneRows(previousRows))
  }

  function redo() {
    if (history.future.length === 0) return
    const nextRows = history.future[0]
    setHistory((previous) => ({
      past: [...previous.past, cloneRows(rows)].slice(-20),
      future: previous.future.slice(1),
    }))
    setSelectedCard(undefined)
    setAnnouncement('Action rétablie.')
    onChange(cloneRows(nextRows))
  }

  function resetConstruction() {
    if (rowsMatch(rows, initialRows)) return
    commitRows(cloneRows(initialRows))
    setSelectedRowId(initialRows[0]?.id)
    setSelectedGuidedSlotIndex(undefined)
    setAnnouncement('La construction a été réinitialisée.')
  }

  function handleHistoryShortcut(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.ctrlKey || event.metaKey)) return
    const key = event.key.toLowerCase()
    if (key === 'z' && event.shiftKey) return
    if (key === 'z') {
      if (history.past.length === 0) return
      event.preventDefault()
      undo()
    } else if (key === 'y') {
      if (history.future.length === 0) return
      event.preventDefault()
      redo()
    }
  }

  function placeGuidedBlock(block: VariableLabBlock, slotIndex: 0 | 1 | 2) {
    if (!guidedRow) return
    const token = { ...block, slotIndex }
    const tokens = [
      ...guidedRow.tokens.filter((item) => item.slotIndex !== slotIndex),
      token,
    ]
    commitRows([{ ...guidedRow, tokens }])
    setSelectedRowId(guidedRow.id)
    setSelectedGuidedSlotIndex(slotIndex)
    const nextEmptySlot = ([0, 1, 2] as const).find((index) => (
      index !== slotIndex
      && !tokens.some((item) => item.slotIndex === index)
    ))
    setGuidedSlotIndex(nextEmptySlot ?? slotIndex)
    setAnnouncement(`La carte ${block.code} a été placée dans l’emplacement ${['NOM', 'DONNER', 'CONTENU'][slotIndex]}.`)
  }

  function removeGuidedBlock(slotIndex: 0 | 1 | 2) {
    if (!guidedRow) return
    const token = guidedRow.tokens.find((item) => item.slotIndex === slotIndex)
    if (!token) return
    commitRows([{
      ...guidedRow,
      tokens: guidedRow.tokens.filter((item) => item.slotIndex !== slotIndex),
    }])
    setGuidedSlotIndex(slotIndex)
    setSelectedGuidedSlotIndex(undefined)
    restoreFocusRowId.current = undefined
    restoreFocusSlotIndex.current = slotIndex
    setAnnouncement(`La carte ${token.code} a été retirée de l’emplacement ${['NOM', 'DONNER', 'CONTENU'][slotIndex]}.`)
  }

  function handleGuidedDrop(event: DragEvent<HTMLDivElement>, slotIndex: 0 | 1 | 2) {
    event.preventDefault()
    const blockId = event.dataTransfer.getData('text/plain').replace(/^card:/, '')
    const block = availableBlocks.find((item) => item.id === blockId)
    if (block) placeGuidedBlock(block, slotIndex)
  }

  function handleSingleLineDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    const blockId = event.dataTransfer.getData('text/plain').replace(/^card:/, '')
    const block = availableBlocks.find((item) => item.id === blockId)
    if (block) addToken(block)
  }

  function addToken(block: VariableLabBlock) {
    const target = rows.find((row) => row.id === activeRowId)
    if (!target) {
      const row = createProgramRow([block])
      commitRows([...rows, row])
      setSelectedRowId(row.id)
      setSelectedCard({ rowId: row.id, tokenIndex: 0 })
      setAnnouncement(`La carte ${block.code} a été ajoutée à la ligne 1.`)
      return
    }

    const next = rows.map((row) => row.id === target.id
      ? { ...row, tokens: [...row.tokens, block] }
      : row)
    commitRows(next)
    setSelectedRowId(target.id)
    setSelectedCard({ rowId: target.id, tokenIndex: target.tokens.length })
    setAnnouncement(`La carte ${block.code} a été ajoutée à la ligne ${rows.indexOf(target) + 1}.`)
  }

  function insertRow(index: number) {
    const row = createProgramRow()
    commitRows(insertProgramRow(rows, index, row))
    setSelectedRowId(row.id)
    setSelectedCard(undefined)
    setAnnouncement(`Nouvelle ligne insérée en position ${index + 1} sur ${rows.length + 1}.`)
  }

  function removeRow(rowId: string) {
    const index = rows.findIndex((row) => row.id === rowId)
    if (index < 0) return
    const next = removeProgramRow(rows, rowId)
    commitRows(next)
    setSelectedRowId(next[Math.min(index, next.length - 1)]?.id)
    setSelectedCard(undefined)
    setAnnouncement(`La ligne ${index + 1} a été supprimée.`)
  }

  function moveRow(rowId: string, direction: -1 | 1) {
    const index = rows.findIndex((row) => row.id === rowId)
    const targetIndex = index + direction
    if (index < 0 || targetIndex < 0 || targetIndex >= rows.length) return
    const next = moveProgramRow(rows, rowId, direction)
    commitRows(next)
    setSelectedRowId(rowId)
    setSelectedCard(undefined)
    const code = generatePython(rows[index].tokens) || 'ligne vide'
    setAnnouncement(`La ligne « ${code} » est maintenant en position ${targetIndex + 1} sur ${rows.length}.`)
  }

  function moveToken(rowId: string, tokenIndex: number, direction: -1 | 1) {
    const row = rows.find((item) => item.id === rowId)
    if (!row) return
    const targetIndex = tokenIndex + direction
    if (targetIndex < 0 || targetIndex >= row.tokens.length) return
    const tokens = [...row.tokens]
    const [token] = tokens.splice(tokenIndex, 1)
    tokens.splice(targetIndex, 0, token)
    commitRows(rows.map((item) => item.id === rowId ? { ...item, tokens } : item))
    setSelectedRowId(rowId)
    setSelectedCard({ rowId, tokenIndex: targetIndex })
    setAnnouncement(`La carte ${token.code} a été déplacée sur la ligne ${rows.indexOf(row) + 1}.`)
  }

  function removeToken(rowId: string, tokenIndex: number) {
    const row = rows.find((item) => item.id === rowId)
    const token = row?.tokens[tokenIndex]
    if (!row || !token) return
    const tokens = row.tokens.filter((_, index) => index !== tokenIndex)
    commitRows(rows.map((item) => item.id === rowId ? { ...item, tokens } : item))
    setSelectedRowId(rowId)
    setSelectedCard(undefined)
    restoreFocusSlotIndex.current = undefined
    restoreFocusRowId.current = rowId
    setAnnouncement(`La carte ${token.code} a été retirée de la ligne ${rows.indexOf(row) + 1}.`)
  }

  function handleDrop(event: DragEvent<HTMLElement>, insertionIndex: number) {
    event.preventDefault()
    const rowId = event.dataTransfer.getData('text/plain').replace(/^row:/, '')
    if (!rowId || !rows.some((row) => row.id === rowId)) return
    const sourceIndex = rows.findIndex((row) => row.id === rowId)
    const targetIndex = sourceIndex < insertionIndex ? insertionIndex - 1 : insertionIndex
    const next = moveRowToIndex(rows, rowId, targetIndex)
    commitRows(next)
    setSelectedRowId(rowId)
    setSelectedCard(undefined)
    const finalIndex = next.findIndex((row) => row.id === rowId)
    const code = generatePython(rows[sourceIndex].tokens) || 'ligne vide'
    setAnnouncement(`La ligne « ${code} » est maintenant en position ${finalIndex + 1} sur ${rows.length}.`)
  }

  const historyActions = (
    <div aria-label="Historique de la construction" className="lab-history-actions" role="group">
      <button
        aria-keyshortcuts="Control+Z"
        disabled={history.past.length === 0}
        onClick={undo}
        title="Ctrl+Z"
        type="button"
      >↶ Annuler</button>
      <button
        aria-keyshortcuts="Control+Y"
        disabled={history.future.length === 0}
        onClick={redo}
        title="Ctrl+Y"
        type="button"
      >↷ Rétablir</button>
      <button
        disabled={rowsMatch(rows, initialRows)}
        onClick={resetConstruction}
        type="button"
      >Réinitialiser la construction</button>
    </div>
  )

  return (
    <div className="lab-builder" onKeyDown={handleHistoryShortcut} ref={builderRef}>
      {singleLine
        ? (rows[0]?.tokens.length > 0 || history.past.length > 0 || history.future.length > 0) && (
          <details className="lab-secondary-actions">
            <summary>Autres actions</summary>
            {historyActions}
          </details>
        )
        : (
          <details className="lab-secondary-actions">
            <summary>Autres actions</summary>
            {historyActions}
          </details>
        )}
      {showBlockTray && (
        <section aria-labelledby="lab-card-tray-title">
          <h3 id="lab-card-tray-title">{singleLine ? 'Cartes' : 'Cartes disponibles'}</h3>
          {!singleLine && (
            <p className="lab-help">
              {guided
                ? 'Choisis un emplacement, puis une carte. Tu peux aussi faire glisser une carte vers un emplacement.'
                : `Choisis une carte pour l’ajouter à la ligne ${activeRow ? rows.indexOf(activeRow) + 1 : '1'}. Le programme s’exécute de haut en bas.`}
            </p>
          )}
          <div className="lab-block-tray">
            {availableBlocks.map((block, index) => (
              <LabCard
                ariaLabel={singleLine
                  ? `Ajouter la carte ${block.code}`
                  : guided
                    ? `Placer la carte ${block.label} dans l’emplacement ${['NOM', 'DONNER', 'CONTENU'][guidedSlotIndex]}`
                    : `Ajouter la carte ${block.label} à la ligne ${activeRow ? rows.indexOf(activeRow) + 1 : '1'}`}
                block={block}
                density="bank"
                draggable={guided || singleLine}
                key={`${block.id}-${index}`}
                onClick={() => guided ? placeGuidedBlock(block, guidedSlotIndex) : addToken(block)}
                onDragStart={guided || singleLine ? (event) => {
                  event.dataTransfer.setData('text/plain', `card:${block.id}`)
                  event.dataTransfer.effectAllowed = 'copy'
                } : undefined}
              />
            ))}
          </div>
        </section>
      )}

      {singleLine ? (
        <section aria-label="Instruction à construire" className="lab-single-line">
          <h3>Instruction</h3>
          <div
            aria-label="Ligne unique"
            className="lab-single-line-drop-target"
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleSingleLineDrop}
            role="group"
            tabIndex={-1}
          >
            {activeRow?.tokens.length
              ? activeRow.tokens.map((token, tokenIndex) => (
                <LabCard
                  ariaLabel={`Sélectionner la carte ${token.code} dans l’instruction`}
                  block={token}
                  density="guided"
                  key={`${activeRow.id}-${token.id}-${tokenIndex}`}
                  onClick={() => {
                    setSelectedRowId(activeRow.id)
                    setSelectedCard({ rowId: activeRow.id, tokenIndex })
                    setAnnouncement(`Carte ${token.code} sélectionnée dans l’instruction.`)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Delete' && allowTokenRemoval) {
                      event.preventDefault()
                      removeToken(activeRow.id, tokenIndex)
                    }
                  }}
                  selected={selectedCard?.rowId === activeRow.id && selectedCard.tokenIndex === tokenIndex}
                />
              ))
              : <p>Dépose une carte ici</p>}
          </div>
          {selectedCard?.rowId === activeRowId && activeRow?.tokens[selectedCard.tokenIndex] && allowTokenRemoval && (
            <button
              aria-label={`Retirer la carte ${activeRow.tokens[selectedCard.tokenIndex].code} de l’instruction`}
              className="lab-card-remove"
              onClick={() => removeToken(activeRow.id, selectedCard.tokenIndex)}
              type="button"
            >Retirer la carte</button>
          )}
          <p aria-live="polite" className="lab-sr-status">{announcement}</p>
        </section>
      ) : guided ? (
        <section aria-label="Instruction à construire" className="lab-guided-slots" role="group">
          {([
            { index: 0, label: 'NOM' },
            { index: 1, label: 'DONNER' },
            { index: 2, label: 'CONTENU' },
          ] as const).map(({ index, label }) => {
            const token = guidedRow?.tokens.find((item) => item.slotIndex === index)
            return (
              <div
                aria-label={`Emplacement ${label}${token ? ` : ${token.code}` : ''}`}
                className={`lab-guided-slot${guidedSlotIndex === index ? ' lab-guided-slot--selected' : ''}`}
                key={label}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleGuidedDrop(event, index)}
              >
                <span>{label}</span>
                {token ? (
                  <>
                    <LabCard
                      ariaLabel={`Sélectionner la carte ${token.code} dans l’emplacement ${label}`}
                      block={token}
                      density="guided"
                      onClick={() => {
                        setGuidedSlotIndex(index)
                        setSelectedGuidedSlotIndex(index)
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Delete') {
                          event.preventDefault()
                          removeGuidedBlock(index)
                        }
                      }}
                      selected={selectedGuidedSlotIndex === index}
                    />
                    {selectedGuidedSlotIndex === index && (
                      <button
                        aria-label={`Retirer la carte ${token.code} de l’emplacement ${label}`}
                        className="lab-card-remove"
                        onClick={() => removeGuidedBlock(index)}
                        type="button"
                      >Retirer la carte</button>
                    )}
                  </>
                ) : (
                  <button
                    aria-label={`Emplacement ${label} : Dépose une carte ici`}
                    aria-pressed={guidedSlotIndex === index}
                    className="lab-guided-drop-target"
                    data-guided-slot={index}
                    onClick={() => {
                      setGuidedSlotIndex(index)
                      setSelectedGuidedSlotIndex(undefined)
                    }}
                    type="button"
                  >Dépose une carte ici</button>
                )}
              </div>
            )
          })}
          <p aria-live="polite" className="lab-sr-status">{announcement}</p>
        </section>
      ) : (
      <section aria-labelledby="lab-program-title">
        <h3 id="lab-program-title">PROGRAMME</h3>
        <p className="lab-help" id="lab-program-instructions">
          {showBlockTray
            ? 'Chaque instruction est une ligne. Choisis une ligne pour modifier ses cartes ou son ordre.'
            : 'Déplace les lignes pour les remettre dans le bon ordre.'}
        </p>
        {rows.length === 0 ? (
          <div className="lab-empty-program">
            <p>Le programme est vide.</p>
            {allowLineInsertion && (
              <button onClick={() => insertRow(0)} type="button">Ajouter la première ligne</button>
            )}
          </div>
        ) : (
          <ol aria-describedby="lab-program-instructions" aria-label="Instructions Python dans leur ordre d’exécution" className="lab-program-lines">
            {rows.map((row, index) => {
              const lineNumber = index + 1
              const code = generatePython(row.tokens)
              const selected = row.id === activeRowId
              const running = row.id === activeExecutionRowId
              return (
                <li
                  aria-current={running ? 'step' : undefined}
                  className={`lab-program-line${selected ? ' lab-program-line--selected' : ''}${running ? ' lab-program-line--running' : ''}`}
                  key={row.id}
                  onDragOver={(event) => {
                    if (allowReordering) event.preventDefault()
                  }}
                  onDrop={allowReordering ? (event) => handleDrop(event, index) : undefined}
                >
                  <div className="lab-program-row">
                    <button
                      aria-label={`${String(lineNumber).padStart(2, '0')}. Sélectionner la ligne ${lineNumber}${code ? ` : ${code}` : ' vide'}`}
                      aria-pressed={selected}
                      className="lab-line-number"
                      data-row-id={row.id}
                      onClick={() => {
                        setSelectedRowId(row.id)
                        setSelectedCard(undefined)
                        setAnnouncement(`Ligne ${lineNumber} sélectionnée pour modification.`)
                      }}
                      type="button"
                    >
                      {String(lineNumber).padStart(2, '0')}
                    </button>
                    <div aria-label={`Cartes de la ligne ${lineNumber}`} className="lab-line-expression" role="group">
                      {row.tokens.length > 0
                        ? row.tokens.map((token, tokenIndex) => (
                          <LabCard
                            ariaLabel={`Sélectionner la carte ${token.code} dans la ligne ${lineNumber}`}
                            block={token}
                            density="program"
                            key={`${row.id}-${token.id}-${tokenIndex}`}
                            onClick={() => {
                              setSelectedRowId(row.id)
                              setSelectedCard({ rowId: row.id, tokenIndex })
                              setAnnouncement(`Carte ${token.code} sélectionnée dans la ligne ${lineNumber}.`)
                            }}
                            onKeyDown={(event) => {
                              if (event.key === 'Delete' && allowTokenRemoval) {
                                event.preventDefault()
                                removeToken(row.id, tokenIndex)
                              }
                            }}
                            selected={selectedCard?.rowId === row.id && selectedCard.tokenIndex === tokenIndex}
                          />
                        ))
                        : <span className="lab-empty-expression">Cartes à ajouter</span>}
                    </div>
                    {allowReordering && (
                      <span
                        aria-hidden="true"
                        className="lab-row-drag-handle"
                        draggable
                        onDragStart={(event) => {
                          event.dataTransfer.setData('text/plain', `row:${row.id}`)
                          event.dataTransfer.effectAllowed = 'move'
                        }}
                      >
                        ⠿
                      </span>
                    )}
                  </div>
                  {(allowReordering || allowLineInsertion || allowLineDeletion) && (
                    <details className="lab-line-actions">
                      <summary>Actions de la ligne {lineNumber}</summary>
                      <div className="lab-line-controls">
                        {allowReordering && (
                          <>
                            <button aria-label={`Déplacer la ligne ${lineNumber} vers le haut`} disabled={index === 0} onClick={() => moveRow(row.id, -1)} type="button">
                              Monter
                            </button>
                            <button aria-label={`Déplacer la ligne ${lineNumber} vers le bas`} disabled={index === rows.length - 1} onClick={() => moveRow(row.id, 1)} type="button">
                              Descendre
                            </button>
                          </>
                        )}
                        {allowLineInsertion && (
                          <button onClick={() => insertRow(index + 1)} type="button">
                            Insérer une ligne après la ligne {lineNumber}
                          </button>
                        )}
                        {allowLineDeletion && (
                          <button aria-label={`Supprimer la ligne ${lineNumber}`} onClick={() => removeRow(row.id)} type="button">
                            Supprimer la ligne
                          </button>
                        )}
                      </div>
                    </details>
                  )}
                  {selectedCard?.rowId === row.id && row.tokens[selectedCard.tokenIndex] && (allowTokenEditing || allowTokenRemoval) && (
                    <div aria-label={`Actions de la carte ${row.tokens[selectedCard.tokenIndex].code} sur la ligne ${lineNumber}`} className="lab-card-actions" role="group">
                      {allowTokenEditing && (
                        <>
                          <button
                            aria-label={`Déplacer la carte ${row.tokens[selectedCard.tokenIndex].code} vers la gauche sur la ligne ${lineNumber}`}
                            disabled={selectedCard.tokenIndex === 0}
                            onClick={() => moveToken(row.id, selectedCard.tokenIndex, -1)}
                            type="button"
                          >←</button>
                          <button
                            aria-label={`Déplacer la carte ${row.tokens[selectedCard.tokenIndex].code} vers la droite sur la ligne ${lineNumber}`}
                            disabled={selectedCard.tokenIndex === row.tokens.length - 1}
                            onClick={() => moveToken(row.id, selectedCard.tokenIndex, 1)}
                            type="button"
                          >→</button>
                        </>
                      )}
                      {allowTokenRemoval && (
                        <button
                          aria-label={`Retirer la carte ${row.tokens[selectedCard.tokenIndex].code} de la ligne ${lineNumber}`}
                          className="lab-card-remove"
                          onClick={() => removeToken(row.id, selectedCard.tokenIndex)}
                          type="button"
                        >Retirer la carte</button>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        )}
        <p aria-live="polite" className="lab-sr-status">{announcement}</p>
      </section>
      )}
    </div>
  )
}
