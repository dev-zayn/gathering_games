import type { Role } from '@shared/data/mafia-roles'
import { Citizen } from './Citizen'
import { Detective } from './Detective'
import { Doctor } from './Doctor'
import { Mafioso } from './Mafioso'

/** A role's own portrait, as on its card. */
export function RolePortrait({ role, className }: { role: Role; className?: string }) {
  switch (role) {
    case 'mafia':
      return <Mafioso className={className} />
    case 'doctor':
      return <Doctor className={className} />
    case 'detective':
      return <Detective className={className} />
    case 'citizen':
      return <Citizen className={className} />
  }
}
