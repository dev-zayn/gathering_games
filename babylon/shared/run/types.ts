// The run's contract: the cards, the hands, a run's state, the moves a player
// makes and what each move says happened. Pure data, JSON-safe: the host's
// page saves it, the relay carries it. RULES.md says what every rule is;
// `index.ts` is the public API over it.

// ── Cards ────────────────────────────────────────────────────────────────────

/** Babylon's sky and Marduk's spade: Shamash's sun, Sin's crescent, Ishtar's star, the marru. */
export type Suit = 'sun' | 'moon' | 'star' | 'spade'
export const SUITS: readonly Suit[] = ['sun', 'moon', 'star', 'spade']

/** 2–10, then J 11, Q 12, K 13, A 14. */
export type Rank = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14
export const RANKS: readonly Rank[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]

/** What an omen can fire into a card. */
export type Finish = 'glazed' | 'inscribed' | 'golden'

export interface Card {
  /** Unique in the run, kept for the card's life (1–52 the starting deck, then counting on). */
  id: number
  rank: Rank
  suit: Suit
  finish: Finish | null
}

// ── Hands ────────────────────────────────────────────────────────────────────

export type HandType =
  | 'high'
  | 'pair'
  | 'twoPair'
  | 'three'
  | 'straight'
  | 'flush'
  | 'fullHouse'
  | 'four'
  | 'straightFlush'
  | 'five'

/** Weakest first. */
export const HAND_TYPES: readonly HandType[] = [
  'high',
  'pair',
  'twoPair',
  'three',
  'straight',
  'flush',
  'fullHouse',
  'four',
  'straightFlush',
  'five',
]

// ── Seals (the cylinder seals a player owns: the run's modifiers) ─────────────

export type SealId =
  | 'scribe'
  | 'farmer'
  | 'ishtar'
  | 'shamash'
  | 'sin'
  | 'marduk'
  | 'enkidu'
  | 'rivers'
  | 'pebbles'
  | 'priestess'
  | 'merchant'
  | 'caravan'
  | 'bricks'
  | 'dawn'
  | 'silent'
  | 'trio'
  | 'ziggurat'
  | 'gardens'
  | 'palm'
  | 'sixty'
  | 'eclipse'
  | 'knuckles'
  | 'treasury'
  | 'bag'
  | 'porter'
  | 'echo'
  | 'lamassu'
  | 'hammurabi'
  | 'gilgamesh'
  | 'nebuchadnezzar'
  | 'tiamat'
  | 'epic'

export type Rarity = 'common' | 'uncommon' | 'rare'

/** A seal on the player's string. `uid` is unique in the run; `grow` is what a growing seal has gathered. */
export interface OwnedSeal {
  uid: number
  id: SealId
  grow: number
}

// ── Items (tablets and omens, held in two slots) ─────────────────────────────

export type TabletId = `tablet:${HandType}`
export type OmenId =
  | 'omen:sun'
  | 'omen:moon'
  | 'omen:star'
  | 'omen:spade'
  | 'omen:rise'
  | 'omen:clay'
  | 'omen:twin'
  | 'omen:lapis'
  | 'omen:cuneiform'
  | 'omen:gold'
  | 'omen:treasure'
export type ItemId = TabletId | OmenId

export interface OwnedItem {
  uid: number
  id: ItemId
}

// ── Keepers (each gate's third trial: a beast and its curse) ─────────────────

export type KeeperId =
  | 'lion'
  | 'dragon'
  | 'bull'
  | 'scorpion'
  | 'humbaba'
  | 'anzu'
  | 'ereshkigal'
  | 'pazuzu'
  | 'nergal'
  | 'lamashtu'

// ── The bazaar ───────────────────────────────────────────────────────────────

export type Good =
  | { kind: 'seal'; id: SealId; price: number }
  | { kind: 'item'; id: ItemId; price: number }

export interface Bazaar {
  /** Two stalls; null once bought. */
  goods: (Good | null)[]
  /** Rerolls bought this visit (the next costs REROLL_BASE + this). */
  rerolls: number
}

// ── A run ────────────────────────────────────────────────────────────────────

/** 0 the gate's first guard, 1 its second, 2 its keeper. */
export type TrialIndex = 0 | 1 | 2

export type Stage =
  /** Before a trial: fight it, or (not a keeper) slip past for its gift. */
  | 'map'
  | 'trial'
  /** The trial is beaten: the rewards on the table, waiting for `collect`. */
  | 'cashout'
  | 'bazaar'
  /** The last gate is open. A solo run may go on (`endless`). */
  | 'won'
  | 'lost'

export type Gift = { kind: 'silver'; amount: number } | { kind: 'item'; id: ItemId }

export interface Rewards {
  /** The trial's own: 3, 4 or 5. */
  trial: number
  /** One for every play left. */
  plays: number
  /** One for every 5 silver held, up to 4. */
  interest: number
  /** Seals that pay at the end (the merchant). */
  seals: number
  total: number
}

