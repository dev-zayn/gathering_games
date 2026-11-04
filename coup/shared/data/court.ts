import { COUP_ROLES, type CoupAction, type CoupCard, type CoupFifth, type CoupOptions, type CoupRole } from '../protocol'

// The court: fifteen cards, three of each character in play, and what
// each action costs, claims and can be blocked by. The engine and the
// phones read the same table. A card's id is the card on the wire: three
// per character in COUP_ROLES' order, so never reorder COUP_ROLES.

export const COPIES = 3

export const roleOf = (id: number): CoupRole => COUP_ROLES[Math.floor(id / COPIES)] ?? 'duke'

export const cardOf = (id: number): CoupCard => ({ id, role: roleOf(id) })

/** The five characters dealt: the Ambassador or the Inquisitor. */
export const rolesIn = (fifth: CoupFifth): CoupRole[] => ['duke', 'assassin', 'captain', fifth, 'contessa']

/** The court deck for a game, in id order. */
export function courtOf(options: CoupOptions): number[] {
  return rolesIn(options.fifth).flatMap((role) => {
    const base = COUP_ROLES.indexOf(role) * COPIES
    return Array.from({ length: COPIES }, (_, i) => base + i)
  })
}

export const STARTING_COINS = 2
export const HAND = 2
export const COUP_COST = 7
export const ASSASSINATE_COST = 3
/** At this many coins a turn has to be a coup. */
export const MUST_COUP = 10

export interface ActionRule {
  /** The character it claims; null needs no character. */
  role: (fifth: CoupFifth) => CoupRole | null
  /** Paid up front, back if a challenge shows the claim was a lie. */
  cost: number
  /** It names another player. */
  targeted: boolean
  /** Who may block it, and with which characters: anyone (foreign aid) or its target. */
  blockers: (fifth: CoupFifth) => CoupRole[]
  blockedBy: 'anyone' | 'target' | null
  /** Played with this fifth character only. */
  only?: CoupFifth
}

export const ACTIONS: Record<CoupAction, ActionRule> = {
  income: { role: () => null, cost: 0, targeted: false, blockers: () => [], blockedBy: null },
  aid: { role: () => null, cost: 0, targeted: false, blockers: () => ['duke'], blockedBy: 'anyone' },
  coup: { role: () => null, cost: COUP_COST, targeted: true, blockers: () => [], blockedBy: null },
  tax: { role: () => 'duke', cost: 0, targeted: false, blockers: () => [], blockedBy: null },
  assassinate: { role: () => 'assassin', cost: ASSASSINATE_COST, targeted: true, blockers: () => ['contessa'], blockedBy: 'target' },
  steal: { role: () => 'captain', cost: 0, targeted: true, blockers: (fifth) => ['captain', fifth], blockedBy: 'target' },
  exchange: { role: (fifth) => fifth, cost: 0, targeted: false, blockers: () => [], blockedBy: null },
  examine: { role: () => 'inquisitor', cost: 0, targeted: true, blockers: () => [], blockedBy: null, only: 'inquisitor' },
}

/** The actions on offer at this table, in the order the keys show them. */
export const actionsIn = (fifth: CoupFifth): CoupAction[] =>
  (['income', 'aid', 'coup', 'tax', 'assassinate', 'steal', 'exchange', 'examine'] as const).filter((a) => {
    const only = ACTIONS[a].only
    return !only || only === fifth
  })

/** Cards drawn on an exchange: two for the Ambassador, one for the Inquisitor. */
export const exchangeDraw = (fifth: CoupFifth): number => (fifth === 'ambassador' ? 2 : 1)
