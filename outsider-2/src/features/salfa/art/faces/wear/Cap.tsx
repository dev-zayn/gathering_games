import { ring } from '../geometry'
import type { WearProps } from './types'

const CURLS =
  'M27 53C21.6 51 21 45.6 23.4 42.6C20.4 39.4 21.4 33.6 25 32.2C24 27.2 28 23.6 32 24.6H68C72 23.6 76 27.2 75 32.2C78.6 33.6 79.6 39.4 76.6 42.6C79 45.6 78.4 51 73 53Z'
const BRIM = 'M34 20.5C25 15 15 15.4 11 19.6C13 24.6 22.4 27.8 31.4 27.6Z'
const FRINGE =
  'M30.4 36.4Q32.4 31 36.6 33.6Q39 29.4 43.2 32.6Q46.6 28.8 50 32Q53.4 28.8 56.8 32.6Q61 29.4 63.4 33.6Q67.6 31 69.6 36.4L70.4 30H29.6Z'
const DOME = 'M27.4 34.4C26.8 19 37 11 50 11C63 11 73.2 19 72.6 34.4C66 31.2 58 30.2 50 30.2C42 30.2 34 31.2 27.4 34.4Z'

/** حمّودي's cap, turned backwards: its brim behind, its strap over his curls. */
export function Cap({ look, layer }: WearProps) {
  const { wrap } = look
  if (layer === 'back') {
    return (
      <>
        <path d={CURLS} fill={look.hair} />
        <path d={BRIM} fill={wrap.shade} />
      </>
    )
  }
  return (
    <>
      <path d={FRINGE} fill={look.hair} />
      <path d={DOME} fill={wrap.base} />
      <path d="M33.4 25.4C35.4 19.4 41 15.2 47 14.4" fill="none" stroke={wrap.lit} strokeWidth={2.6} />
      <path d="M43.6 30.8Q43.6 22.6 50 22.6Q56.4 22.6 56.4 30.8Z" fill={look.hair} />
      <path d="M43.4 27.2H56.6" fill="none" stroke={wrap.shade} strokeWidth={3} />
      <path d={ring(50, 11.4, 2.1)} fill={wrap.shade} strokeWidth={2} />
    </>
  )
}
