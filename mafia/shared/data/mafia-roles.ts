export type Role = 'mafia' | 'doctor' | 'detective' | 'citizen'

export interface RoleInfo {
  name: string
  /** Which side wins with this card. */
  side: 'mafia' | 'town'
  /** What the card tells its holder to do. */
  brief: string
  /** The card's whole job in a few words: the front door's showcase, the rules. */
  short: string
}

export const ROLES: Record<Role, RoleInfo> = {
  mafia: {
    name: 'مافيا',
    side: 'mafia',
    brief: 'كل ليلة تختارون ضحية. بالنهار سوّي نفسك مواطن بريء.',
    short: 'يختارون ضحية كل ليلة',
  },
  doctor: {
    name: 'الطبيب',
    side: 'town',
    brief: 'كل ليلة تختار واحد تحميه. إذا المافيا اختاروه، ما يموت.',
    short: 'يحمي واحد كل ليلة',
  },
  detective: {
    name: 'المحقق',
    side: 'town',
    brief: 'كل ليلة تحقق بواحد وتعرف إذا هو مافيا لو لا. لا تنكشف!',
    short: 'يكشف واحد كل ليلة',
  },
  citizen: {
    name: 'مواطن',
    side: 'town',
    brief: 'ما عندك قوة بالليل. بالنهار ناقش وصوّت واكشف المافيا.',
    short: 'يناقش ويصوّت بالنهار',
  },
}

/** One mafioso per four players, at least one: 5–7 → 1, 8–11 → 2, 12+ → 3. */
export function mafiaCount(players: number): number {
  return Math.max(1, Math.floor(players / 4))
}
