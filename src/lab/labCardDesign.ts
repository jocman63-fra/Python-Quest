import type { VariableLabBlockFamily } from './labModel'

export interface LabCardDesign {
  categoryLabel: string
  colorToken: string
  shapeToken: string
  borderToken: string
}

export const LAB_CARD_DESIGNS: Record<VariableLabBlockFamily, LabCardDesign> = {
  variable: {
    categoryLabel: 'NOM',
    colorToken: 'blue',
    shapeToken: 'soft-corner',
    borderToken: 'solid',
  },
  value: {
    categoryLabel: 'CONTENU',
    colorToken: 'green',
    shapeToken: 'capsule',
    borderToken: 'solid',
  },
  assignment: {
    categoryLabel: 'DONNER',
    colorToken: 'violet',
    shapeToken: 'compact-square',
    borderToken: 'double',
  },
  operator: {
    categoryLabel: 'OPÉRATEUR',
    colorToken: 'orange',
    shapeToken: 'notched',
    borderToken: 'solid',
  },
  comparison: {
    categoryLabel: 'COMPARAISON',
    colorToken: 'fuchsia',
    shapeToken: 'rounded-square',
    borderToken: 'dashed',
  },
  action: {
    categoryLabel: 'ACTION',
    colorToken: 'amber',
    shapeToken: 'arched',
    borderToken: 'solid',
  },
  structure: {
    categoryLabel: 'STRUCTURE',
    colorToken: 'teal',
    shapeToken: 'bracket',
    borderToken: 'thick-left',
  },
  punctuation: {
    categoryLabel: 'PONCTUATION',
    colorToken: 'slate',
    shapeToken: 'plain',
    borderToken: 'dotted',
  },
}
