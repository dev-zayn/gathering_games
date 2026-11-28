import type { Role } from '@shared/data/mafia-roles'

/**
 * Each role's own colour, as classes: the card's panel, its deeper edge, its
 * type on paper. Only ever on that role's card, the verdict and the end, when
 * cards are turned: never on a screen the table can see at night.
 */
export const ROLE_LOOK: Record<Role, { panel: string; deep: string; text: string }> = {
  mafia: { panel: 'bg-blood', deep: 'bg-blood-deep', text: 'text-blood' },
  doctor: { panel: 'bg-doctor', deep: 'bg-doctor-deep', text: 'text-doctor-deep' },
  detective: { panel: 'bg-detective', deep: 'bg-detective-deep', text: 'text-detective-deep' },
  citizen: { panel: 'bg-citizen', deep: 'bg-citizen-deep', text: 'text-citizen-deep' },
}

/** The order roles are shown in: the deal, the rules. */
export const ROLE_ORDER: readonly Role[] = ['mafia', 'doctor', 'detective', 'citizen']
