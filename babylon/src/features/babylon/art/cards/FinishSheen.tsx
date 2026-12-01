import { P } from '../palette'
import type { Finish } from '@shared/run/types'

/** The glaze's shine across the face: two diagonal streaks. */
const STREAKS = 'M66 5.2H80L22 134.8H8ZM86 5.2H90.4L32.4 134.8H28Z'

/** What a finish lays over everything on the face: a glassy streak for the glaze and the gold. */
export function FinishSheen({ finish }: { finish: Finish }) {
  if (finish === 'inscribed') return null
  return <path d={STREAKS} fill={finish === 'glazed' ? P.white : P.goldLit} fillOpacity={finish === 'glazed' ? 0.3 : 0.4} />
}
