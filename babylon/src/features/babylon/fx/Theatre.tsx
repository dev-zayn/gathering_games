import type { BabylonView } from '@shared/protocol'
import { useMoments } from './moment-store'
import { SkipKey } from './SkipKey'
import { useDirector } from './use-director'

/**
 * The two overlays the director plays on: the world's (words over the table) and
 * the big moments' (a gate opening, a keeper waking, the run's end). Neither takes
 * a touch, but a big moment that may be skipped.
 */
export function Theatre({ view }: { view: BabylonView }) {
  useDirector(view)
  const moments = useMoments()
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        {moments.flatMap((m) => (m.layer === 'world' ? [<div key={m.id}>{m.node}</div>] : []))}
      </div>
      <div className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
        <SkipKey shown={moments.some((m) => m.skippable)} />
        <div aria-hidden className="absolute inset-0">
          {moments.flatMap((m) => (m.layer === 'big' ? [<div key={m.id}>{m.node}</div>] : []))}
        </div>
      </div>
    </>
  )
}
