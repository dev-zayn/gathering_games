import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P } from '../ink'
import { lookOf } from './looks'
import type { Mood } from './moods'
import { Body } from './parts/Body'
import { Brows } from './parts/Brows'
import { Eyes } from './parts/Eyes'
import { FacialHair } from './parts/FacialHair'
import { Glasses } from './parts/Glasses'
import { Head } from './parts/Head'
import { Marks } from './parts/Marks'
import { Mouth } from './parts/Mouth'
import { Nose } from './parts/Nose'
import { SweatDrop } from './parts/SweatDrop'
import { Wear } from './wear/Wear'

/** One of the twelve faces round the rug (`look` wraps round them), head and
 *  shoulders, in any mood: a bust centred on (50, 44) whose shoulders run off the
 *  bottom, to sit inside a round seat. Under `.live` it blinks, a `talk` mouth moves
 *  and a `sweat` drop slides. */
export function Face({
  look,
  mood = 'calm',
  className,
  style,
}: {
  look: number
  mood?: Mood
  className?: string
  style?: CSSProperties
}) {
  const l = lookOf(look)
  const pat = useId()
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      {l.head === 'shemagh' && (
        <defs>
          <pattern
            id={pat}
            width={6}
            height={6}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45 50 40)"
          >
            <rect width={6} height={6} fill={P.paper} />
            <path d="M0 3H6M3 0V6" stroke={P.ink} strokeWidth={0.9} strokeOpacity={0.7} />
            <rect x={1.9} y={1.9} width={2.2} height={2.2} fill={P.ink} />
          </pattern>
        </defs>
      )}
      <g {...INK}>
        <Body look={l} />
        <Wear look={l} layer="back" pat={pat} />
        <Head look={l} />
        <Wear look={l} layer="front" pat={pat} />
        <Marks look={l} />
        <Eyes look={l} mood={mood} />
        <Brows look={l} mood={mood} />
        <Nose look={l} />
        <FacialHair look={l} layer="beard" />
        <Mouth look={l} mood={mood} />
        <FacialHair look={l} layer="moustache" />
        <Glasses look={l} />
        {mood === 'sweat' && <SweatDrop />}
      </g>
    </svg>
  )
}
