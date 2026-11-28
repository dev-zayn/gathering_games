import { ROLES, type Role } from '@shared/data/mafia-roles'
import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Mugshot } from '../../cards/Mugshot'
import { ROLE_LOOK } from '../../data/role-looks'
import { lookByName } from '../../lib/seats'

interface Props {
  room: RoomView
  seats: readonly { name: string; role: Role; alive: boolean }[]
}

/** Columns for the whole table: three while few, five across for a full one. */
const cols = (n: number) => (n <= 6 ? 'grid-cols-3' : n <= 12 ? 'grid-cols-4' : 'grid-cols-5')

/** Everyone's photograph with their card's name pinned under it, the dead struck through: the mafia first. */
export function Lineup({ room, seats }: Props) {
  const rows = [...seats].sort((a, b) => Number(b.role === 'mafia') - Number(a.role === 'mafia'))
  return (
    <ul className={cn('grid gap-2', cols(rows.length))}>
      {rows.map((s, i) => (
        <li key={s.name} className="flex animate-pop flex-col items-center" style={{ animationDelay: `${String(300 + i * 60)}ms` }}>
          <Mugshot look={lookByName(room, s.name)} name={s.name} out={!s.alive} size={rows.length > 12 ? 'sm' : 'md'} className="w-full" />
          <span className={cn('-mt-1.5 rounded-full border-2 border-ink px-2 pt-0.5 font-display text-13 leading-snug text-paper-lit', ROLE_LOOK[s.role].panel)}>
            {ROLES[s.role].name}
          </span>
        </li>
      ))}
    </ul>
  )
}
