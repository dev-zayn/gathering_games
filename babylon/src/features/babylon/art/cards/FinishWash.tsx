import { P } from '../palette'
import { FACE } from './frame'
import { INSCRIPTION } from './wedges'
import type { Finish } from '@shared/run/types'

/** What a finish lays on the face under the pips: the glaze's blue, the scribe's wedges, the gilding. */
export function FinishWash({ finish }: { finish: Finish }) {
  switch (finish) {
    case 'glazed':
      return (
        <g>
          <path d={FACE} fill={P.glaze} fillOpacity={0.42} />
          <path d={FACE} fill="none" stroke={P.lapisLit} strokeWidth={2.4} strokeOpacity={0.55} />
        </g>
      )
    case 'inscribed':
      return (
        <g>
          <path d={FACE} fill={P.tablet} fillOpacity={0.55} />
          <path d={INSCRIPTION} fill={P.clayDeep} fillOpacity={0.15} />
        </g>
      )
    case 'golden':
      return <path d={FACE} fill={P.gold} fillOpacity={0.5} />
  }
}
