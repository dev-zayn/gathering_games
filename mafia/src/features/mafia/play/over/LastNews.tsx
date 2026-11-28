import { ROLES, type Role } from '@shared/data/mafia-roles'

interface Props {
  last: { by: 'night' | 'vote'; name: string | null }
  seats: readonly { name: string; role: Role }[]
}

/**
 * What decided the game, as the paper's last line: the game ends the moment a
 * side wins, so the town never saw that night's paper or that vote's verdict.
 */
export function LastNews({ last, seats }: Props) {
  if (!last.name) return null
  const role = seats.find((s) => s.name === last.name)?.role
  const line =
    last.by === 'night'
      ? `آخر خبر: المافيا قتلت ${last.name} بالليل`
      : `آخر خبر: ${last.name} طلع بالتصويت… وكان ${role ? ROLES[role].name : '؟'}`
  return <p className="mt-1 rounded-paper newsprint px-3 pt-0.5 font-display text-17 leading-snug text-ink shadow-paper">{line}</p>
}
