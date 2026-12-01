import { useId } from 'react'
import { cn } from '@/lib/utils'
import { star } from '../geom'
import { BULL, DRAGON } from '../keepers/beasts'
import { P } from '../palette'
import { Relief } from '../Relief'
import { GOLD } from '../tones'
import { ARCH_BAND, ARCH_ROSETTES, DOOR, MIDDLE, PARADE, ROSETTES, TOWER_L, TOWER_R, WALL_L, WALL_R } from './gate'

/** A beast's crop in the keeper's square (its feet near the bottom), its height for a given width. */
const CROP = { x: 0, y: 0, w: 100, h: 86 } as const
const heightOf = (w: number) => (w * CROP.h) / CROP.w

/** The Ishtar Gate at dusk: an amber-to-rose sky behind its crenellations, the lapis brick
 *  warm in the last light, rows of gold bulls and dragons walking to the door, rosette
 *  bands, and the arched doorway dark for whatever stands in front of it. 360 × 240. */
export function GateArch({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = (name: string) => `gate-${uid}-${name}`
  const url = (name: string) => `url(#${id(name)})`
  return (
    <svg viewBox="0 0 360 240" aria-hidden className={cn('art', className)}>
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={P.duskRose} />
          <stop offset="1" stopColor={P.duskAmber} />
        </linearGradient>
        <linearGradient id={id('glow')} x1="0" y1="20" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={P.duskAmber} stopOpacity="0.44" />
          <stop offset="1" stopColor={P.duskAmber} stopOpacity="0" />
        </linearGradient>
        <pattern id={id('brick')} width="16" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 7.6H16M4 0V7.6M12 0V0M12 8V8" stroke={P.lapisDeep} strokeOpacity="0.38" strokeWidth="0.8" />
          <path d="M0 3.8H16M12 0V3.8M4 3.8V7.6" stroke={P.lapisDeep} strokeOpacity="0.38" strokeWidth="0.8" />
        </pattern>
        <symbol id={id('bull')} viewBox={`${String(CROP.x)} ${String(CROP.y)} ${String(CROP.w)} ${String(CROP.h)}`}>
          <Relief figure={BULL} tone={GOLD} />
        </symbol>
        <symbol id={id('dragon')} viewBox={`${String(CROP.x)} ${String(CROP.y)} ${String(CROP.w)} ${String(CROP.h)}`}>
          <Relief figure={DRAGON} tone={GOLD} />
        </symbol>
      </defs>
      <rect width="360" height="240" fill={url('sky')} />
      {/* Ishtar's evening star and Sin's young crescent */}
      <path d={star(36, 26, 8, 7, 2.6)} fill={P.goldLit} />
      <circle cx={36} cy={26} r={1.8} fill={P.white} />
      <path d="M318 14A9 9 0 1 0 330 27A7 7 0 1 1 318 14Z" fill={P.white} fillOpacity={0.85} />
      {[WALL_L, WALL_R, MIDDLE, TOWER_L, TOWER_R].map((d) => (
        <g key={d}>
          <path d={d} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={2} strokeLinejoin="round" />
          <path d={d} fill={url('brick')} />
        </g>
      ))}
      {/* the towers' sunward edges and their shaded flanks */}
      <path d="M71 38H75V240H71ZM229 38H233V240H229Z" fill={P.lapisLit} />
      <path d="M127 38H131V240H127ZM285 38H289V240H285Z" fill={P.lapisDeep} fillOpacity={0.7} />
      <path d={ROSETTES.petals} fill={P.white} stroke={P.lapisDeep} strokeWidth={1} />
      <path d={ROSETTES.hearts} fill={P.gold} />
      {PARADE.map(([kind, x, y, w, right]) => (
        <use
          key={`${String(x)}-${String(y)}`}
          href={`#${id(kind)}`}
          x={right ? -x - w : x}
          y={y}
          width={w}
          height={heightOf(w)}
          transform={right ? 'scale(-1 1)' : undefined}
        />
      ))}
      <path d={ARCH_BAND} fill={P.gold} stroke={P.lapisDeep} strokeWidth={2} />
      <path d={ARCH_ROSETTES.petals} fill={P.white} stroke={P.goldDeep} strokeWidth={0.9} />
      <path d={ARCH_ROSETTES.hearts} fill={P.goldDeep} />
      <path d={DOOR} fill={P.brickDeep} stroke={P.lapisDeep} strokeWidth={2} />
      <rect width="360" height="240" fill={url('glow')} />
      <path d="M-2 232H362V242H-2Z" fill={P.brickRaised} />
      <path d="M-2 232H362" stroke={P.clayDeep} strokeWidth={1.6} />
    </svg>
  )
}
