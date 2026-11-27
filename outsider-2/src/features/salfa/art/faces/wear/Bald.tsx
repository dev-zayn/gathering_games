import type { WearProps } from './types'

const TUFTS =
  'M27.4 49C25.4 42 26.4 36 30.4 32.4C31.4 38 33 43 33.6 48.4ZM72.6 49C74.6 42 73.6 36 69.6 32.4C68.6 38 67 43 66.4 48.4Z'

/** أبو شوارب's shiny top, with a tuft over each ear. */
export function Bald({ look, layer }: WearProps) {
  if (layer === 'back') return null
  return (
    <>
      <path d={TUFTS} fill={look.hair} />
      <path d="M36.4 28.4Q40 23.4 46 22.4" fill="none" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={3} />
      <path d="M42 31.4Q50 29.4 58 31.4" fill="none" stroke={look.skin.shade} strokeWidth={1.8} />
    </>
  )
}
