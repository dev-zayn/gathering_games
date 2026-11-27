import type { WearProps } from './types'

const HAIR =
  'M27 43C26 35 27.4 29.4 30.4 26L25 20.4L34.4 20L33.4 11.4L41.4 16.4L45.4 7.4L51 15L57.6 7.4L59.6 16L67.6 11.4L67 20L76 20.4L70.6 26C73 30 74 36 73 43C71.4 38.4 69 35.4 65.4 34C60.4 36 54.4 36.4 50 34.4C45.6 36.4 39.6 36 34.6 34C31 35.4 28.6 38.4 27 43Z'

/** سجّاد's spikes. */
export function Spiky({ look, layer }: WearProps) {
  if (layer === 'back') return null
  return (
    <>
      <path d={HAIR} fill={look.hair} />
      <path d="M36 26.6L40.6 21.6M48 23.4L51 17.6M58.6 24L62.6 19.4" fill="none" stroke="#6e5446" strokeWidth={2} />
    </>
  )
}
