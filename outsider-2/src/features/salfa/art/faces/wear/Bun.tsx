import { ring } from '../geometry'
import type { WearProps } from './types'

const HAIR =
  'M27.6 47C25.4 29 35.4 18.4 50 18.4C64.6 18.4 74.6 29 72.4 47C70.6 41 69 36 66 32.6C60 34.6 54 34 49.6 30.6C45 33.6 38 35 34 32.6C31 36.6 29.4 41 27.6 47Z'

/** ريم's hair, pulled up into a top bun with a red scrunchie. */
export function Bun({ look, layer }: WearProps) {
  if (layer === 'back') {
    return (
      <>
        <path d={ring(50, 12.6, 9.2)} fill={look.hair} />
        <path d="M44.4 10.4Q46.8 6.4 51.6 6.2" fill="none" stroke="#6a4c40" strokeWidth={2} />
      </>
    )
  }
  return (
    <>
      <path d={HAIR} fill={look.hair} />
      <path d="M36 28.4Q42 22.4 49 21.6M64 28.4Q58 22.4 51 21.6" fill="none" stroke="#6a4c40" strokeWidth={1.8} />
      <path d="M42.4 17.4Q50 21 57.6 17.4L58 21.6Q50 25.6 42 21.6Z" fill={look.wrap.base} />
    </>
  )
}