export interface Run {
  seed: number
  /** How many gates make the run (8 solo; 3, 5 or 8 in a room). */
  gates: number
  /** 1-based; past `gates` once a solo run goes on. */
  gate: number
  trial: TrialIndex
  stage: Stage
  /** Every card the player owns. */
  deck: Card[]
  /** The draw pile, top first (ids). Secret: never in a view. */
  draw: number[]
  /** In the hand, in the player's order (ids). */
  hand: number[]
  /** Played or thrown this trial (ids). */
  spent: number[]
  /** This trial's points so far, and what it asks. */
  total: number
  target: number
  /**
   * The trial's hand size, set when it starts (on the map: the coming trial's,
   * before Lamashtu's draw). A seal bought or sold mid-trial changes it only
   * from the next trial on, so it is kept rather than derived.
   */
  handSize: number
  plays: number
  discards: number
  /** Plays made this trial (for «first play» seals). */
  played: number
  silver: number
  seals: OwnedSeal[]
  items: OwnedItem[]
  /** Each hand's level, from 1. */
  levels: Record<HandType, number>
  /** One keeper per gate, drawn at the start (index gate − 1); endless gates draw more. */
  keepers: KeeperId[]
  /** The lion's silenced suit this trial, or null. */
  silencedSuit: Suit | null
  /** The seal Lamashtu put to sleep this trial (uid), or null. */
  asleep: number | null
  /** What slipping past the coming trial would give (map stage, trials 0 and 1). */
  gift: Gift | null
  bazaar: Bazaar | null
  /** The beaten trial's rewards (cashout stage). */
  rewards: Rewards | null
  /** The next uid for a seal or an item, the next id for a new card. */
  nextUid: number
  nextCardId: number
  /** How many chance rolls the run has made (each roll is seeded by this count). */
  luck: number
  /** Keepers beaten, all run. */
  keepersBeaten: number
  /** The run's tallies: all points scored, the best single play, trials beaten. */
  stats: { points: number; bestPlay: number; cleared: number; hands: Record<HandType, number> }
}

// ── Moves ────────────────────────────────────────────────────────────────────

export type RunAction =
  | { type: 'fight' }
  | { type: 'skip' }
  /** Cards in the order they are to score. */
  | { type: 'play'; cards: number[] }
  | { type: 'discard'; cards: number[] }
  /** The hand in a new order (the same ids). */
  | { type: 'order'; hand: number[] }
  /** The seals in a new order (the same uids). */
  | { type: 'arrange'; seals: number[] }
  | { type: 'use'; item: number; cards?: number[] }
  /** A seal (by uid) or an item (by uid) sold. */
  | { type: 'sell'; uid: number }
  | { type: 'buy'; stall: number }
  | { type: 'reroll' }
  | { type: 'collect' }
  | { type: 'leave' }
  /** A solo run past its last gate goes on. */
  | { type: 'endless' }

// ── What a move says happened (the screen plays these one by one) ─────────────

/** One beat of a play's count. Running totals after the beat, so the screen never adds. */
export type ScoreStep =
  | { k: 'hand'; hand: HandType; level: number; points: number; mult: number }
  /** A card scores (or is silenced: it adds nothing). `again` on an echo's second time. */
  | { k: 'card'; card: number; silenced?: true; again?: true; add: Delta; points: number; mult: number }
  /** A card's finish. */
  | { k: 'finish'; card: number; finish: Finish; add: Delta; points: number; mult: number }
  /** A seal speaks; `card` when it answered a card. */
  | { k: 'seal'; seal: number; card?: number; add: Delta; points: number; mult: number }

/** What one beat adds: points, mult, a multiplier on the mult, silver. */
export interface Delta {
  points?: number
  mult?: number
  times?: number
  silver?: number
}

export type RunEvent =
  /** A trial begins: its target and the first hand dealt. */
  | { k: 'deal'; cards: number[] }
  | { k: 'draw'; cards: number[] }
  | {
      k: 'play'
      cards: number[]
      hand: HandType
      level: number
      /** The cards that count, in order. */
      scoring: number[]
      steps: ScoreStep[]
      points: number
      mult: number
      /** points × mult, floored. */
      score: number
      /** The trial's total after it. */
      total: number
    }
  /** `silver`: what the caravan paid for the throw. */
  | { k: 'discard'; cards: number[]; silver?: number }
  /** Pazuzu's wind: cards blown out of the hand. */
  | { k: 'blown'; cards: number[] }
  | { k: 'cleared'; rewards: Rewards }
  | { k: 'lost' }
  | { k: 'won' }
  | { k: 'skip'; gift: Gift }
  | { k: 'buy'; good: Good }
  | { k: 'sell'; uid: number; silver: number }
  /** An item used: what changed in which cards (the cards as they are now), silver gained, a hand levelled. */
  | { k: 'use'; item: ItemId; cards: Card[]; removed: number[]; silver?: number; level?: { hand: HandType; to: number } }
  | { k: 'reroll' }
  /** A seal grew (palm, bricks, gilgamesh). */
  | { k: 'grow'; seal: number; grow: number }

export type ActResult = { run: Run; events: RunEvent[] } | { error: string }
