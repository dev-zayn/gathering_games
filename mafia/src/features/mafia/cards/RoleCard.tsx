import { ROLES, type Role } from '@shared/data/mafia-roles'
import { cn } from '@/lib/utils'
import { RolePortrait } from '../art/RolePortrait'
import { ROLE_LOOK } from '../data/role-looks'

const NAME = { lg: 'text-40', md: 'text-28', sm: 'text-17' } as const
const SIDE = { lg: 'text-13', md: 'text-11', sm: 'hidden' } as const

interface Props {
  role: Role
  /** The name's size, for the card's size: a held card, a door's, a tile's. */
  size?: keyof typeof NAME
  className?: string
}

/**
 * A role card face up: the role's portrait in its own colour under a spotlight,
 * a newsprint band with its name and the side it plays for.
 */
export function RoleCard({ role, size = 'md', className }: Props) {
  const look = ROLE_LOOK[role]
  const info = ROLES[role]
  return (
    <div className={cn('flex aspect-5/7 flex-col overflow-hidden rounded-card border-2 border-ink bg-paper-lit p-1.5', className)}>
      <div className={cn('relative flex-1 overflow-hidden rounded-control border-2 border-ink', look.panel)}>
        <div aria-hidden className="absolute inset-0 bg-radial from-paper-lit/45 via-transparent to-transparent to-75%" />
        <RolePortrait role={role} className="absolute inset-x-0 -bottom-1 mx-auto w-11/12" />
      </div>
      <div className="flex flex-col items-center pt-1">
        <span className={cn('font-display leading-tight text-ink', NAME[size])}>{info.name}</span>
        <span className={cn('-mt-0.5 font-semibold text-ink-soft', SIDE[size])}>{info.side === 'mafia' ? 'ويّا المافيا' : 'ويّا المدينة'}</span>
      </div>
    </div>
  )
}
