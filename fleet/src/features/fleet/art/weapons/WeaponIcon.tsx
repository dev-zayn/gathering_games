import type { ReactElement } from 'react'
import { cn } from '@/lib/utils'
import type { Weapon } from '@shared/fleet/types'
import { INK } from '../kit'
import { P } from '../palette'
import { GLYPHS, type Stroke } from './glyphs'

/** The ink keyline around a stroke, so the stencil reads on any ground. */
const KEY = 6

/** A stroke's keyline and paint (a cut is ink alone). */
function paint(s: Stroke, key: string): ReactElement {
  if (s.cut) return <path key={key} d={s.d} fill={P.ink} stroke="none" />
  const w = s.w ?? 0
  return (
    <g key={key}>
      <path d={s.d} fill={w > 0 ? 'none' : P.ink} strokeWidth={w + KEY} />
      {w > 0 ? <path d={s.d} fill="none" stroke={P.yellow} strokeWidth={w} /> : <path d={s.d} fill={P.yellow} stroke="none" />}
    </g>
  )
}

/** A weapon's stencil in yellow, keylined in ink, each stroke over the last: the shot
 *  a crosshair, the salvo five missiles flying out in an X, the raid a jet on its
 *  dashed run, the blast a field gun under a 2 × 2 burst, the scan a 3 × 3 inside
 *  radar rings. */
export function WeaponIcon({ weapon, className }: { weapon: Weapon; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('art', className)}>
      <g {...INK}>
        {GLYPHS[weapon].map((s, i) => paint(s, String(i)))}
      </g>
    </svg>
  )
}
