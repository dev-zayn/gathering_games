import { dot } from '../geometry'
import type { WearProps } from './types'

const TAILS = 'M66.6 58.4L79.6 73.6L74.4 78L63.6 63.4ZM68.6 56.6L84.4 62.6L82.8 68.6L66.8 62.4Z'
const HAIR = 'M30.8 40C33 32.4 41 29 50 29C59 29 67 32.4 69.2 40C64 35 57 32.8 50 32.8C43 32.8 36 35 30.8 40Z'
const SCARF =
  'M26 44C24.4 27 35.4 15.4 50 15.4C64.6 15.4 75.6 27 74 44C72.6 45.6 70.6 45.6 69.6 44C68.6 36.4 62 30.6 50 30.6C38 30.6 31.4 36.4 30.4 44C29.4 45.6 27.4 45.6 26 44Z'
const SPOTS = [
  [34, 26],
  [42, 20.4],
  [50, 24.4],
  [58, 20.4],
  [66, 26],
  [29.4, 36],
  [70.6, 36],
] as const

/** خالة سعدية's saffron فوطة, spotted, tied back at the nape. */
export function Fota({ look, layer }: WearProps) {
  const { wrap } = look
  if (layer === 'back') return <path d={TAILS} fill={wrap.base} />
  return (
    <>
      <path d={HAIR} fill={look.hair} />
      <path d={SCARF} fill={wrap.base} />
      <path d="M33 23.4Q50 13.6 67 23.4" fill="none" stroke={wrap.shade} strokeWidth={1.8} />
      <path d={SPOTS.map(([x, y]) => dot(x, y)).join('')} fill="none" stroke={wrap.lit} strokeWidth={3.4} />
      <path d={SPOTS.map(([x, y]) => dot(x, y)).join('')} fill="none" stroke="#fffaf0" strokeWidth={1.2} />
    </>
  )
}
