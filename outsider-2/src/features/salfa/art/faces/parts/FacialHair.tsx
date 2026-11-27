import type { FaceLook } from '../looks'

const BEARD =
  'M27.4 42.5C26.8 56 33 74.6 50 76.6C67 74.6 73.2 56 72.6 42.5C70 49 66.5 52.6 61.5 53.8C58 52.6 54 52.2 50 52.6C46 52.2 42 52.6 38.5 53.8C33.5 52.6 30 49 27.4 42.5Z' +
  'M42.6 58.6C45 56.4 55 56.4 57.4 58.6C57.6 62.2 54.4 64.2 50 64.2C45.6 64.2 42.4 62.2 42.6 58.6Z'
const BEARD_TUFTS = 'M35.4 61.5L37.6 64.6M32.6 55.8L34 58.8M64.6 61.5L62.4 64.6M67.4 55.8L66 58.8M46.6 69.6L47.6 72.6M53.4 69.6L52.4 72.6'

const MOUSTACHE: Record<Exclude<FaceLook['facialHair'], 'none'>, string> = {
  // the hajji's: bushy and grey
  moustache:
    'M37.4 57.6C38.4 52.4 43 50.4 46.6 51.2C48 51.6 49.2 52.2 50 53C50.8 52.2 52 51.6 53.4 51.2C57 50.4 61.6 52.4 62.6 57.6C59.6 56 56.6 55.6 53.6 56.6C52 57.2 50.8 57.6 50 57.6C49.2 57.6 48 57.2 46.4 56.6C43.4 55.6 40.4 56 37.4 57.6Z',
  // abu shawarib's: huge, black, curled up at the tips
  handlebar:
    'M50 52.6C54.5 50 60.5 50.2 63.5 53.2C65.2 54.8 67.4 54.6 68.4 52.6C69.4 50.6 68.6 48.4 66.8 47.8C70.6 47.6 72.6 51.6 71.2 55.2C69.4 59.4 63.8 59.8 59 58.2C55.6 57.2 52.2 57 50 58.4C47.8 57 44.4 57.2 41 58.2C36.2 59.8 30.6 59.4 28.8 55.2C27.4 51.6 29.4 47.6 33.2 47.8C31.4 48.4 30.6 50.6 31.6 52.6C32.6 54.6 34.8 54.8 36.5 53.2C39.5 50.2 45.5 50 50 52.6Z',
  // the beard's own moustache
  beard:
    'M40.4 58.4C42 54 46.4 53 50 54.6C53.6 53 58 54 59.6 58.4C56 56.6 53 56.6 50 57.8C47 56.6 44 56.6 40.4 58.4Z',
  // the afandi's: a pencil line
  pencil: 'M42.4 56.8C45.4 54.2 48 54.4 50 55.6C52 54.4 54.6 54.2 57.6 56.8C54.8 56 52.4 56.4 50 57.2C47.6 56.4 45.2 56 42.4 56.8Z',
}

/** The beard goes under the mouth (with a hole round it), the moustache over it. */
export function FacialHair({ look, layer }: { look: FaceLook; layer: 'beard' | 'moustache' }) {
  const kind = look.facialHair
  if (kind === 'none') return null
  if (layer === 'beard') {
    if (kind !== 'beard') return null
    return (
      <>
        <path d={BEARD} fill={look.beard} fillRule="evenodd" />
        <path d={BEARD_TUFTS} fill="none" stroke="#6b4c3e" strokeWidth={1.6} />
      </>
    )
  }
  return (
    <>
      <path d={MOUSTACHE[kind]} fill={look.beard} strokeWidth={kind === 'pencil' ? 1.8 : 2.4} />
      {kind === 'handlebar' && (
        <path d="M41.6 53.4Q45.6 52.2 48.8 54M58.4 53.4Q54.4 52.2 51.2 54" fill="none" stroke="#6a564c" strokeWidth={1.4} />
      )}
    </>
  )
}
