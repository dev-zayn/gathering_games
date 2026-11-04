import type { CoupRole } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { EMBLEMS } from '../data/emblems'
import { ROLE_STYLE } from '../lib/roles'

interface Props {
  role: CoupRole
  className?: string
}

/** A character's emblem, from the court's art, in its own two colours. */
export function Emblem({ role, className }: Props) {
  const art = EMBLEMS[role]
  const style = ROLE_STYLE[role]
  return (
    <svg aria-hidden viewBox={`0 0 ${String(art.w)} ${String(art.h)}`} className={cn('shrink-0', className)}>
      {art.paths.map((p) => (
        <path key={p.d} d={p.d} className={p.tone === 0 ? style.fill : style.fill2} />
      ))}
    </svg>
  )
}
