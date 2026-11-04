// The two decks, sixteen cards each, the box's effects in Iraq's words. A
// card's index in its deck is the card on the wire, so never reorder them.

export type CardArtId =
  | 'tower' | 'go' | 'falls' | 'ishtar' | 'train' | 'bulb' | 'stall' | 'key' | 'phone' | 'police' | 'repair' | 'speed' | 'mukhtar' | 'deed'
  | 'bank' | 'doctor' | 'car' | 'fight' | 'jamiya' | 'refund' | 'cake' | 'eidiya' | 'generator' | 'school' | 'neighbour' | 'roadworks' | 'dolma' | 'inherit'

export type CardEffect =
  /** Move forward to a space, collecting on the way past انطلق. */
  | { k: 'advance'; to: number }
  /** To the nearest station (rent doubled) or utility (10 × a fresh roll if owned). */
  | { k: 'nearest'; kind: 'station' | 'utility' }
  | { k: 'back'; n: number }
  | { k: 'jail' }
  /** Kept until used or traded, then back under its deck. */
  | { k: 'jailFree' }
  | { k: 'gain'; amount: number }
  | { k: 'pay'; amount: number }
  /** Everyone else pays the drawer (amount > 0), or the drawer pays everyone else (amount < 0). */
  | { k: 'each'; amount: number }
  | { k: 'repairs'; house: number; hotel: number }

export interface Card {
  title: string
  text: string
  art: CardArtId
  effect: CardEffect
}

export type DeckId = 'chance' | 'chest'

export const DECK_NAMES: Readonly<Record<DeckId, string>> = { chance: 'بختك', chest: 'الجمعية' }

export const CHANCE: readonly Card[] = [
  { title: 'عزيمة فوگ البرج', text: 'واحد من ربعك عازمك. روح لبرج بغداد.', art: 'tower', effect: { k: 'advance', to: 39 } },
  { title: 'نزل الراتب', text: 'روح لخط انطلق واستلم راتبك 200.', art: 'go', effect: { k: 'advance', to: 0 } },
  { title: 'سفرة للشمال', text: 'خذ العيلة وروح لگلي علي بيگ. إذا عبرت انطلق تستلم 200.', art: 'falls', effect: { k: 'advance', to: 24 } },
  { title: 'سفرة مدرسة', text: 'روح لبوابة عشتار. إذا عبرت انطلق تستلم 200.', art: 'ishtar', effect: { k: 'advance', to: 11 } },
  { title: 'القطار طالع هسه!', text: 'روح لأقرب محطة. إذا عليها صاحب ادفعله ضعف الأجرة.', art: 'train', effect: { k: 'nearest', kind: 'station' } },
  { title: 'لحگ القطار!', text: 'روح لأقرب محطة. إذا عليها صاحب ادفعله ضعف الأجرة.', art: 'train', effect: { k: 'nearest', kind: 'station' } },
  { title: 'طفت الوطنية', text: 'روح لأقرب دائرة كهرباء أو ماء. إذا عليها صاحب ارمي وادفعله 10 أضعاف الزار.', art: 'bulb', effect: { k: 'nearest', kind: 'utility' } },
  { title: 'البسطة ربحت', text: 'بسطتك جابت خير. استلم 50.', art: 'stall', effect: { k: 'gain', amount: 50 } },
  { title: 'عندك واسطة', text: 'تطلع من التوقيف ببلاش. احتفظ بيها لوكت الحاجة، أو بيعها.', art: 'key', effect: { k: 'jailFree' } },
  { title: 'نسيت موبايلك', text: 'ارجع 3 خطوات.', art: 'phone', effect: { k: 'back', n: 3 } },
  { title: 'سيارتك بلا سنوية', text: 'مسكتك السيطرة! روح للتوقيف رأساً، بلا ما تعبر انطلق ولا تستلم 200.', art: 'police', effect: { k: 'jail' } },
  { title: 'الدار تريد صيانة', text: 'ادفع 25 عن كل بيت و100 عن كل فندق.', art: 'repair', effect: { k: 'repairs', house: 25, hotel: 100 } },
  { title: 'كامرة المرور', text: 'مخالفة سرعة. ادفع 15.', art: 'speed', effect: { k: 'pay', amount: 15 } },
  { title: 'سفرة لبغداد', text: 'روح لمحطة بغداد. إذا عبرت انطلق تستلم 200.', art: 'train', effect: { k: 'advance', to: 5 } },
  { title: 'صرت مختار المحلة', text: 'الكل جاي يبارك، والضيافة عليك. ادفع 50 لكل لاعب.', art: 'mukhtar', effect: { k: 'each', amount: -50 } },
  { title: 'خلص القرض', text: 'آخر قسط بالطابو! استلم 150.', art: 'deed', effect: { k: 'gain', amount: 150 } },
]

