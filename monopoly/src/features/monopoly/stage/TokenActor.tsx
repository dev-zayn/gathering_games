import { useLayoutEffect, useRef } from 'react'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { cn } from '@/lib/utils'
import type { TokenId } from '@shared/data/tokens'
import { atPoint } from './lib/hop-frames'
import type { Point } from './lib/spots'
import type { TokenRig } from './lib/token-rig'

interface Props {
  who: string
  token: TokenId
  at: Point
  current: boolean
  mine: boolean
  rig: TokenRig
}

/**
 * A player's piece. The chain, feet first: `actor` at its spot on the board, its
 * flat shadow and ring beside `lift` (the height of a hop), the billboard turned
 * to the viewer, `squash` for the body of a hop, then the art. Each link is one
 * transform on the compositor; the rig plays them, React only says where it rests.
 */
export function TokenActor({ who, token, at, current, mine, rig }: Props) {
  const actor = useRef<HTMLDivElement>(null)
  const lift = useRef<HTMLDivElement>(null)
  const squash = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!actor.current || !lift.current || !squash.current || !shadow.current || !probe.current) return
    rig.attach(who, { actor: actor.current, lift: lift.current, squash: squash.current, shadow: shadow.current, probe: probe.current })
    return () => {
      rig.detach(who)
    }
  }, [rig, who])

  useLayoutEffect(() => {
    rig.rest(who, at)
  }, [rig, who, at])

  return (
    <div ref={actor} className="st-actor" style={{ transform: atPoint(at) }}>
      <div ref={shadow} className="st-token-shadow" />
      {current && <div className="st-token-ring" />}
      <div ref={lift} className="st-lift">
        <div className="st-bb">
          <div className={cn('st-grow', current && 'st-grow-current')}>
            <div ref={squash} className="st-squash">
              <div ref={probe} className={cn('st-token', current && 'live')}>
                <TokenArt id={token} className="st-token-art" />
              </div>
              {mine && <div className="st-me-pip" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
