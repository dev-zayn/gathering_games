// The gold charms: names, rarity, price and what each says on its card.
// RULES.md, "Charms". What they do is in `score.ts` and the trial's moves.

import type { OwnedCharm, Rarity, CharmId } from '../types'

export interface CharmInfo {
  id: CharmId
  name: string
  rarity: Rarity
  price: number
  /** The card's words (a growing charm's as bought: +0, ×1.5). */
  text: string
}

/** The growing charms' words, `{n}` where what they have gathered goes. */
const GROWING: Partial<Record<CharmId, { text: string; sign: '+' | '×'; base: number }>> = {
  fireplace: { text: '+3 نقاط دائمة لكل ورقة ترميها (الآن {n})', sign: '+', base: 0 },
  orchid: { text: '+1 مضاعف دائم كلما لعبت 5 أوراق (الآن {n})', sign: '+', base: 0 },
  eagle: { text: '×1.5، ويزيد ×0.5 كلما تغلّبت على موزّع طابق (الآن {n})', sign: '×', base: 1.5 },
}

/** A number with at most one decimal (×1.5, ×2). */
export const oneDecimal = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1))

function fill(id: CharmId, grow: number): string | null {
  const g = GROWING[id]
  return g ? g.text.replace('{n}', `${g.sign}${oneDecimal(g.base + grow)}`) : null
}

const charm = (id: CharmId, name: string, rarity: Rarity, price: number, text: string): CharmInfo => ({
  id,
  name,
  rarity,
  price,
  text: fill(id, 0) ?? text,
})

const SAME = (suit: string): string => `كل ${suit} يُحتسب: +12 نقطة و+2 مضاعف`

export const CHARMS: Readonly<Record<CharmId, CharmInfo>> = {
  watch: charm('watch', 'ساعة الجيب', 'common', 4, '+4 مضاعف'),
  tophat: charm('tophat', 'القبعة العالية', 'common', 4, '+50 نقطة'),
  clover: charm('clover', 'ورقة النفل', 'common', 5, SAME('سباتي')),
  rose: charm('rose', 'الوردة الحمراء', 'common', 5, SAME('قلب')),
  ring: charm('ring', 'الخاتم الماسي', 'common', 5, SAME('ديناري')),
  feather: charm('feather', 'الريشة السوداء', 'common', 5, SAME('بستوني')),
  twins: charm('twins', 'التوأمان', 'common', 4, 'إذا احتوت اليد على زوج: +8 مضاعف'),
  dancers: charm('dancers', 'الثنائي الراقص', 'common', 5, 'إذا احتوت اليد على زوجين: +60 نقطة و+6 مضاعف'),
  change: charm('change', 'الفكّة', 'common', 5, 'كل ورقة من 2 إلى 5 تُحتسب: +4 مضاعف'),
  portrait: charm('portrait', 'إطار الصورة', 'common', 5, 'كل ولد أو ملكة أو ملك يُحتسب: +25 نقطة'),
  wallet: charm('wallet', 'المحفظة', 'common', 5, 'في نهاية كل طاولة تتجاوزها: +4 فيش'),
  tip: charm('tip', 'البقشيش', 'common', 4, 'كل رمية: +1 فيشة'),
  fireplace: charm('fireplace', 'المدفأة', 'common', 5, ''),
  bell: charm('bell', 'جرس الافتتاح', 'common', 5, 'أول لعبة في كل طاولة: +12 مضاعف'),
  glove: charm('glove', 'القفاز الأبيض', 'common', 5, '+2 مضاعف لكل ورقة باقية في يدك'),
  trio: charm('trio', 'الثلاثي الموسيقي', 'uncommon', 6, 'إذا احتوت اليد على ثلاثية: +14 مضاعف'),
  staircase: charm('staircase', 'الدرج', 'uncommon', 6, 'إذا احتوت اليد على متتالية: +100 نقطة و+8 مضاعف'),
  peacock: charm('peacock', 'الطاووس', 'uncommon', 6, 'إذا احتوت اليد على لون واحد: +14 مضاعف'),
  orchid: charm('orchid', 'الأوركيد', 'uncommon', 6, ''),
  die: charm('die', 'حجر النرد', 'uncommon', 6, 'إذا قبل مجموع الأوراق المحتسبة القسمة على 6: ×2'),
  jewel: charm('jewel', 'القلب الماسي', 'uncommon', 7, 'إذا كان بين الأوراق المحتسبة قلب وديناري: ×2'),
  wheel: charm('wheel', 'عجلة الحظ', 'uncommon', 6, 'فرصة 1 من 3: ×3'),
  safe: charm('safe', 'الخزنة', 'uncommon', 6, '+1 مضاعف لكل 3 فيش معك'),
  pocket: charm('pocket', 'الجيب السري', 'uncommon', 6, '+1 ورقة في يدك'),
  waiter: charm('waiter', 'النادل', 'uncommon', 6, '+1 رمية في كل طاولة'),
  mirror: charm('mirror', 'المرآة', 'uncommon', 7, 'أول ورقة تُحتسب مرتين'),
  hourglass: charm('hourglass', 'الساعة الرملية', 'rare', 8, '+1 لعبة في كل طاولة'),
  trophy: charm('trophy', 'الكأس الذهبية', 'rare', 8, 'إذا لعبت 5 أوراق واحتُسبت كلها: ×3'),
  eagle: charm('eagle', 'النسر الذهبي', 'rare', 9, ''),
  crown: charm('crown', 'التاج', 'rare', 9, 'كل ملكة أو ملك يُحتسب: ×1.5'),
  serpent: charm('serpent', 'سوار الأفعى', 'rare', 8, '×3، لكن رمية أقل في كل طاولة'),
  curtain: charm('curtain', 'الستارة الأخيرة', 'rare', 8, 'آخر لعبة في الطاولة: ×3'),
}

/** Every charm, in the table's order. */
export const CHARM_IDS = Object.keys(CHARMS) as CharmId[]

/** An owned charm's words, a growing one's «(الآن +N)» / «(الآن ×N)» filled in. */
export const charmText = (owned: Pick<OwnedCharm, 'id' | 'grow'>): string =>
  fill(owned.id, owned.grow) ?? CHARMS[owned.id].text

/** What a charm sells for: half its price, rounded down, at least 1. */
export const charmSellPrice = (id: CharmId): number => Math.max(1, Math.floor(CHARMS[id].price / 2))
