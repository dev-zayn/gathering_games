import type { WearProps } from './types'

const HAIR =
  'M28.4 45C26.4 26 37 17 50 17C63.4 17 73.6 26 71.6 45C70.6 38 69 34 66 31C57.4 32.6 47.4 31 40.4 25.6C37 30.6 33 32.6 31 35C29.8 38 29 41 28.4 45Z'

/** الأستاذ's neat side-parted hair. */
export function Parted({ look, layer }: WearProps) {
  if (layer === 'back') return null
  return (
    <>
      <path d={HAIR} fill={look.hair} />
      <path d="M40.4 25.6L38.6 18.6" fill="none" strokeWidth={2} />
      <path d="M45 21.4Q56 19.6 64.4 26" fill="none" stroke="#6e5446" strokeWidth={2} />
    </>
  )
}
