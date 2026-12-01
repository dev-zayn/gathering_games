import type { FleetView } from '@shared/protocol'
import { useMoments } from './moment-store'
import { SkipKey } from './SkipKey'
import { useDirector } from './use-director'

interface Props {
  view: FleetView
  me: string
  /** The host's clock against this phone's, for the table's pace. */
  clockOffset: number
}

/**
 * The two overlays the director plays on: the world's (missiles, splashes and fire over the
 * grids) and the big moments' (the battle joined, a craft sunk, the result). Neither takes
 * a touch, but a big moment that may be skipped.
 */
export function Theatre({ view, me, clockOffset }: Props) {
  useDirector(view, me, clockOffset)
  const moments = useMoments()
  return (
    <>
      <div aria-hidden dir="ltr" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        {moments.flatMap((m) => (m.layer === 'world' ? [<div key={m.id}>{m.node}</div>] : []))}
      </div>
      <div className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
        <SkipKey shown={moments.some((m) => m.skippable)} />
        <div aria-hidden dir="ltr" className="absolute inset-0">
          {moments.flatMap((m) => (m.layer === 'big' ? [<div key={m.id}>{m.node}</div>] : []))}
        </div>
      </div>
    </>
  )
}
