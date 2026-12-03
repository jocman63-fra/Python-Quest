import type { DragEvent, KeyboardEvent } from 'react'
import type { VariableLabBlock } from './labModel'
import { LAB_CARD_DESIGNS } from './labCardDesign'

interface LabCardProps {
  block: VariableLabBlock
  density: 'bank' | 'program' | 'guided'
  ariaLabel: string
  displayOnly?: boolean
  selected?: boolean
  opensBlock?: boolean
  draggable?: boolean
  onClick?: () => void
  onDragStart?: (event: DragEvent<HTMLButtonElement>) => void
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void
}

export function LabCard({
  block,
  density,
  ariaLabel,
  displayOnly = false,
  selected,
  opensBlock = Boolean(block.opensBlock),
  draggable = false,
  onClick,
  onDragStart,
  onKeyDown,
}: LabCardProps) {
  const design = LAB_CARD_DESIGNS[block.family]
  const classes = [
    'lab-card',
    `lab-card--${block.family}`,
    `lab-card--color-${design.colorToken}`,
    `lab-card--shape-${design.shapeToken}`,
    `lab-card--border-${design.borderToken}`,
    `lab-card--${density}`,
    selected ? 'lab-card--selected' : '',
    opensBlock ? 'lab-card--opens-block' : '',
  ].filter(Boolean).join(' ')

  if (displayOnly) {
    return (
      <div aria-label={`${design.categoryLabel} ${block.code}. ${ariaLabel}`} className={classes} role="img">
        <span className="lab-card__kind">{design.categoryLabel}</span>
        {' '}
        <code className="lab-card__code">{block.code}</code>
      </div>
    )
  }

  return (
    <button
      aria-label={`${design.categoryLabel} ${block.code}. ${ariaLabel}`}
      aria-keyshortcuts={selected && density !== 'bank' ? 'Delete' : undefined}
      aria-pressed={selected}
      className={classes}
      data-code={block.code}
      data-color={design.colorToken}
      data-family={block.family}
      data-border={design.borderToken}
      data-shape={design.shapeToken}
      draggable={draggable}
      onClick={onClick}
      onDragStart={onDragStart}
      onKeyDown={onKeyDown}
      type="button"
    >
      <span className="lab-card__kind">{design.categoryLabel}</span>
      {' '}
      <code className="lab-card__code">{block.code}</code>
    </button>
  )
}
