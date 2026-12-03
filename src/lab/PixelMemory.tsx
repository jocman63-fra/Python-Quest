export interface PixelMemoryValue {
  name: string
  value: string
  type: string
  previousValue?: string
}

interface PixelMemoryProps {
  entries: PixelMemoryValue[]
  highlightedName?: string
}

export function PixelMemory({ entries, highlightedName }: PixelMemoryProps) {
  return (
    <section aria-label="Mémoire de PIX pour la mission en cours" aria-live="polite" className="lab-memory">
      <h3>Mémoire de PIX · mission en cours</h3>
      {entries.length === 0 ? (
        <>
          <p className="lab-memory-empty">La mémoire garde les valeurs du programme. Aucune variable dans cette mission pour le moment.</p>
          <div
            aria-label="Énergie de PIX : 0 sur 100"
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={0}
            className="lab-energy-meter"
            role="progressbar"
          >
            <span style={{ width: '0%' }} />
          </div>
        </>
      ) : (
        <ul className="lab-memory-list">
          {entries.map((entry) => {
            const energy = entry.name === 'energie' ? Number(entry.value) : Number.NaN
            return (
              <li className={`lab-memory-card${entry.name === highlightedName ? ' lab-memory-card--highlighted' : ''}`} key={entry.name}>
                <span className="lab-memory-kicker">VARIABLE</span>
                <code className="lab-memory-name">{entry.name}</code>
                {entry.previousValue !== undefined && (
                  <p className="lab-memory-previous">
                    Ancien contenu : <code>{entry.previousValue}</code>
                  </p>
                )}
                <span className="lab-memory-kicker">CONTENU</span>
                <code className="lab-memory-value">{entry.value}</code>
                <span className="lab-memory-type">TYPE · {entry.type}</span>
                {Number.isFinite(energy) && (
                  <div
                    aria-label={`Énergie de PIX : ${energy} sur 100`}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={Math.max(0, Math.min(100, energy))}
                    className="lab-energy-meter"
                    role="progressbar"
                  >
                    <span style={{ width: `${Math.max(0, Math.min(100, energy))}%` }} />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
