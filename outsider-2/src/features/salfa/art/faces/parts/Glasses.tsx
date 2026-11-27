import { ring } from '../geometry'
import type { FaceLook } from '../looks'

const LENS = {
  round: ring(40.5, 45, 6.4) + ring(59.5, 45, 6.4),
  square:
    'M36 39.6H45Q47.6 39.6 47.6 42.2V48Q47.6 50.6 45 50.6H36Q33.4 50.6 33.4 48V42.2Q33.4 39.6 36 39.6Z' +
    'M55 39.6H64Q66.6 39.6 66.6 42.2V48Q66.6 50.6 64 50.6H55Q52.4 50.6 52.4 48V42.2Q52.4 39.6 55 39.6Z',
} as const

const ARMS = {
  round: 'M46.9 44.2Q50 42.4 53.1 44.2M34.1 44L29 42.8M65.9 44L71 42.8',
  square: 'M47.6 43.6Q50 42 52.4 43.6M33.4 43L28.6 42M66.6 43L71.4 42',
} as const

const GLINT = {
  round: 'M36.4 42.6Q37.6 40.6 40 40.1M55.4 42.6Q56.6 40.6 59 40.1',
  square: 'M36.2 42.6L39.8 42.6M55.2 42.6L58.8 42.6',
} as const

/** Round or square glasses over the eyes (the eyes blink behind them). */
export function Glasses({ look }: { look: FaceLook }) {
  const kind = look.glasses
  if (kind === 'none') return null
  return (
    <>
      <path d={LENS[kind]} fill="#ffffff" fillOpacity={0.22} strokeWidth={kind === 'square' ? 2.6 : 2.3} />
      <path d={ARMS[kind]} fill="none" strokeWidth={2.3} />
      <path d={GLINT[kind]} fill="none" stroke="#ffffff" strokeWidth={1.6} />
    </>
  )
}
