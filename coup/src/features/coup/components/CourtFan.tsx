import { COUP_ROLES } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { CourtCard } from './CourtCard'

/** The court's six characters fanned out like a hand, each card dealt in after the last. */
export function CourtFan({ className }: { className?: string }) {
  const mid = (COUP_ROLES.length - 1) / 2
  return (
    <div aria-hidden dir="ltr" className={cn('relative flex h-28 items-end justify-center', className)}>
      {COUP_ROLES.map((role, i) => {
        const off = i - mid
        return (
          <div
            key={role}
            className="-mx-3 origin-bottom animate-rise-in"
            style={{ transform: `rotate(${String(off * 9)}deg) translateY(${String(Math.abs(off) * 5)}px)`, animationDelay: `${String(120 + i * 90)}ms` }}
          >
            <CourtCard role={role} size="sm" className="w-14 p-2" />
          </div>
        )
      })}
    </div>
  )
}
