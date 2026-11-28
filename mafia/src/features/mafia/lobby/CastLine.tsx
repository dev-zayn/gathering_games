import { ROLES, mafiaCount, type Role } from '@shared/data/mafia-roles'
import type { MafiaOptions } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { ROLE_LOOK } from '../data/role-looks'

interface Props {
  /** Players in the room. */
  present: number
  options: MafiaOptions
}

/** The cast the deal will make for the room as it is: how many of each card, each in its colour. */
export function CastLine({ present, options }: Props) {
  const mafia = mafiaCount(present)
  const specials = (options.doctor ? 1 : 0) + (options.detective ? 1 : 0)
  const cast: [Role, number][] = [
    ['mafia', mafia],
    ['doctor', options.doctor ? 1 : 0],
    ['detective', options.detective ? 1 : 0],
    ['citizen', Math.max(0, present - mafia - specials)],
  ]
  return (
    <ul aria-label="الأدوار اللي تتوزّع" className="flex flex-wrap justify-center gap-2">
      {cast
        .filter(([, n]) => n > 0)
        .map(([role, n]) => (
          <li key={role} className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper-lit py-0.5 ps-1 pe-3 font-display text-17 leading-snug text-ink">
            <span aria-hidden className={cn('size-4 rounded-full border-2 border-ink', ROLE_LOOK[role].panel)} />
            {n > 1 ? `${String(n)} ${role === 'citizen' ? 'مواطنين' : ROLES[role].name}` : ROLES[role].name}
          </li>
        ))}
    </ul>
  )
}
