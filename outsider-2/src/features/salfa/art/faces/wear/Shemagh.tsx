import type { WearProps } from './types'

const DRAPE =
  'M50 12.5C70 12.5 79.5 25 80 42C80.5 57 82 70 89 84L79 97C70 91 63 86 59 79H41C37 86 30 91 21 97L11 84C18 70 19.5 57 20 42C20.5 25 30 12.5 50 12.5Z'
const DRAPE_SHADE = 'M70 19C77 26 79.6 34 80 42C80.5 57 82 70 89 84L79 97C75 94.5 71.5 92 68.5 89C73.5 74 74.5 50 70 19Z'
const FRONT =
  'M23.4 66C20.4 50 22 25.5 50 15C78 25.5 79.6 50 76.6 66L69.6 64C71 56 71.2 47 69.6 40.6C66 33 58.6 29.8 50 29.8C41.4 29.8 34 33 30.4 40.6C28.8 47 29 56 30.4 64Z'
const AGAL = 'M27 30.2Q50 13.8 73 30.2M27.8 35.6Q50 19.6 72.2 35.6'

/** The hajji's shemagh, black-and-white checks, under a black agal. */
export function Shemagh({ layer, pat }: WearProps) {
  if (layer === 'back') {
    return (
      <>
        <path d={DRAPE} fill={`url(#${pat})`} />
        <path d={DRAPE_SHADE} fill="#2a1a14" fillOpacity={0.16} stroke="none" />
      </>
    )
  }
  return (
    <>
      <path d={FRONT} fill={`url(#${pat})`} />
      <path d={AGAL} fill="none" strokeWidth={6.4} />
      <path d={AGAL} fill="none" stroke="#3a2d28" strokeWidth={3.2} />
      <path d="M33 26.6Q41 21.6 47 20.4M33.6 32Q41.6 27 47.6 25.8" fill="none" stroke="#6a564c" strokeWidth={1.2} />
    </>
  )
}
