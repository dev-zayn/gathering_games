// The cylinder seals: names, rarity, price and what each says on its card.
// RULES.md, "Seals". What they do is in `score.ts` and the trial's moves.

import type { OwnedSeal, Rarity, SealId } from '../types'

export interface SealInfo {
  id: SealId
  name: string
  rarity: Rarity
  price: number
  /** The card's words (a growing seal's as bought: +0, ×1.5). */
  text: string
}

/** The growing seals' words, `{n}` where what they have gathered goes. */
const GROWING: Partial<Record<SealId, { text: string; sign: '+' | '×'; base: number }>> = {
  bricks: { text: '+3 نقاط دائمة لكل ورقة ترميها (هسه {n})', sign: '+', base: 0 },
  palm: { text: '+1 مضاعف دائم كل ما تلعب 5 أوراق (هسه {n})', sign: '+', base: 0 },
  gilgamesh: { text: '×1.5، ويزيد ×0.5 كل ما تغلب حارس بوابة (هسه {n})', sign: '×', base: 1.5 },
}

/** A number with at most one decimal (×1.5, ×2). */
export const oneDecimal = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1))

function fill(id: SealId, grow: number): string | null {
  const g = GROWING[id]
  return g ? g.text.replace('{n}', `${g.sign}${oneDecimal(g.base + grow)}`) : null
}

const seal = (id: SealId, name: string, rarity: Rarity, price: number, text: string): SealInfo => ({
  id,
  name,
  rarity,
  price,
  text: fill(id, 0) ?? text,
})

const SAME = (suit: string, verb: string): string => `كل ${suit} ${verb}: +12 نقطة و+2 مضاعف`

export const SEALS: Readonly<Record<SealId, SealInfo>> = {
  scribe: seal('scribe', 'الكاتب', 'common', 4, '+4 مضاعف'),
  farmer: seal('farmer', 'الفلّاح', 'common', 4, '+50 نقطة'),
  ishtar: seal('ishtar', 'عشتار', 'common', 5, SAME('نجمة', 'تنحسب')),
  shamash: seal('shamash', 'شمش', 'common', 5, SAME('شمس', 'تنحسب')),
  sin: seal('sin', 'سين', 'common', 5, SAME('هلال', 'ينحسب')),
  marduk: seal('marduk', 'مردوخ', 'common', 5, SAME('مسحاة', 'تنحسب')),
  enkidu: seal('enkidu', 'أنكيدو', 'common', 4, 'إذا بيها زوج: +8 مضاعف'),
  rivers: seal('rivers', 'دجلة والفرات', 'common', 5, 'إذا بيها زوجين: +60 نقطة و+6 مضاعف'),
  pebbles: seal('pebbles', 'حصى الفرات', 'common', 5, 'كل ورقة من 2 لـ 5 تنحسب: +4 مضاعف'),
  priestess: seal('priestess', 'الكاهنة', 'common', 5, 'كل ولد أو بنت أو شايب: +25 نقطة'),
  merchant: seal('merchant', 'التاجر', 'common', 5, 'آخر كل محاولة تعبرها: +4 فضة'),
  caravan: seal('caravan', 'القافلة', 'common', 4, 'كل رمية: +1 فضة'),
  bricks: seal('bricks', 'الطابوق', 'common', 5, ''),
  dawn: seal('dawn', 'الفجر', 'common', 5, 'أول لعبة بكل محاولة: +12 مضاعف'),
  silent: seal('silent', 'الحارس الصامت', 'common', 5, '+2 مضاعف لكل ورقة باقية بيدك'),
  trio: seal('trio', 'الثالوث', 'uncommon', 6, 'إذا بيها ثلاثة: +14 مضاعف'),
  ziggurat: seal('ziggurat', 'الزقورة', 'uncommon', 6, 'إذا بيها تسلسل: +100 نقطة و+8 مضاعف'),
  gardens: seal('gardens', 'الجنائن المعلّقة', 'uncommon', 6, 'إذا بيها لون: +14 مضاعف'),
  palm: seal('palm', 'النخلة', 'uncommon', 6, ''),
  sixty: seal('sixty', 'الستّيني', 'uncommon', 6, 'إذا مجموع الأوراق المنحسبة يقبل القسمة على 6: ×2'),
  eclipse: seal('eclipse', 'الكسوف', 'uncommon', 7, 'إذا بين المنحسبة شمس وهلال: ×2'),
  knuckles: seal('knuckles', 'الكعاب', 'uncommon', 6, 'فرصة 1 من 3: ×3'),
  treasury: seal('treasury', 'خزانة بابل', 'uncommon', 6, '+1 مضاعف لكل 3 فضة عندك'),
  bag: seal('bag', 'الجراب', 'uncommon', 6, '+1 ورقة بيدك'),
  porter: seal('porter', 'الحمّال', 'uncommon', 6, '+1 رمية بكل محاولة'),
  echo: seal('echo', 'الصدى', 'uncommon', 7, 'أول ورقة تنحسب تنحسب مرتين'),
  lamassu: seal('lamassu', 'اللامسو', 'rare', 8, '+1 لعبة بكل محاولة'),
  hammurabi: seal('hammurabi', 'حمورابي', 'rare', 8, 'إذا لعبت 5 وكلها انحسبت: ×3'),
  gilgamesh: seal('gilgamesh', 'گلگامش', 'rare', 9, ''),
  nebuchadnezzar: seal('nebuchadnezzar', 'نبوخذنصر', 'rare', 9, 'كل بنت أو شايب تنحسب: ×1.5'),
  tiamat: seal('tiamat', 'تيامات', 'rare', 8, '×3، بس رمية أقل بكل محاولة'),
  epic: seal('epic', 'الملحمة', 'rare', 8, 'آخر لعبة بالمحاولة: ×3'),
}

/** Every seal, in the table's order. */
export const SEAL_IDS = Object.keys(SEALS) as SealId[]

/** An owned seal's words, a growing one's «(هسه +N)» / «(هسه ×N)» filled in. */
export const sealText = (owned: Pick<OwnedSeal, 'id' | 'grow'>): string =>
  fill(owned.id, owned.grow) ?? SEALS[owned.id].text

/** What a seal sells for: half its price, rounded down, at least 1. */
export const sealSellPrice = (id: SealId): number => Math.max(1, Math.floor(SEALS[id].price / 2))
