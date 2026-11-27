import { useMoments } from './moment-store'
import { SkipKey } from './SkipKey'

/**
 * The two overlays the director plays on: the world's (under the HUD: cards
 * dealt, bubbles, fingers flying to a seat) and the big moments' (over
 * everything but the turn alert). Neither takes a touch, but a big moment that
 * may be skipped.
 */
export function Theatre() {
  const moments = useMoments()
  return (
    <>
      <div aria-hidden dir="ltr" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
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
