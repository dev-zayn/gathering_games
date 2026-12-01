// Upgrade tickets and magician's tricks: names, prices, how many cards each
// takes, and what each says. RULES.md, "Items: tickets and tricks".

import { HAND_TYPES } from '../types'
import type { HandType, ItemId, TrickId, TicketId } from '../types'
import { HANDS } from './hands'

export interface ItemInfo {
  id: ItemId
  kind: 'ticket' | 'trick'
  name: string
  price: number
  /** How many cards from the hand it takes: [min, max] ([0, 0]: none). */
  cards: readonly [number, number]
  text: string
  /** The hand a ticket levels. */
  hand?: HandType
}

/** A ticket is named for the hand it upgrades: «تذكرة الزوج». */
const TICKET_NAMES: Readonly<Record<HandType, string>> = {
  high: 'تذكرة أعلى ورقة',
  pair: 'تذكرة الزوج',
  twoPair: 'تذكرة الزوجين',
  three: 'تذكرة الثلاثية',
  straight: 'تذكرة المتتالية',
  flush: 'تذكرة اللون الواحد',
  fullHouse: 'تذكرة البيت الكامل',
  four: 'تذكرة الرباعية',
  straightFlush: 'تذكرة المتتالية الملوّنة',
  five: 'تذكرة الخماسية',
}

const ticket = (hand: HandType): ItemInfo => ({
  id: `ticket:${hand}`,
  kind: 'ticket',
  name: TICKET_NAMES[hand],
  price: 3,
  cards: [0, 0],
  text: `يد «${HANDS[hand].name}»: مستوى إضافي`,
  hand,
})

const trick = (id: TrickId, name: string, cards: readonly [number, number], text: string, price = 3): ItemInfo => ({
  id,
  kind: 'trick',
  name,
  price,
  cards,
  text,
})

export const ITEMS: Readonly<Record<ItemId, ItemInfo>> = {
  'ticket:high': ticket('high'),
  'ticket:pair': ticket('pair'),
  'ticket:twoPair': ticket('twoPair'),
  'ticket:three': ticket('three'),
  'ticket:straight': ticket('straight'),
  'ticket:flush': ticket('flush'),
  'ticket:fullHouse': ticket('fullHouse'),
  'ticket:four': ticket('four'),
  'ticket:straightFlush': ticket('straightFlush'),
  'ticket:five': ticket('five'),
  'trick:heart': trick('trick:heart', 'خدعة القلب', [1, 3], 'حتى 3 أوراق من يدك تصبح قلبًا'),
  'trick:diamond': trick('trick:diamond', 'خدعة الديناري', [1, 3], 'حتى 3 أوراق من يدك تصبح ديناري'),
  'trick:club': trick('trick:club', 'خدعة السباتي', [1, 3], 'حتى 3 أوراق من يدك تصبح سباتي'),
  'trick:spade': trick('trick:spade', 'خدعة البستوني', [1, 3], 'حتى 3 أوراق من يدك تصبح بستوني'),
  'trick:rise': trick('trick:rise', 'خدعة الصعود', [1, 2], 'ورقة أو ورقتان ترتفعان درجة (الآس يبقى آسًا)'),
  'trick:vanish': trick('trick:vanish', 'خدعة الإخفاء', [1, 2], 'ورقة أو ورقتان تختفيان من أوراقك نهائيًا'),
  'trick:copy': trick('trick:copy', 'خدعة النسخ', [1, 1], 'ورقة واحدة تُنسخ: نسخة جديدة تنضم إلى أوراقك'),
  'trick:gloss': trick('trick:gloss', 'خدعة اللمعان', [1, 2], 'ورقة أو ورقتان تصبحان لامعتين: +4 مضاعف'),
  'trick:engrave': trick('trick:engrave', 'خدعة الحفر', [1, 2], 'ورقة أو ورقتان تُحفران: +35 نقطة'),
  'trick:gild': trick('trick:gild', 'خدعة الذهب', [1, 1], 'ورقة واحدة تُذهَّب: +2 فيش كلما احتُسبت'),
  'trick:jackpot': trick('trick:jackpot', 'الجائزة الكبرى', [0, 0], '+8 فيش', 4),
}

export const TICKET_IDS: readonly TicketId[] = HAND_TYPES.map((h) => `ticket:${h}` as const)

export const TRICK_IDS: readonly TrickId[] = [
  'trick:heart',
  'trick:diamond',
  'trick:club',
  'trick:spade',
  'trick:rise',
  'trick:vanish',
  'trick:copy',
  'trick:gloss',
  'trick:engrave',
  'trick:gild',
  'trick:jackpot',
]

export const ITEM_IDS: readonly ItemId[] = [...TICKET_IDS, ...TRICK_IDS]

/** Every item sells for 1 money. */
export const ITEM_SELL_PRICE = 1