export const CHEST: readonly Card[] = [
  { title: 'نزل الراتب', text: 'روح لخط انطلق واستلم راتبك 200.', art: 'go', effect: { k: 'advance', to: 0 } },
  { title: 'المصرف غلط!', text: 'غلطة بحسابك ولصالحك. استلم 200.', art: 'bank', effect: { k: 'gain', amount: 200 } },
  { title: 'راجعت الطبيب', text: 'كشفية وتحاليل وصيدلية. ادفع 50.', art: 'doctor', effect: { k: 'pay', amount: 50 } },
  { title: 'بعت السيارة', text: 'الحمد لله ما انكشفت الطگة. استلم 50.', art: 'car', effect: { k: 'gain', amount: 50 } },
  { title: 'عمّك يعرف الضابط', text: 'تطلع من التوقيف ببلاش. احتفظ بيها لوكت الحاجة، أو بيعها.', art: 'key', effect: { k: 'jailFree' } },
  { title: 'عركة بالگراج', text: 'الشرطة ما تفرّق بينكم. روح للتوقيف رأساً، بلا ما تعبر انطلق ولا تستلم 200.', art: 'fight', effect: { k: 'jail' } },
  { title: 'طلعت جمعيتك', text: 'إجا دورك بالجمعية. استلم 100.', art: 'jamiya', effect: { k: 'gain', amount: 100 } },
  { title: 'رجعولك الضريبة', text: 'طلعت دافع زيادة. استلم 20.', art: 'refund', effect: { k: 'gain', amount: 20 } },
  { title: 'عيد ميلادك!', text: 'كل لاعب ينطيك 10.', art: 'cake', effect: { k: 'each', amount: 10 } },
  { title: 'عيدية من جدّك', text: 'كبرت بس بعد تاخذ عيدية. استلم 100.', art: 'eidiya', effect: { k: 'gain', amount: 100 } },
  { title: 'قائمة المولّدة', text: 'خمس أمبيرات وما تشغّل غير المروحة. ادفع 100.', art: 'generator', effect: { k: 'pay', amount: 100 } },
  { title: 'قسط المدرسة', text: 'إهلية وتاليها حضانة. ادفع 50.', art: 'school', effect: { k: 'pay', amount: 50 } },
  { title: 'خدمت جارك', text: 'خلّصتله المعاملة. استلم 25.', art: 'neighbour', effect: { k: 'gain', amount: 25 } },
  { title: 'البلدية تبلّط', text: 'ادفع 40 عن كل بيت و115 عن كل فندق.', art: 'roadworks', effect: { k: 'repairs', house: 40, hotel: 115 } },
  { title: 'أحسن دولمة', text: 'طلعت الأولى بمسابقة المحلة. استلم 10.', art: 'dolma', effect: { k: 'gain', amount: 10 } },
  { title: 'ورثت من عمتك', text: 'الله يرحمها، وتاليها سألت عليك. استلم 100.', art: 'inherit', effect: { k: 'gain', amount: 100 } },
]

export const DECKS: Readonly<Record<DeckId, readonly Card[]>> = { chance: CHANCE, chest: CHEST }
