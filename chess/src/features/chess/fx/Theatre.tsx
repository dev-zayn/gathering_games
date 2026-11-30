import type { ChessView } from '@shared/protocol'
import { useMoments } from './moment-store'
import { SkipKey } from './SkipKey'
import { useDirector } from './use-director'

interface Props {
  view: ChessView
  me: string
}

/**
 * The two overlays the director plays on: the world's (words and sparks off the
 * squares) and the big moments' (the kings facing off, the result). Neither takes
 * a touch, but a big moment that may be skipped.
 */
export function Theatre({ view, me }: Props) {
  useDirector(view, me)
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
