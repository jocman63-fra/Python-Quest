import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LabCard } from './LabCard'
import { LAB_CARD_DESIGNS } from './labCardDesign'
import {
  createAssignmentBlock,
  createOperatorBlock,
  createPrintFunctionBlock,
  createPunctuationBlock,
  createVariableBlock,
  createValueBlock,
  type VariableLabBlock,
} from './labModel'

const structureCard: VariableLabBlock = {
  id: 'structure-if',
  family: 'structure',
  label: 'STRUCTURE · if',
  code: 'if',
  opensBlock: true,
}

const cards: VariableLabBlock[] = [
  createVariableBlock('energie'),
  createValueBlock('80'),
  createAssignmentBlock(),
  createOperatorBlock('+'),
  { id: 'comparison-equal', family: 'comparison', label: 'COMPARAISON · ==', code: '==' },
  createPrintFunctionBlock(),
  structureCard,
  createPunctuationBlock('('),
]

describe('PIX Lab card design system', () => {
  afterEach(() => cleanup())

  it('uses the same semantic family, color, shape, border, and label in the bank and program', () => {
    const { container } = render(
      <>
        {cards.map((block) => (
          <div key={block.id}>
            <LabCard ariaLabel={`Banque ${block.code}`} block={block} density="bank" onClick={() => undefined} />
            <LabCard ariaLabel={`Programme ${block.code}`} block={block} density="program" onClick={() => undefined} />
          </div>
        ))}
      </>,
    )
    const renderedCards = [...container.querySelectorAll<HTMLButtonElement>('.lab-card')]

    expect(renderedCards).toHaveLength(cards.length * 2)
    for (const block of cards) {
      const familyCards = renderedCards.filter((card) => card.dataset.code === block.code)
      expect(familyCards).toHaveLength(2)
      expect(new Set(familyCards.map((card) => card.dataset.family))).toEqual(new Set([block.family]))
      expect(new Set(familyCards.map((card) => card.dataset.color))).toEqual(
        new Set([LAB_CARD_DESIGNS[block.family].colorToken]),
      )
      expect(new Set(familyCards.map((card) => card.dataset.shape))).toEqual(
        new Set([LAB_CARD_DESIGNS[block.family].shapeToken]),
      )
      expect(new Set(familyCards.map((card) => card.dataset.border))).toEqual(
        new Set([LAB_CARD_DESIGNS[block.family].borderToken]),
      )
      expect(familyCards.every((card) => card.querySelector('.lab-card__kind')?.textContent === LAB_CARD_DESIGNS[block.family].categoryLabel))
        .toBe(true)
    }
  })

  it('gives every family a distinct shape and multiple non-color identifiers', () => {
    const designs = Object.values(LAB_CARD_DESIGNS)

    expect(designs).toHaveLength(8)
    expect(new Set(designs.map((design) => design.shapeToken)).size).toBe(designs.length)
    expect(designs.every((design) => design.categoryLabel && design.colorToken && design.borderToken)).toBe(true)
  })

  it('provides a future visual cue for structures that open an indented block', () => {
    const { container } = render(
      <LabCard
        ariaLabel="Carte de structure qui ouvre un bloc"
        block={structureCard}
        density="program"
        onClick={() => undefined}
      />,
    )

    expect(container.querySelector('.lab-card--opens-block')).toBeInTheDocument()
  })
})
