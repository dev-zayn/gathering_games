import type { MonopolyView } from '@shared/protocol'
import { DiceShaker } from './moments/DiceShaker'
import { useMoments } from './moment-store'
import { SkipKey } from './SkipKey'
import { useDirector } from './use-director'

interface Props {
  view: MonopolyView
  me: string
}

/**
 * The two overlays the director plays on: the world's (under the HUD: dice,
 * things on the board) and the big moments' (over everything but the turn alert).
 * Neither takes a touch, but a big moment that may be skipped.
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
          <DiceShaker />
        </div>
      </div>
    </>
  )
}
