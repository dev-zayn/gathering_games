import { cn } from '@/lib/utils'
import { INK } from '../kit'
import { P } from '../palette'

const FLAME = 'M50 99C42 92 41 85 43.5 79H56.5C59 85 58 92 50 99Z'
const FLAME_CORE = 'M50 93C46 88 46 84 47.5 80H52.5C54 84 54 88 50 93Z'
const BODY = 'M43 24H57V79H43Z'
const BODY_SHADE = 'M51.5 24H57V79H51.5Z'
const NOSE = 'M43 25C43 15 46.5 8 50 3C53.5 8 57 15 57 25Z'
const NOSE_SHADE = 'M51.5 4.5C54.5 9 57 16 57 25H51.5Z'
const FINS = 'M43 60L29 75V83L43 78ZM57 60L71 75V83L57 78Z'
const FINS_SHADE = 'M57 60L71 75V83L57 78Z'
const CANARDS = 'M43 36L35 45H43ZM57 36L65 45H57Z'

/** A missile climbing, nose up: a white body with a red nose, a stencil band, fins,
 *  and its exhaust flame. */
export function Missile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        <path d={FLAME} fill={P.orange} strokeWidth={3.5} />
        <path d={FLAME_CORE} fill={P.yellowLit} stroke="none" />
        <path d={`${FINS}${CANARDS}`} fill={P.steelLit} strokeWidth={3.5} />
        <path d={FINS_SHADE} fill={P.steel} stroke="none" />
        <path d={`${FINS}${CANARDS}`} fill="none" strokeWidth={3.5} />
        <path d={BODY} fill={P.white} stroke="none" />
        <path d={BODY_SHADE} fill={P.whiteDeep} stroke="none" />
        <path d="M43 31H57V36H43Z" fill={P.yellow} stroke="none" />
        <path d="M43 66H57V69H43Z" fill={P.steel} stroke="none" />
        <path d={BODY} fill="none" strokeWidth={3.5} />
        <path d={NOSE} fill={P.red} stroke="none" />
        <path d={NOSE_SHADE} fill={P.redDeep} stroke="none" />
        <path d={NOSE} fill="none" strokeWidth={3.5} />
      </g>
    </svg>
  )
}
