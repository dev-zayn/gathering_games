import { P } from '../../palette'

/** The court's line: a thin ink outline, round joins. */
export const LINE = {
  stroke: P.ink,
  strokeWidth: 1.3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** A fold or a pattern drawn on a garment: no fill, a fine stroke. */
export const fine = (stroke: string, width = 0.9) =>
  ({ fill: 'none', stroke, strokeWidth: width, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const
