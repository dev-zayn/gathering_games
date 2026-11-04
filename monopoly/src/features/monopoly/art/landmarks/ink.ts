import type { CSSProperties } from 'react'

/** What every landmark takes. */
export interface ArtProps {
  className?: string
  style?: CSSProperties
}

/** The sign painter's brush: spread on a `<g>` and every shape under it wears the same outline. */
export const ink = {
  stroke: '#2a1c10',
  strokeWidth: 2.2,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** The same brush for a detail inside an outlined shape. */
export const fine = { stroke: '#2a1c10', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' } as const
