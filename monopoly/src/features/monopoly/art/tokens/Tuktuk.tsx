import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Sticker } from './Sticker'

const WHEEL = (
  <g className="tk-tuktuk-wheel">
    <circle r={10.5} fill="#33261a" />
    <circle r={6} fill="#f3c64a" strokeWidth={2} />
    <path d="M0 -5.5V5.5M-4.8 -2.8L4.8 2.8M-4.8 2.8L4.8 -2.8" fill="none" strokeWidth={1.8} />
  </g>
)

const ART = (
  <>
    <g className="tk-tuktuk-body">
      {/* exhaust pipe */}
      <path d="M82 72H91" fill="none" strokeWidth={5} />
      {/* the cabin's arch: a canopy that runs down into the windscreen */}
      <path d="M18 56C20 30 34 9 56 9H80Q88 9 88 19V56Z" fill="#e4322b" />
      <path d="M34 16C39 13 47 12 56 12H78Q83 12 84 16Z" fill="#ff7a68" stroke="none" />
      {/* windscreen */}
      <path d="M26 54C27 37 37 20 51 19H57V54Z" fill="#bfe8f0" />
      <path d="M31 51C32 40 37 30 44 24H48C42 30 38 40 37 51Z" fill="#eafaff" stroke="none" />
      {/* the open side, the seat inside */}
      <path d="M62 19H83V54H62Z" fill="#6d1a14" />
      <path d="M70 54V40Q70 36 74 36H80V54Z" fill="#f3c64a" strokeWidth={2} />
      {/* the eyes in the windscreen */}
      <g className="tk-blink">
        <circle cx={37} cy={38} r={6.8} fill="#fff" strokeWidth={2.2} />
        <circle cx={34.6} cy={39} r={3.3} fill="#2a1c10" stroke="none" />
        <circle cx={33.6} cy={37.6} r={1.1} fill="#fff" stroke="none" />
      </g>
      <g className="tk-blink">
        <circle cx={49} cy={38} r={6.8} fill="#fff" strokeWidth={2.2} />
        <circle cx={46.6} cy={39} r={3.3} fill="#2a1c10" stroke="none" />
        <circle cx={45.6} cy={37.6} r={1.1} fill="#fff" stroke="none" />
      </g>
      {/* the fringe under the roof */}
      <g className="tk-tuktuk-fringe">
        <path
          d="M40 19H83V22L80 27L77 22L74 27L71 22L68 27L65 22L62 27L59 22L56 27L53 22L50 27L47 22L44 27L41 22Z"
          fill="#f3c64a"
          strokeWidth={1.8}
        />
      </g>
      {/* the tub */}
      <path d="M12 70C11 60 15 53 23 52H84Q88 52 88 56V70Q88 76 82 76H18Q13 76 12 70Z" fill="#e4322b" />
      <path d="M12 69C15 70 17 70 21 70H88V70Q88 76 82 76H18Q13 76 12 70Z" fill="#a81f1a" stroke="none" />
      <path d="M23 55H85V57.5H20Z" fill="#ff7a68" stroke="none" />
      {/* the painter's stripe */}
      <path d="M46 59.5H88V64.5H46Z" fill="#fff4d9" strokeWidth={1.6} />
      <path d="M52 62H55M60 62H63M68 62H71M76 62H79" fill="none" stroke="#e4322b" strokeWidth={2.4} />
      {/* headlight and the grin */}
      <circle cx={19} cy={60} r={5.6} fill="#ffe27a" />
      <circle cx={17.5} cy={58.5} r={1.6} fill="#fff" stroke="none" />
      <path d="M29 61Q34 67 40 60.5" fill="none" />
    </g>
    <path d="M13 78A12 12 0 0 1 37 78M58 78A12 12 0 0 1 82 78" fill="#6d1a14" />
    <g transform="translate(25 81.5)">{WHEEL}</g>
    <g transform="translate(70 81.5)">{WHEEL}</g>
  </>
)

const PUFFS = (
  <g stroke="#2a1c10" strokeWidth={2} fill="#fff4d9">
    <circle className="tk-tuktuk-puff" cx={92} cy={62} r={4.2} />
    <circle className="tk-tuktuk-puff tk-tuktuk-puff-late" cx={95} cy={65} r={3} />
  </g>
)

/** The red tuktuk: fringe, spinning wheels, a little smoke. */
export function Tuktuk({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={cn('art', className)} style={style} aria-hidden>
      <Sticker free={PUFFS}>{ART}</Sticker>
    </svg>
  )
}
