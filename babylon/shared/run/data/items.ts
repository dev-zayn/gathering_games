// Star tablets and omens: names, prices, how many cards each takes, and what
// each says. RULES.md, "Items: tablets and omens".

import { HAND_TYPES } from '../types'
import type { HandType, ItemId, OmenId, TabletId } from '../types'
import { HANDS } from './hands'

export interface ItemInfo {
  id: ItemId
  kind: 'tablet' | 'omen'
  name: string
  price: number
  /** How many cards from the hand it takes: [min, max] ([0, 0]: none). */
  cards: readonly [number, number]
  text: string
  /** The hand a tablet levels. */
  hand?: HandType
}

const TABLET_NAMES: Readonly<Record<HandType, string>> = {
  high: 'سهيل',
  pair: 'الفرقدان',
  twoPair: 'الشعريان',
  three: 'حزام الجبّار',
  straight: 'بنات نعش',
  flush: 'المجرّة',
  fullHouse: 'الثريّا',
  four: 'مربّع الفرس',
  straightFlush: 'الجوزاء',
  five: 'الإكليل',
}

const tablet = (hand: HandType): ItemInfo => ({
  id: `tablet:${hand}`,
  kind: 'tablet',
  name: TABLET_NAMES[hand],
  price: 3,
  cards: [0, 0],
  text: `يد ${HANDS[hand].name}: +1 مستوى`,
  hand,
})

const omen = (id: OmenId, name: string, cards: readonly [number, number], text: string, price = 3): ItemInfo => ({
  id,
  kind: 'omen',
  name,
  price,
  cards,
  text,
})

export const ITEMS: Readonly<Record<ItemId, ItemInfo>> = {
  'tablet:high': tablet('high'),
  'tablet:pair': tablet('pair'),
  'tablet:twoPair': tablet('twoPair'),
  'tablet:three': tablet('three'),
  'tablet:straight': tablet('straight'),
  'tablet:flush': tablet('flush'),
  'tablet:fullHouse': tablet('fullHouse'),
  'tablet:four': tablet('four'),
  'tablet:straightFlush': tablet('straightFlush'),
  'tablet:five': tablet('five'),
  'omen:sun': omen('omen:sun', 'فال الشمس', [1, 3], 'لحد 3 أوراق من يدك يصيرن شمس'),
  'omen:moon': omen('omen:moon', 'فال الهلال', [1, 3], 'لحد 3 أوراق من يدك يصيرن هلال'),
  'omen:star': omen('omen:star', 'فال النجمة', [1, 3], 'لحد 3 أوراق من يدك يصيرن نجمة'),
  'omen:spade': omen('omen:spade', 'فال المسحاة', [1, 3], 'لحد 3 أوراق من يدك يصيرن مسحاة'),
  'omen:rise': omen('omen:rise', 'فال الصعود', [1, 2], 'ورقة أو ثنتين يصعدن درجة (الآص يبقى آص)'),
  'omen:clay': omen('omen:clay', 'فال الطين', [1, 2], 'ورقة أو ثنتين يتكسرن ويطلعن من ورقك'),
  'omen:twin': omen('omen:twin', 'فال التوأم', [1, 1], 'ورقة وحدة تجيب توأمها: نسخة جديدة بورقك'),
  'omen:lapis': omen('omen:lapis', 'فال اللازورد', [1, 2], 'ورقة أو ثنتين يتزجّجن: +4 مضاعف'),
  'omen:cuneiform': omen('omen:cuneiform', 'فال المسمار', [1, 2], 'ورقة أو ثنتين ينكتب عليهن: +35 نقطة'),
  'omen:gold': omen('omen:gold', 'فال الذهب', [1, 1], 'ورقة وحدة تتذهّب: +2 فضة كل ما تنحسب'),
  'omen:treasure': omen('omen:treasure', 'فال الكنز', [0, 0], '+8 فضة', 4),
}

export const TABLET_IDS: readonly TabletId[] = HAND_TYPES.map((h) => `tablet:${h}` as const)

export const OMEN_IDS: readonly OmenId[] = [
  'omen:sun',
  'omen:moon',
  'omen:star',
  'omen:spade',
  'omen:rise',
  'omen:clay',
  'omen:twin',
  'omen:lapis',
  'omen:cuneiform',
  'omen:gold',
  'omen:treasure',
]

export const ITEM_IDS: readonly ItemId[] = [...TABLET_IDS, ...OMEN_IDS]

/** Every item sells for 1 silver. */
export const ITEM_SELL_PRICE = 1
